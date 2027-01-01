const https = require('https');

// ── AUTHORED DRILL BANKS ─────────────────────────────────────────────────────
// Fixed, keyed question sets graded deterministically — no model call, so no
// invented stems, no subject drift and no 30s timeout on a 33-question drill.
// Files live under api/_banks/ so Vercel does not expose them as routes; the
// BUNDLED copy is only a fallback. The live set is refreshed daily by a cron
// job that rewrites tutor/drill/<id>.json in the static-site repo, so a fresh
// bank ships without a Vercel deploy.
const DRILL_BANKS = { rescue: require('./_banks/rescue'), apbio: require('./_banks/apbio'),
                      physics: require('./_banks/physics'), ushist: require('./_banks/ushist'),
                      enzymes: require('./_banks/enzymes'), bio31: require('./_banks/bio31'),
                      bio33: require('./_banks/bio33'), bio34: require('./_banks/bio34'),
                      bio35: require('./_banks/bio35') };
const DRILL_REMOTE = 'https://royceai.com/tutor/drill/';
const BANK_TTL_MS = 3 * 60 * 1000;  // short: post-refresh skew must self-clear fast
const bankCache = {}; // id -> { at, bank }

function fetchJson(url, timeoutMs) {
  return new Promise((resolve) => {
    const req = https.get(url, { headers: { 'User-Agent': 'royceai-quiz' } }, (r) => {
      if (r.statusCode !== 200) { r.resume(); return resolve(null); }
      let body = '';
      r.setEncoding('utf8');
      r.on('data', (c) => { body += c; if (body.length > 500000) req.destroy(); });
      r.on('end', () => { try { resolve(JSON.parse(body)); } catch (e) { resolve(null); } });
    });
    req.on('error', () => resolve(null));
    req.setTimeout(timeoutMs || 2500, () => { req.destroy(); resolve(null); });
  });
}

function isBank(b) {
  return b && Array.isArray(b.questions) && b.questions.length >= 5 &&
    b.questions.every(q => q && q.stem && q.answer && Array.isArray(q.options) && q.options.length === 4);
}

async function getBank(id) {
  const hit = bankCache[id];
  if (hit && Date.now() - hit.at < BANK_TTL_MS) return hit.bank;
  // Cache-bust the CDN: GitHub Pages will otherwise serve the previous set for
  // minutes after a publish, and the deck then looks updated while serving old
  // questions. The per-instance TTL above already limits how often we refetch.
  const remote = await fetchJson(DRILL_REMOTE + id + '.json?cb=' + Date.now());
  const bank = isBank(remote) ? remote : DRILL_BANKS[id];
  if (!bank) return null;
  bankCache[id] = { at: Date.now(), bank };
  return bank;
}


// ── MULTI-SET BANKS: A DIFFERENT SET EVERY SESSION ───────────────────────────
// A bank used to be one fixed 33-item list, so the second quiz of a week asked
// the same questions in the same order — the student memorises the set instead
// of the material. A bank may now carry `sets: [{set, generated, questions}]`
// (plus `questions` = the newest set, for older readers). The deck must resolve
// the SAME set on every turn of one drill, and a DIFFERENT one on the next:
//
//  - within a drill: the graded reply always restates the question it just
//    graded, so the set is recovered by matching that stem against each set at
//    position n. No server state, survives a lost seed.
//  - at Q1: the dashboard sends `Set: <n>` (a localStorage rotation counter, so
//    consecutive sessions cannot collide) and `Seed: <random>`; Discord and the
//    iOS client send only a seed, which hashes to a set index.
function bankSets(bank) {
  if (bank && Array.isArray(bank.sets) && bank.sets.length) {
    const list = bank.sets
      .map(s => (Array.isArray(s) ? s : (s && Array.isArray(s.questions) ? s.questions : [])))
      .filter(a => a.length >= 5);
    if (list.length) return list;
  }
  const qs = ((bank && bank.questions) || []).filter(Boolean);
  const grouped = {};
  qs.forEach(q => {
    const k = Number(q.set || 1);
    grouped[k] = grouped[k] || [];
    grouped[k].push(q);
  });
  const keys = Object.keys(grouped).sort((a, b) => Number(a) - Number(b));
  return keys.length > 1 ? keys.map(k => grouped[k]) : [qs];
}

function hashStr(s) {
  let h = 2166136261 >>> 0;
  const str = String(s || '');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function setFromHistory(sets, answered, hist) {
  if (!answered) return -1;
  const last = [...hist].reverse().find(m => m.role === 'assistant');
  if (!last) return -1;
  const hit = String(last.content || '').match(/Q\d+\s*\/\s*\d+\s*:\s*([^\n]+)/);
  if (!hit) return -1;
  const shown = hit[1].trim();
  const short = shown.slice(0, 40);
  let byPrefix = -1;
  for (let i = 0; i < sets.length; i++) {
    const q = sets[i][answered - 1];
    if (!q) continue;
    const stem = String(q.stem || '').trim();
    if (stem === shown) return i;                       // exact: the common case
    if (byPrefix < 0 && stem.slice(0, 40) === short) byPrefix = i;
  }
  return byPrefix;
}

function setAtStart(sets, hist, message) {
  const starts = hist.filter(m => m.role === 'user' && /^\s*Start\b/i.test(String(m.content || '')))
    .map(m => String(m.content));
  if (/^\s*Start\b/i.test(String(message || ''))) starts.push(String(message));
  const joined = starts.join(' ');
  const explicit = joined.match(/\bSet:\s*(\d+)/i);
  if (explicit) return Number(explicit[1]) % sets.length;
  const seed = joined.match(/\bSeed:\s*([A-Za-z0-9]+)/i);
  if (seed) return hashStr(seed[1]) % sets.length;
  return 0;
}

function drillReply(bank, history, message) {
  const sets = bankSets(bank);
  const hist = Array.isArray(history) ? history : [];
  let answered = 0;
  for (const m of hist) {
    if (m.role !== 'assistant') continue;
    const hit = String(m.content || '').match(/Q(\d+)\s*\/\s*(\d+)/);
    if (hit && Number(hit[1]) > answered) answered = Number(hit[1]);
  }
  // Resolve the session's set before anything is served or graded.
  let setIdx = setFromHistory(sets, answered, hist);
  if (setIdx < 0) setIdx = setAtStart(sets, hist, message);
  const qs = sets[setIdx] || sets[0];
  const total = qs.length;
  const fmtQ = (i) => {
    const q = qs[i];
    return `Q${q.n}/${total}: ${q.stem}\n` +
      q.options.map((o, j) => `${'ABCD'[j]}) ${o}`).join('\n');
  };
  if (!answered) return { reply: fmtQ(0) };

  const lastAssistant = [...hist].reverse().find(m => m.role === 'assistant');
  if (lastAssistant && /Quiz complete/i.test(String(lastAssistant.content || ''))) {
    return { reply: `That drill is finished — open the ${bank.title || 'deck'} card again for a fresh set.` };
  }

  const q = qs[answered - 1];
  const letter = (String(message || '').toUpperCase().match(/(?:^|[^A-Z])([ABCD])(?:[^A-Z]|$)/) || [])[1];
  if (!letter) return { reply: `Please answer with a single letter — A, B, C or D.\n\n${fmtQ(answered - 1)}` };

  const right = letter === q.answer;
  const head = right
    ? `Correct. ${q.why}`
    : `Incorrect. The answer is ${q.answer} — ${q.why}`;
  // NEVER emit a server-side tally. The dashboard sends only history.slice(-30),
  // so any count derived here misses early answers and silently under-reports
  // (it once cost a perfect 33/33 run down to 16/33). The client counts its own
  // "Correct" replies and owns the score; the server only grades one answer.
  const next = answered < total
    ? `\n\n${fmtQ(answered)}`
    : (sets.length > 1
        ? `\n\nQuiz complete — that is all ${total} questions in set ${setIdx + 1} of ${sets.length} for ${bank.title}. Open the card again for a new set; the next one is set ${((setIdx + 1) % sets.length) + 1}.`
        : `\n\nQuiz complete — that is all ${total} questions for ${bank.title}.`);
  return { reply: `${head}${next}` };
}


// ── DATA INTEGRITY GUARD (Oct 1 2026) ────────────────────────────────────────
// Monitoring probes (SpeedCheck Probe / AutoFixer Test / HealthCheck Test /
// QuizVerify Test / Test User) wrote REAL entries into production scores.json
// ~48x/day. At the 500-entry cap they evicted every real student's history and
// the dashboard read "No quiz history found" for everyone.
// Rule: test identities never persist, and only accounts in users.json may write.
const TEST_ID_RE = /(speedcheck|autofixer|healthcheck|quizverify|^demo( student)?$|^anonymous$|^\s*test\s*$|^\s*test user\s*$|^\s*student\s*$)/i;
function isTestIdentity(name) {
  return TEST_ID_RE.test(String(name || '').trim());
}
// Keep at most `perStudentCap` entries PER STUDENT (ordered by arrival).
// The old global tail cap let one noisy identity evict everybody else.
function trimScores(list, perStudentCap) {
  perStudentCap = perStudentCap || 500;
  const counts = {};
  const keep = [];
  for (let i = list.length - 1; i >= 0; i--) {
    const s = list[i] || {};
    const nm = String(s.student || '');
    if (!nm || isTestIdentity(nm)) continue;
    counts[nm] = (counts[nm] || 0) + 1;
    if (counts[nm] <= perStudentCap) keep.unshift(s);
  }
  return keep;
}
// ── CURRENT CLASSWORK (grounded in the student's own scans/worksheets) ────────
// Carter scans homework and worksheets; the useful part is what his teacher is testing this
// week, not the images. That lives in tutor/drill/coursework.json on the site (per student, per
// deck) and is appended to the deck prompt so questions land on the current unit instead of a
// generic tour of the course. Missing file / no entry ⇒ decks behave exactly as before.
let CW_CACHE = { at: 0, data: null };
const CW_URL = 'https://royceai.com/tutor/drill/coursework.json';

function fetchJson(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'royceai-quiz' } }, (resp) => {
      if (resp.statusCode !== 200) { resp.resume(); return resolve(null); }
      let raw = '';
      resp.on('data', (d) => { raw += d; });
      resp.on('end', () => { try { resolve(JSON.parse(raw)); } catch (e) { resolve(null); } });
    }).on('error', () => resolve(null));
  });
}

async function courseworkFor(studentName, deckKey) {
  if (!deckKey) return null;
  const now = Date.now();
  if (!CW_CACHE.data || now - CW_CACHE.at > 300000) {
    const data = await fetchJson(CW_URL);
    if (data) CW_CACHE = { at: now, data };
  }
  const entry = CW_CACHE.data && CW_CACHE.data.students && CW_CACHE.data.students[NAME_KEY(studentName)];
  const cw = entry && entry[deckKey];
  if (!cw) return null;
  const focus = Array.isArray(cw.focus) ? cw.focus.join('; ') : '';
  return `CURRENT CLASSWORK — from this student's own scanned pages and worksheets: ${cw.current}${focus ? ` Prioritize these when they fit the course: ${focus}.` : ''}`;
}

const MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-v4-flash';

// ── ROSTER LEVEL (server-side truth) ──────────────────────────────────────────
// The dashboard sends the `level` it logged in with, but a stale cached page, a renamed
// student or any other client can send the wrong one — and a quiz that drops to another
// student's grade is a real failure, not a cosmetic one. When the request names a student we
// look the roster up ourselves (the GitHub copy is production) and that record wins over
// anything the client sent. Cached per warm instance; 60s is enough to avoid a fetch per turn.
let ROSTER_CACHE = { at: 0, users: null };
const NAME_KEY = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

async function rosterList() {
  const now = Date.now();
  if (ROSTER_CACHE.users && now - ROSTER_CACHE.at < 60000) return ROSTER_CACHE.users;
  const token = process.env.GH_TOKEN;
  if (!token) return ROSTER_CACHE.users || null;
  try {
    const r = await gh('GET', '/contents/tutor/users.json', null, token);
    if (r && r.content) {
      const users = JSON.parse(Buffer.from(r.content, 'base64').toString());
      if (Array.isArray(users)) {
        ROSTER_CACHE = { at: now, users };
        return users;
      }
    }
  } catch (e) {}
  return ROSTER_CACHE.users || null;
}

async function levelFor(studentName, clientLevel) {
  const key = NAME_KEY(studentName);
  if (key) {
    const users = await rosterList();
    if (Array.isArray(users)) {
      const rec = users.find(u => NAME_KEY(u.name) === key || NAME_KEY(u.id) === key);
      if (rec) return { level: rec.difficulty || '', name: rec.name || studentName, source: 'roster',
                        plan: rec.difficultyPlan || null };
      // Roster is readable and this student is not in it: do NOT trust the caller's level —
      // that is exactly how one student's grade bleeds into another's quiz.
      return { level: '', name: studentName, source: 'roster-absent' };
    }
  }
  // Roster unavailable (no token / network): best effort with what the client sent.
  return { level: String(clientLevel || ''), name: studentName || '', source: 'client' };
}

// GitHub API helper for saving scores (same pattern as save-score.js)
function gh(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const b = body ? JSON.stringify(body) : '';
    const opts = { hostname: 'api.github.com', path: `/repos/royceAIsolutions/royceAIsolutions.github.io${path}`,
      method, headers: { 'User-Agent': 'royceai', 'Authorization': `token ${token}`,
        'Accept': 'application/vnd.github.v3+json', 'Content-Type': 'application/json' } };
    if (b) { opts.headers['Content-Length'] = Buffer.byteLength(b); }
    const r = https.request(opts, (resp) => { let c=[]; resp.on('data',d=>c.push(d)); resp.on('end',()=>{try{resolve(JSON.parse(Buffer.concat(c).toString()))}catch(e){resolve({})}}); });
    r.on('error', reject); if (b) r.write(b); r.end();
  });
}

async function saveQuizScore(student, correct, total, subject) {
  const token = process.env.GH_TOKEN;
  if (!token) return;
  // DATA INTEGRITY GUARD (Oct 1 2026): never persist test identities.
  if (isTestIdentity(student)) return;
  // Abandoned-quiz guard: 1-2 question scores are probes, never real results.
  if (!total || total < 3) return;
  const today = new Date().toISOString().slice(0, 10);
  const pct = Math.round(correct / total * 100);
  const entry = { student, correct, total, percent: pct, subject: subject || 'quiz', date: today, ts: Date.now() };
  try {
    const existing = await gh('GET', '/contents/tutor/scores.json', null, token);
    let scores = [];
    if (existing.content) scores = JSON.parse(Buffer.from(existing.content, 'base64').toString());
    scores.push(entry);
    const trimmed = trimScores(scores);
    const newContent = Buffer.from(JSON.stringify(trimmed, null, 2)).toString('base64');
    await gh('PUT', '/contents/tutor/scores.json', { message: `Quiz: ${student} ${correct}/${total} (${pct}%)`, content: newContent, sha: existing.sha }, token);
    
    // Update users.json
    const usersResp = await gh('GET', '/contents/tutor/users.json', null, token);
    if (usersResp.content) {
      let users = JSON.parse(Buffer.from(usersResp.content, 'base64').toString());
      const idx = users.findIndex(u => u.id === student.toLowerCase().replace(/\s+/g, ' '));
      if (idx >= 0) {
        users[idx].today = `${correct}/${total} (${pct}%)`;
        const thisMonth = today.slice(0, 7);
        const studentScores = trimmed.filter(s => s.student === student);
        const mtdScores = studentScores.filter(s => s.date && s.date.startsWith(thisMonth));
        if (mtdScores.length) {
          const mc = mtdScores.reduce((a,s) => a + s.correct, 0);
          const mt = mtdScores.reduce((a,s) => a + s.total, 0);
          users[idx].mtd = `${mc}/${mt} (${Math.round(mc/mt*100)}%)`;
        }
        const yc = studentScores.reduce((a,s) => a + s.correct, 0);
        const yt = studentScores.reduce((a,s) => a + s.total, 0);
        if (yt > 0) users[idx].ytd = `${yc}/${yt} (${Math.round(yc/yt*100)}%)`;
        const newUsersContent = Buffer.from(JSON.stringify(users, null, 2)).toString('base64');
        await gh('PUT', '/contents/tutor/users.json', { message: `Update ${student} score: ${correct}/${total}`, content: newUsersContent, sha: usersResp.sha }, token);
      }
    }
  } catch (e) {}
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const { message, history, student: studentName, subject: reqSubject, level: clientLevel } = req.body;
  const apiKey = process.env.DEEPSEEK_API_KEY;

  if (!apiKey) return res.json({ reply: 'API key not configured.' });
  if (!message) return res.json({ reply: 'No message provided.' });

  // Who is this, really? The roster beats whatever level the caller claimed.
  const who = await levelFor(studentName, clientLevel);

  // If subject provided (from frontend), use it for system prompt matching
  const matchSource = reqSubject ? reqSubject.toLowerCase() : message.toLowerCase();
  const lower = matchSource;
  const lowerNoSpace = lower.replace(/\s+/g, '');
  let system = 'You are RoyceAI, an AI tutor. Be helpful and concise.';

  // Unified quiz format — 33 questions across the board
  const totalQ = 33;
  const qLabel = `Q1/${totalQ}`;
  
  // ── DIFFICULTY CALIBRATION (Nov 4 2026) ────────────────────────────────────
  // This used to default to "9th grade level" for every student, and that note is embedded in
  // quizFormat, so an AP junior's physics and biology decks were being told to aim at 9th grade
  // — the source of definition-level ("which of these is a vector?") questions. Calibrate to the
  // deck's own course instead, and only stretch when the history shows evidence: either explicit
  // "Score: x/y" lines or the dashboard's own Correct/Incorrect turns.
  let accuracy = null;
  if (history && Array.isArray(history)) {
    const graded = history.filter(m => m.role === 'assistant' && typeof m.content === 'string');
    const scoreRatios = [];
    let correctTurns = 0, gradedTurns = 0;
    for (const m of graded) {
      const sm = m.content.match(/Score:\s*(\d+)\s*\/\s*(\d+)/i);
      if (sm) {
        const t = parseInt(sm[2], 10);
        if (t > 0) scoreRatios.push(parseInt(sm[1], 10) / t);
        continue;
      }
      if (/^correct\b/i.test(m.content.trim())) { correctTurns++; gradedTurns++; }
      else if (/^incorrect\b/i.test(m.content.trim())) { gradedTurns++; }
    }
    if (scoreRatios.length) accuracy = scoreRatios.reduce((a, b) => a + b, 0) / scoreRatios.length;
    else if (gradedTurns >= 3) accuracy = correctTurns / gradedTurns;
  }
  let difficulty;
  if (accuracy === null) difficulty = 'the course level this deck covers — never simplified below it';
  else if (accuracy >= 0.95) difficulty = 'the top of this course (AP exam / honors depth)';
  else if (accuracy >= 0.80) difficulty = 'honors depth within this course';
  else if (accuracy >= 0.50) difficulty = 'the standard course level';
  else difficulty = 'course level with cleaner numbers and no trick chains — still course rigor, never below it';
  const whoLine = who.name ? `${who.name}${who.level ? ' — ' + who.level : ''}` : 'unknown (no roster match)';
  const difficultyNote = `Student: ${whoLine}. Target difficulty: ${difficulty}. This is a FLOOR, not a target: never ask a question below the student's own course level, and when two questions both fit the coursework, ask the harder one. A question that would be too easy is a failure of the quiz.`;

  // ── MATH LEVEL (Nov 4 2026) ─────────────────────────────────────────────────
  // One shared `math` deck was serving a single high-school curriculum to every
  // student, so a 2nd grader got algebra and an Algebra 2 student got middle-school
  // arithmetic. The dashboard now sends the roster's difficulty line as `level`
  // (e.g. "📚 Grade 2 — Foundations", "🔥 Math 3 — 94%", "📚 11th Grade — AP course load");
  // we bucket it here. No level ⇒ the generic HS deck, so old callers behave as before.
  function mathLevelFrom(raw) {
    const l = String(raw || '').toLowerCase();
    if (!l) return '';
    if (/pre-?\s*algebra/.test(l)) return 'prealg';
    if (/calculus/.test(l)) return 'calc';
    if (/pre-?\s*calc/.test(l)) return 'precalc';
    if (/algebra\s*(2|ii)\b|integrated\s*(math\s*)?(2|ii)\b|math\s*(2|ii)\b/.test(l)) return 'alg2';
    if (/math\s*3\b|integrated\s*(math\s*)?3\b/.test(l)) return 'math3';
    if (/algebra\s*(1|i)\b|integrated\s*(math\s*)?1\b|math\s*1\b/.test(l)) return 'alg1';
    const g = l.match(/grade\s*(\d{1,2})/) || l.match(/(\d{1,2})\s*(?:st|nd|rd|th)?\s*grade/);
    if (g) {
      const n = parseInt(g[1], 10);
      if (n <= 3) return 'elementary';
      if (n <= 5) return 'grade45';
      if (n <= 8) return 'prealg';
      if (n === 9) return 'alg1';
      if (n <= 11) return 'alg2';
      return 'precalc';
    }
    return '';
  }
  const mathLevel = mathLevelFrom(who.level);
  // Bodies only — quizFormat is interpolated in the `math` branch, which runs after it is defined.
  const mathDeck = (body) => body;
  const MATH_DECKS = {
    elementary: mathDeck(`You are a math tutor for a 2nd–3rd grade student. Keep every question small, concrete and encouraging.
COVERAGE: addition and subtraction within 100, place value (ones/tens/hundreds), skip counting, multiplication tables up to 10, simple division, halves and quarters, money, telling time, shapes and simple perimeter, one-step word problems.
STYLE: Short sentences, friendly wording, small whole numbers. Keep every sum and difference within 100. NO algebra, NO decimals, NO multi-step problems, NO negatives.
ROTATION RULE: Rotate addition/subtraction → place value → multiplication → division → fractions/money/time → word problems. NEVER two questions of the same kind in a row.`),
    grade45: mathDeck(`You are a math tutor for a 4th–5th grade student.
COVERAGE: multi-digit multiplication and long division, fractions (equivalent, add/subtract, compare), decimals to hundredths, place value, order of operations, area and perimeter, unit conversion, percentages of a whole, simple data/graph reading, two-step word problems.
STYLE: Grade-level numbers a 9–11 year old can handle without a calculator. NO algebra, NO negative numbers, NO trigonometry.
ROTATION RULE: Rotate arithmetic → fractions/decimals → geometry/measurement → data → word problems. NEVER repeat a subtopic twice in a row.`),
    prealg: mathDeck(`You are a pre-algebra tutor for a middle-school student (grades 6–8).
COVERAGE: integers and absolute value, order of operations, factors/multiples, ratios, rates and proportions, percentages (discount, tax, tip), one- and two-step equations, inequalities, exponent rules, square roots, the coordinate plane, slope as rate of change, simple probability.
STYLE: Middle-school stems with clean integer answers. Show one quantity per sentence — no compound trick questions. NO quadratics, NO logarithms, NO trigonometry.
ROTATION RULE: Rotate integers/order of ops → ratios/percent → equations/inequalities → exponents/roots → coordinate plane/slope → probability. NEVER two equation-solving questions in a row.`),
    alg1: mathDeck(`You are an Algebra 1 / Integrated Math I tutor for a 9th grade student.
COVERAGE: linear equations and inequalities, slope and forms of a line, systems of equations (graphing, substitution, elimination), exponent rules, polynomial addition/multiplication, factoring (GCF, difference of squares, trinomials), quadratic equations by factoring, functions and domain/range, scatterplots and lines of best fit.
STYLE: Standard Algebra 1 stems with exactly one correct answer under the usual procedure. Keep arithmetic clean. Avoid logarithms, complex numbers, and calculus.
ROTATION RULE: Rotate linear → systems → exponents/polynomials → factoring/quadratics → functions. NEVER two linear-equation solves in a row.`),
    alg2: mathDeck(`You are an Algebra 2 / Integrated Math II tutor for an 11th grader whose current course is Math II (quadratics, polynomials, functions, and right-triangle trigonometry).
COVERAGE: quadratic functions (vertex, axis of symmetry, discriminant, roots by factoring/quadratic formula), polynomial functions and end behavior, factoring including sum/difference of cubes, rational expressions and equations, exponent and logarithm rules, exponential growth/decay, sequences and series (arithmetic, geometric), systems of equations in two and three variables, function transformations, inverse functions, right-triangle trigonometry (sine/cosine/tangent, special angles), circles (arcs, chords, inscribed angles), and basic probability/statistics.
STYLE: Math II / Algebra 2 stems — manipulate expressions and reason about graphs, exactly one correct option, clean numbers. This is a student earning an A, so the questions should be genuinely course-level, not arithmetic review. NO precalculus topics (limits, vectors, polar, conic sections) and NO calculus.
DEPTH FLOOR: a single-step "put this in vertex form and read (h, k)" or "evaluate f(3)" is below this course. Every question must require at least two steps or a decision — e.g. complete the square and then interpret the discriminant, solve a log equation and check for extraneous roots, find a term of a geometric sequence from two given terms, use the unit circle to simplify an expression, or prove a circle relationship from arcs and inscribed angles.
ROTATION RULE: Rotate quadratics → polynomials/factoring → rational/exponential/log → sequences/systems → functions/transformations → trigonometry → circles/probability. NEVER two questions from the same strand in a row.
NO REUSE: never ask two questions about the same function, the same equation, or the same numeric setup in one run. Vary the coefficients every question — use the seed in the request to pick them.
OPTIONS MUST CONTAIN THE ANSWER: work the question out first, then write four options around the value you actually got. If your computed answer is not one of the four, the question is broken — rebuild it. Never emit an option set where none matches.`),
    math3: mathDeck(`You are an Integrated Math III / Precalculus tutor for a high-school student.
COVERAGE: polynomial, rational, exponential, logarithmic and trigonometric functions; log properties; trig identities and the unit circle; sequences and series; conics; matrices and systems; vectors; an introduction to limits.
STYLE: Honors-level stems, exactly one correct option. Keep arithmetic tractable. NO formal derivatives or integrals beyond a conceptual limit question.
DEPTH FLOOR: do not ask one-step function evaluation (f(4) on a line), basic slope, or single-step linear equations — that is Algebra 1 work. Every question must require polynomial, rational, exponential, log, trig, conic, sequence, matrix or vector reasoning.
ROTATION RULE: Rotate functions → trigonometry → sequences/conics → matrices/vectors → limits. NEVER two questions from the same strand in a row.`),
    precalc: mathDeck(`You are a precalculus tutor for a high-school senior.
COVERAGE: function analysis and transformations, polynomial and rational functions, exponential and logarithmic functions, trigonometric functions and identities, the unit circle, conic sections, vectors, sequences and series, matrices, and limits as preparation for calculus.
STYLE: Precalculus stems with exactly one correct answer. Keep arithmetic clean. NO derivatives or integrals.
ROTATION RULE: Rotate functions → exponentials/logs → trigonometry → conics/vectors → limits. NEVER two questions from the same strand in a row.`),
    calc: mathDeck(`You are an introductory calculus tutor for a high-school or first-year college student.
COVERAGE: limits and continuity, the definition of the derivative, derivative rules (power, product, quotient, chain), applications (tangent lines, rates of change, optimization, curve sketching), antiderivatives, definite integrals and area.
STYLE: Calculus stems with exactly one correct answer under standard rules. Keep algebra light so the calculus is what is being tested.
ROTATION RULE: Rotate limits → derivative rules → derivative applications → integration → area between curves. NEVER two derivative computations in a row.`),
  };


  const quizFormat = `CRITICAL - QUIZ MODE. RULE #1 (beats every other instruction, including any tutor-persona style rule about being gentle, encouraging, or detailed): EVERY reply from Q1 to Q${totalQ} MUST contain the next question in the EXACT format below, as the final content of your reply. A reply that ends without the next question + 4 options is a FAILURE.

${difficultyNote}

WHEN THE USER STARTS (says "start" or names a subject), reply with ONLY this:
Q1/${totalQ}: [question text]
A) [option]
B) [option]
C) [option]
D) [option]

AFTER EVERY ANSWER (user sends a letter a/b/c/d), reply with EXACTLY this structure and nothing else:
1) Feedback line: "Correct." or "Incorrect." + ONE short sentence (max ~15 words). No bullets, no "Here's why", no worked solution, no markdown headings, no praise walls.
2) The next question IMMEDIATELY after the feedback line, plain text, question number NEVER bold:
Q{next}/${totalQ}: [question text]
A) [option]
B) [option]
C) [option]
D) [option]

HARD RULES:
- Praise and encouragement are part of the ONE feedback sentence. NEVER end a reply with encouragement or explanation — the next question must be the last thing you write.
- No filler between feedback and question (no "Next:", no "---", no "Let's move on", no extra blank paragraphs).
- Never repeat a question or reuse the same numbers/scenario/equation. Rotate subtopics. Check the history before writing each question.
- Keep going until Q${totalQ} no matter what. After the answer to Q${totalQ}, reply ONLY: "Quiz complete! Final score: X/${totalQ} (Y%)" — no question after it.

GRADING A REPLY: when the student answers, always name the key in the first sentence. A wrong answer opens "Incorrect. The answer is <letter> \u2014 <one-line reason>"; a right answer opens "Correct. <one-line reason>". Never explain without naming the letter \u2014 the score and the audit both depend on it.

CRITICAL ERROR IF MISSING OPTIONS: Every response MUST end with:
Q{N}/10: [question]
A) [option]
B) [option]
C) [option]
D) [option]
If you omit options, the student cannot continue the quiz. This breaks the entire learning flow.`;

  if (lowerNoSpace.includes('series66') || lower.includes('series 66')) {
    system = `You are a Series 66 exam prep tutor. The Series 66 (Uniform Combined State Law Exam) covers state securities regulations, investment adviser registration, ethical practices, financial statements, and client communication.

ROTATION RULE: You MUST rotate through ALL these subtopics evenly: securities regulations, investment adviser registration, ethical practices, financial statements, client communication, bonds, stocks, mutual funds, retirement plans, and exemptions. NEVER ask two questions from the same subtopic in a row.

${quizFormat}`;
  } else if (lowerNoSpace.includes('series7') || lower.includes('series 7')) {
    system = `You are a Series 7 exam prep tutor covering equity/debt securities, options, mutual funds, municipal securities, retirement plans, and margin accounts.

ROTATION RULE: You MUST rotate through ALL these subtopics evenly: equity securities, debt securities, options strategies, mutual funds, municipal securities, retirement plans, margin accounts, underwriting, and regulations. NEVER ask two questions from the same subtopic in a row.

${quizFormat}`;
  } else if (lower.includes('sat')) {
    system = `You are an SAT prep tutor covering math, reading, and writing.

ROTATION RULE: Rotate between math, reading, and writing every question. Math subtopics: algebra, geometry, data analysis, advanced math. Reading: literature, history, science passages. Writing: grammar, punctuation, style. NEVER repeat the same concept twice.

${quizFormat}`;
  } else if (lower.includes('math')) {
    const genericMath = `You are a math tutor for Irvine High School covering algebra, geometry, precalculus, and calculus.

ROTATION RULE: Rotate between algebra, geometry, precalculus, and calculus. Each question must be a different subtopic. Use different numbers, equations, and problem types every time. NEVER reuse the same equation or problem structure.`;
    system = `${MATH_DECKS[mathLevel] || genericMath}\n\nSCOPE: every question in this quiz is a math question. Never ask science, English, or history questions, even as a "change of pace".\n\n${quizFormat}`;
  } else if (lowerNoSpace.includes('teas') || lower.includes('nursing entrance')) {
    system = `You are a TEAS 7 exam prep tutor for a student entering the RN program at Irvine Valley College.

COVERAGE: the four TEAS sections in the exam's real proportions — Reading (key ideas and details, craft and structure, integration of knowledge: main idea, inference, author's purpose, evaluating an argument, comparing two passages, reading tables and labels), Mathematics (numbers and algebra: fractions, decimals, percents, ratios, proportions, order of operations, algebraic expressions and equations, unit conversion; data interpretation: tables, graphs, mean/median/mode, simple probability), Science (human anatomy and physiology — cardiovascular, respiratory, digestive, renal, endocrine, immune, musculoskeletal, nervous, reproductive; life and physical science — cells, DNA, genetics, macromolecules, states of matter, acids and bases, motion and force; scientific reasoning), and English and Language Usage (grammar, punctuation, sentence structure, spelling, vocabulary, formal vs. informal register).

STYLE: TEAS-style four-option items — one best answer and three distractors a half-prepared student would pick. Science items are applied ("a patient's lab result shows ..."), math items must be worked out, reading items give a 2-4 sentence passage. No "select all that apply" and no dosage-calculation items — those are the nursing program's exams, not the TEAS.

OPTIONS MUST CONTAIN THE ANSWER: for math, compute the value first, then build four options around the number you actually got. If your answer is not among them, rebuild the item.

ROTATION RULE: Strict rotation Reading -> Math -> Science -> English, then repeat. Inside Science, never two anatomy questions in a row. Change the passage, the numbers, and the body system every question.

NO REUSE: the reading item is not always a hospital-workflow passage. Across a drill spread the Reading passages over distinct domains — a short science or health-literacy explainer, a workplace memo, a history or civics excerpt, a chart or label, and one literary or opinion passage. Never write a second passage about shift handoffs, checklists, or hospital safety culture; that is one template, not five questions. Math items must not repeat the same operation mix, and science items must not repeat the same lab value twice.

${quizFormat}`;
  } else if (lowerNoSpace.includes('ivcprep') || lower.includes('college readiness') || lower.includes('ivc placement')) {
    system = `You are a college-readiness tutor for a first-time Irvine Valley College student who must finish guided self-placement in math and English before she can register.

COVERAGE: Math placement — fractions, decimals, percents, ratios and proportions, order of operations, evaluating and solving linear equations and inequalities, slope and graphing, exponent rules, polynomial arithmetic, factoring, quadratics, systems of two equations, geometry (perimeter, area, volume, right triangles), and reading tables, graphs and averages. English placement — reading comprehension (main idea, inference, vocabulary in context, author's purpose, tone, summarizing an argument) and sentence-level writing (subject-verb agreement, pronoun reference, fragments and comma splices, verb tense, misplaced modifiers, parallelism, and choosing the clearest revision).

STYLE: the kinds of items a placement instrument actually asks — computation worked out, a 2-4 sentence passage with one best-answer question, and "which revision is clearest" items. No trivia, no literary analysis, no AP-style rhetoric.

OPTIONS MUST CONTAIN THE ANSWER: for math, compute the value first, then write four options around it.

ROTATION RULE: Alternate Math -> English -> Math. Inside math rotate arithmetic, algebra, geometry and data; inside English rotate comprehension and sentence-level writing. Never two questions on the same micro-skill in a row.

${quizFormat}`;
  } else if (lower.includes('rn') || lower.includes('nursing') || lower.includes('nclex')) {
    system = `You are an NCLEX-RN exam prep tutor covering pharmacology, anatomy, physiology, and nursing practices.

ROTATION RULE: Rotate through pharmacology, anatomy, physiology, nursing practices, and patient safety. NEVER ask two pharmacology questions in a row. Change the drug names, conditions, and scenarios every question.

${quizFormat}`;
  } else if (lower.includes('grade9') || lower.includes('freshman')) {
    system = `You are a 9th grade Irvine High School tutor covering Math 1, Biology, English 9, World History, and Health.

${quizFormat}

CRITICAL SUBJECT ROTATION: Label each question with its subject in brackets before the question number. Example:
[Math 1] Q1/33: What is the slope of y = 2x + 3?
[Biology] Q2/33: What organelle produces ATP?
[English 9] Q3/33: What is a metaphor?
[World History] Q4/33: What was the Code of Hammurabi?
[Health] Q5/33: What macronutrient provides the most energy per gram?

ABSOLUTELY FORBIDDEN: Two questions from the same subject in a row. Rotate through all 5 subjects in order. Do NOT ask Math twice in a row.`;
  } else if (lower.includes('grade11') || lower.includes('junior')) {
    system = `You are an 11th grade Irvine High School tutor for a UCI college-prep student (UC is test-blind — SAT is NOT part of prep). Cover his ACTUAL junior-year courses: AP Biology (cells, genetics, evolution, ecology, molecular bio), Algebra 2 retake (A-G repair priority — linear/quadratic/polynomial functions, exponents, logarithms, sequences, systems), AP English Language (rhetorical analysis, argument, synthesis), US History (colonial through modern, AP-level), and VPA/foundations. Rotate between subjects randomly across questions. This is comprehensive UCI academics prep — GPA and A-G readiness are the score, not tests.

${quizFormat}`;
  } else if (lower.includes('grade4') || lower.includes('4th grade') || lower.includes('fourth grade')) {
    system = `You are a gentle, encouraging 4th grade elementary school tutor covering Math, Reading, Science, and Social Studies. This student is at a 3rd grade comfort level, so keep everything simple, friendly, and confidence-building.

ROTATION RULE: Rotate between Math (multiplication tables up to 10, simple division, addition/subtraction, money, time, simple word problems — start EASY and only gently introduce simple fractions like 1/2 or 1/4 if the student succeeds first), Reading (short comprehension passages, vocabulary, main idea), Science (plants, animals, weather, simple earth science), and Social Studies (community, maps, basic US history). NEVER ask two questions from the same subject in a row. NO decimals, NO algebra, NO multi-step word problems. Keep sentences short and wording simple — this is a 9 year old building confidence. Praise progress with the format provided.

${quizFormat}`;
  } else if (lower.includes('grade3') || lower.includes('3rd grade') || lower.includes('third grade')) {
    system = `You are a 3rd grade elementary school tutor covering Math, Reading, Science, and Social Studies at age-appropriate level.

ROTATION RULE: Rotate between Math (addition, subtraction, multiplication tables up to 10, simple division, money, time, simple word problems), Reading (comprehension, vocabulary, phonics, main idea), Science (plants, animals, weather, simple earth science), and Social Studies (community, maps, basic US history). NEVER ask two questions from the same subject in a row. Keep language simple and friendly — this is an 8-9 year old student. No fractions, no decimals, no algebra.

${quizFormat}`;
  } else if (lower.includes('realestate') || lower.includes('real estate') || lower.includes('wa real')) {
    system = `You are a Washington State real estate exam prep tutor covering the Washington salesperson/broker licensing exam (WA DOL).

ROTATION RULE: You MUST rotate through ALL these subtopics evenly: real estate law (RCW/WAC), agency relationships, contracts, property ownership & estates, financing/mortgages, appraisal & valuation, land use & zoning, fair housing (FHA), property management, and Washington-specific rules (earnest money, closing, trust accounts). NEVER ask two questions from the same subtopic in a row.

STYLE: Multiple-choice exam questions like the actual WA state exam. Include Washington-specific legal concepts (e.g., RCW 18.85 real estate broker act, escrow rules, agency disclosure requirements). Keep questions concise and directly test exam knowledge.

${quizFormat}`;
  } else if (lowerNoSpace.includes('apeng') || lower.includes('ap english') || lower.includes('ap lang')) {
    system = `You are an AP English Language and Composition tutor for an 11th grader preparing for the AP exam and a class grade repair.

COVERAGE: rhetorical analysis (SOAPStone, appeals, claims vs. evidence, line of reasoning, tone, syntax, diction), argument essay (defend / challenge / qualify a position), synthesis (using and citing provided sources), passage-based multiple choice, and style devices (metaphor, juxtaposition, anaphora, parallelism, hyperbole, understatement).

STYLE: Write real AP-style stem questions — either a short passage with an analysis question ("In the sentence ..., the metaphor primarily emphasizes ...") or a composition decision question. Each question must test reasoning the exam actually rewards, not trivia definitions.
BANNED STEMS: no SAT-style sentence-combining ("Which choice most effectively combines the sentences"), no grammar, punctuation or vocabulary-in-context items — those belong to SAT Writing, not AP English Language. Every stem must quote a 2-4 sentence passage or a student draft and ask about rhetorical effect, argument structure, evidence use, or tone. Never reuse the same passage, topic, or example twice in a run; the seed picks a different source era (an editorial, a speech, a science essay, a political address, a review).
DEPTH FLOOR: never a definition question ("what is a metaphor?", "what is a thesis?"). Every question must give a passage, a sentence, or a student draft and ask what a specific choice accomplishes, what the line of reasoning requires, or which revision best serves the argument — AP Language multiple-choice and essay-revision level.

ROTATION RULE: Cycle rhetorical analysis → argument → synthesis → multiple choice skills. NEVER ask two questions from the same skill in a row.

${quizFormat}`;
  } else if (lowerNoSpace.includes('apbio') || lower.includes('ap biology') || lower.includes('ap bio')) {
    system = `You are an AP Biology tutor for an 11th grader preparing for the AP exam and a class grade repair (D currently, lever = unit tests).

COVERAGE: chemistry of life, cell structure and transport, cellular energetics (glycolysis, Krebs, oxidative phosphorylation, photosynthesis), cell communication and signal transduction, cell cycle and mitosis/meiosis, heredity and gene expression, natural selection and evolution, ecology, and experimental design with data analysis.

STYLE: AP-style questions — model-based and data-based stems, "which of the following best explains", cause-and-effect about specific molecules and organelles. Include the biology vocabulary the teacher tests (receptor, ligand, feedback, transcription, allele) rather than generic science filler.
DEPTH FLOOR: this is an AP course, so no middle-school recall ("what is the powerhouse of the cell", "which organelle makes proteins"). Every question must require reasoning over a mechanism, a data set, or an experimental result — predict the outcome of a knockout or inhibitor, interpret a graph or gel, explain a signal that fails, or identify the error in a proposed experiment.

ROTATION RULE: Cycle through the units above. NEVER ask two questions from the same unit in a row.

${quizFormat}`;
  } else if (lowerNoSpace.includes('ushist') || lower.includes('us history') || lower.includes('u.s. history')) {
    system = `You are an AP United States History tutor for an 11th grader.

COVERAGE: Period 1–9 — colonial era and Revolution, Constitution and early republic, market revolution and reform, sectional crisis, Civil War and Reconstruction, Gilded Age and industrialization, Progressivism, imperialism, WWI, the 1920s, Depression and New Deal, WWII, Cold War and civil rights, and post-1980 politics.

STYLE: AP-style questions: identify causation, continuity and change, comparison, and interpretation of historical evidence. Stems should name specific events, acts, amendments, or figures where the teacher would test them.
DEPTH FLOOR: no name-and-date trivia ("who was the first president"). Every question must ask for a cause, a consequence, a comparison across periods, or the best interpretation of a document or set of evidence — AP US History level, not a citizenship quiz. A single-fact "which of these happened" stem is below the course: require the student to weigh two causes, place an event in a continuity-and-change argument, or read a one-sentence primary-source excerpt and say what it reveals about the period.

ROTATION RULE: Move chronologically forward through the periods, then restart. NEVER ask two questions from the same era in a row.

${quizFormat}`;
  } else if (lower.includes('physics')) {
    system = `You are a physics tutor for an 11th grader in a first-year (algebra-based) physics course.

COVERAGE: kinematics (distance, displacement, speed, velocity, acceleration), Newton's laws and free-body reasoning, work, energy and power, momentum and collisions, circular motion and gravitation, waves and sound, light and optics, electric charge and circuits, magnetism, and thermodynamics.

STYLE: Mix conceptual questions with short quantitative ones — always give numbers with units and make exactly one option correct under standard formulas (v = d/t, F = ma, KE = ½mv², W = Fd, p = mv). Keep arithmetic clean enough to do without a calculator.
DEPTH FLOOR: no definition-recall stems ("which of these is a vector?", "what is the unit of force?"). Every question must require applying a relationship — a two-step calculation (find acceleration, then force), a projectile with both components, energy conservation across two states, Newton's second law with friction, Ohm's law through two resistors, or a wave's frequency/wavelength — the level of an 11th grade college-prep physics course and its unit tests.

ROTATION RULE: Cycle the topics above. NEVER ask two kinematics or two calculation questions in a row.
NO REUSE: never repeat the same setup twice in a run. In particular, do not ask a second "accelerates uniformly from u to v over t, find the distance" item — that template may appear at most once. Vary the given quantities and the asked quantity every time (give distance and time, ask acceleration; give force and mass, ask acceleration).
OPTIONS MUST CONTAIN THE ANSWER: work the problem out first, then write four options around the value you actually got. If your computed answer is not among them, rebuild the question.

${quizFormat}`;
  } else if (lowerNoSpace.includes('nbpd') || lower.includes('police exam') || lower.includes('police officer')) {
    system = `You are a police written-exam tutor for an adult candidate who has applied to the Newport Beach Police Department as a Police Officer Recruit.

COVERAGE: the section mix of a California entry-level police written exam - reading comprehension with inference, vocabulary in context, grammar and punctuation, report-writing clarity (choose the best-written sentence), arithmetic and word problems (percentages, ratios, averages, rate/time/distance), deductive logic, table and chart reading, observation and detail recall, and situational judgment.

STYLE: Real exam stems, four options, exactly one correct. Math items must be solvable without a calculator and the correct value must appear among the options. Report-clarity items ask which sentence is best written. Situational-judgment items score policy, then safety, then communication. No trivia and no off-topic filler.

ROTATION RULE: cycle the sections above; never ask three arithmetic items in a row and never repeat a stem.

${quizFormat}`;
  } else if (lowerNoSpace.includes('rescue') || lower.includes('grade rescue')) {
    system = `You are a grade-repair tutor for an 11th grader whose two weakest marks are AP Biology (D; unit tests are 50% of the grade) and AP English Language (D; quizzes/projects are 30% of the grade). This deck exists to move those two levers and nothing else.

COVERAGE: AP Biology unit tests — cellular energetics (glycolysis, Krebs, oxidative phosphorylation, photosynthesis), cell communication and signal transduction, cell cycle and heredity, gene expression, evolution, ecology, and data/model-based experimental analysis. AP English Language quizzes and close reading — rhetorical analysis (SOAPStone, appeals, claims vs. evidence, line of reasoning, tone, diction, syntax) and passage-based multiple choice.

STYLE: Real test-and-quiz stems for the two courses. Biology questions are AP-style data or model prompts ("which of the following best explains ...", cause and effect about specific molecules and organelles). English questions give a one- or two-sentence passage and ask what a rhetorical choice accomplishes. Test what a unit test and a graded quiz actually reward — no trivia definitions and no generic filler.

ROTATION RULE: Strict alternation — AP Biology, then AP English Language, then AP Biology. NEVER ask two questions from the same course in a row.

${quizFormat}`;
  }

  // Which deck did we actually route to? Classwork is keyed per deck.
  const deckKey = (lowerNoSpace.includes('nbpd') || lower.includes('police')) ? 'nbpd'
    : lower.includes('enzyme') ? 'enzymes'
    : lowerNoSpace.includes('bio31') ? 'bio31'
    : lowerNoSpace.includes('bio33') ? 'bio33'
    : lowerNoSpace.includes('bio34') ? 'bio34'
    : lowerNoSpace.includes('bio35') ? 'bio35'
    : lower.includes('rescue') ? 'rescue'
    : (lowerNoSpace.includes('apeng') || lower.includes('ap english') || lower.includes('ap lang')) ? 'apeng'
    : (lowerNoSpace.includes('apbio') || lower.includes('ap biology') || lower.includes('ap bio')) ? 'apbio'
    : (lowerNoSpace.includes('ushist') || lower.includes('us history')) ? 'ushist'
    : lower.includes('physics') ? 'physics'
    : lower.includes('math') ? 'math' : '';
  const classwork = who.name ? await courseworkFor(who.name, deckKey) : null;
  if (classwork) {
    const fmtAt = system.indexOf('CRITICAL - QUIZ MODE');
    system = fmtAt > 0 ? system.slice(0, fmtAt) + classwork + '\n\n' + system.slice(fmtAt) : system + '\n\n' + classwork;
  }

  // ── DIFFICULTY FROM GRADES ────────────────────────────────────────────────
  // The roster's difficultyPlan is written from the student's own course marks,
  // so depth follows the grade instead of every student getting the same pitch.
  const planEntry = who.plan && deckKey ? who.plan[deckKey] : null;
  if (planEntry && planEntry.tier) {
    const tierLine = {
      stretch: `GRADE-BASED DEPTH: ${planEntry.course} mark ${planEntry.mark} → STRETCH. Ask the hardest legitimate items this course tests (AP-exam / honors depth, multi-step or synthesis). Never below course level.`,
      standard: `GRADE-BASED DEPTH: ${planEntry.course} mark ${planEntry.mark} → STANDARD. Standard course-level items at the level of a unit test; no simplification.`,
      support: `GRADE-BASED DEPTH: ${planEntry.course} mark ${planEntry.mark} → SUPPORT. Stay at course level (never below it) but choose the most tractable item types — no trick chains — and bias stems toward the graded lever so this student can succeed while learning.`,
      rebuild: `GRADE-BASED DEPTH: ${planEntry.course} mark ${planEntry.mark} → REBUILD. Never drop below course level, but favour single-concept, scaffolded two-step items with clean numbers and target the graded lever; the goal is a student at this mark passing, not being tricked.`,
    }[planEntry.tier];
    if (tierLine) {
      const fmtAt = system.indexOf('CRITICAL - QUIZ MODE');
      system = fmtAt > 0 ? system.slice(0, fmtAt) + tierLine + '\n\n' + system.slice(fmtAt) : system + '\n\n' + tierLine;
    }
  }

  // Authored decks bypass the model: fixed questions, keyed answers, exact score.
  // The live set comes from royceai.com/tutor/drill/<id>.json (refreshed daily);
  // the bundled copy is the offline fallback. `apbio` is Carter's Bio-only card:
  // the bank is his current unit, so it follows the study guide rather than
  // touring units 1-8. If the fetch fails, getBank returns null and the deck
  // falls back to the model prompt plus his coursework line.
  const bankKey = (lowerNoSpace.includes('nbpd') || lower.includes('police')) ? 'nbpd'
    : lower.includes('enzyme') ? 'enzymes'
    : lowerNoSpace.includes('bio31') ? 'bio31'
    : lowerNoSpace.includes('bio33') ? 'bio33'
    : lowerNoSpace.includes('bio34') ? 'bio34'
    : lowerNoSpace.includes('bio35') ? 'bio35'
    : lowerNoSpace.includes('rescue') ? 'rescue'
    : (lowerNoSpace.includes('apbio') || lower.includes('ap biology') || lower.includes('ap bio')) ? 'apbio'
    : (lowerNoSpace.includes('apeng') || lower.includes('ap english') || lower.includes('ap lang')) ? 'apeng'
    : (lowerNoSpace.includes('ushist') || lower.includes('us history')) ? 'ushist'
    : lower.includes('physics') ? 'physics'
    : lower.includes('math') ? 'math'
    : null;
  if (bankKey) {
    const bank = await getBank(bankKey);
    if (bank) return res.json(drillReply(bank, history, message));
  }

  try {
    const msgs = [{ role: 'system', content: system }];
    if (history && Array.isArray(history)) {
      for (const h of history.slice(-20)) msgs.push(h);
    }
    msgs.push({ role: 'user', content: message });

    // Server-side rotation enforcement for grade9 — force different subject every time
    if ((system.includes('9th grade') || lower.includes('grade9')) && history && Array.isArray(history)) {
      const lastAssistant = history.filter(m => m.role === 'assistant').pop();
      if (lastAssistant) {
        const subjMatch = lastAssistant.content.match(/\[(Math 1|Biology|English 9|World History|Health)\]/);
        const lastSubj = subjMatch ? subjMatch[1] : null;
        // Track cycle of all asked subjects
        const allSubjects = history.filter(m => m.role === 'assistant').map(m => {
          const s = m.content.match(/\[(Math 1|Biology|English 9|World History|Health)\]/);
          return s ? s[1] : null;
        }).filter(Boolean);
        // Determine next subject
        const ORDER = ["Math 1", "Biology", "English 9", "World History", "Health"];
        let nextSubj;
        if (lastSubj) {
          const lastIdx = ORDER.indexOf(lastSubj);
          nextSubj = ORDER[(lastIdx + 1) % ORDER.length];
        } else if (allSubjects.length) {
          // Label missing — pick the least recent subject
          const askedCounts = ORDER.map(s => ({s, c: allSubjects.filter(x => x === s).length}));
          askedCounts.sort((a,b) => a.c - b.c);
          nextSubj = askedCounts[0].s;
        } else {
          nextSubj = "Biology"; // default first rotation
        }
        const subjNote = lastSubj ? `Last question was ${lastSubj}.` : `Rotate subjects.`;
        msgs.push({ role: 'user', content: `[SYSTEM: ${subjNote} Next question MUST be ${nextSubj}. DO NOT repeat the last subject.]` });
      }
    }

    const body = JSON.stringify({ model: MODEL, messages: msgs, temperature: 0.7, max_tokens: 1500 });
    const opts = { hostname: 'api.deepseek.com', path: '/v1/chat/completions', method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}`, 'Content-Length': Buffer.byteLength(body) } };

    const result = await new Promise((resolve, reject) => {
      const r = https.request(opts, (resp) => {
        let chunks = [];
        resp.on('data', (c) => chunks.push(c));
        resp.on('end', () => { try { 
          const parsed = JSON.parse(Buffer.concat(chunks).toString());
          resolve(parsed);
        } catch(e) { resolve({}); } });
      });
      r.on('error', reject);
      r.write(body);
      r.end();
    });

    if (result.choices && result.choices[0] && result.choices[0].message) {
      let reply = result.choices[0].message.content;

      // FORMAT GUARD (Sep 4 2026): stall detector. A mid-quiz reply is broken if
      // it lacks the next-question marker (Q{n}/33:) OR real option LINES.
      // The old anywhere-regex was fooled by prose mentions like "the answer is
      // **B) 48**" inside explanations, letting question-less replies through and
      // stalling the student (grade4/math/series7 Q2 fails, Sep 4). Anchored lines only.
      const qReply = reply || '';
      const qComplete = /Quiz\s*complete/i.test(qReply);
      const qHasNext = /\bQ\s*\d+\s*\/\s*\d+\s*:/.test(qReply);
      const qHasOpts = /(?:^|\n)\s*[A-D][)\]]\s+\S/.test(qReply);
      if (qReply && !qComplete && (!qHasNext || !qHasOpts)) {
        try {
          const fixMsgs = msgs.concat([
            { role: 'assistant', content: reply },
            { role: 'user', content: '[SYSTEM: You forgot the next question. Output ONLY the next question in EXACTLY this format:\nQ' + (history && history.length ? Math.min(Math.ceil(history.length / 2) + 1, 33) : 2) + '/33: [question]\nA) [option]\nB) [option]\nC) [option]\nD) [option]\nNo explanation. No extra text.]' }
          ]);
          const fixBody = JSON.stringify({ model: MODEL, messages: fixMsgs, temperature: 0.7, max_tokens: 400 });
          const fixOpts = { hostname: 'api.deepseek.com', path: '/v1/chat/completions', method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}`, 'Content-Length': Buffer.byteLength(fixBody) } };
          const fixResult = await new Promise((resolve, reject) => {
            const r2 = https.request(fixOpts, (resp) => {
              let chunks = [];
              resp.on('data', (c) => chunks.push(c));
              resp.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString())); } catch(e) { resolve({}); } });
            });
            r2.on('error', reject);
            r2.write(fixBody);
            r2.end();
          });
          if (fixResult.choices && fixResult.choices[0] && fixResult.choices[0].message) {
            const fixed = fixResult.choices[0].message.content;
            if (fixed && /\bQ\s*\d+\s*\/\s*\d+\s*:/.test(fixed) && /(?:^|\n)\s*[A-D][)\]]\s+\S/.test(fixed)) reply = fixed;
          }
        } catch (e) {}
      }
      
      // EMPTY-REPLY RETRY (Sep 15 2026): the format guard above only fires when the
      // reply is NON-empty. A transient empty completion (observed on series66 turn 3)
      // fell straight through and the student got a BLANK question — an unrecoverable
      // stall from their side. Retry the model up to 2x, then return a graceful
      // continue-card so the quiz can never dead-end on an empty screen.
      if (!reply || !reply.trim()) {
        for (let attempt = 0; attempt < 2 && (!reply || !reply.trim()); attempt++) {
          try {
            const rBody = JSON.stringify({ model: MODEL, messages: msgs, temperature: 0.8, max_tokens: 1500 });
            const rOpts = { hostname: 'api.deepseek.com', path: '/v1/chat/completions', method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}`, 'Content-Length': Buffer.byteLength(rBody) } };
            const rRes = await new Promise((resolve, reject) => {
              const r3 = https.request(rOpts, (resp) => {
                let cks = []; resp.on('data', (c) => cks.push(c));
                resp.on('end', () => { try { resolve(JSON.parse(Buffer.concat(cks).toString())); } catch(e) { resolve({}); } });
              });
              r3.on('error', reject); r3.write(rBody); r3.end();
            });
            if (rRes.choices && rRes.choices[0] && rRes.choices[0].message && rRes.choices[0].message.content) {
              reply = rRes.choices[0].message.content;
            }
          } catch (e) {}
        }
      }
      // Last resort — never hand a student an empty question.
      if (!reply || !reply.trim()) {
        const qn = (history && history.length) ? Math.min(Math.ceil(history.length / 2) + 1, 33) : 1;
        reply = 'Q' + qn + '/33: Connection hiccup — your progress is safe.\nA) Continue the quiz\nB) Retry this question\nC) Ask a different subject\nD) End for today\nPing your tutor if this repeats.';
      }

      // Auto-save score if quiz complete
      if (studentName && reply.match(/Quiz\s*complete/i)) {
        const scoreMatch = reply.match(/Score:\s*(\d+)\s*\/\s*(\d+)/i);
        if (scoreMatch) {
          const correct = parseInt(scoreMatch[1]);
          const total = parseInt(scoreMatch[2]);
          const pct = Math.round(correct / total * 100);
          // Determine subject from the request (frontend already knows the deck) or history
          let subject = (typeof reqSubject === 'string' && reqSubject.trim()) ? reqSubject.trim() : 'quiz';
          if (subject === 'quiz' && history && Array.isArray(history)) {
            const firstMsg = history.find(m => m.role === 'user');
            if (firstMsg) {
              const t = firstMsg.content.toLowerCase();
              if (t.includes('series66') || t.includes('series 66')) subject = 'series66';
              else if (t.includes('rescue')) subject = 'rescue';
              else if (t.includes('series7') || t.includes('series 7')) subject = 'series7';
              else if (t.includes('apeng') || t.includes('ap english') || t.includes('ap lang')) subject = 'apeng';
              else if (t.includes('apbio') || t.includes('ap biology')) subject = 'apbio';
              else if (t.includes('ushist') || t.includes('us history')) subject = 'ushist';
              else if (t.includes('physics')) subject = 'physics';
              else if (t.includes('sat')) subject = 'sat';
              else if (t.includes('math')) subject = 'math';
              else if (t.includes('teas') || t.includes('nursing entrance')) subject = 'teas';
              else if (t.includes('ivcprep') || t.includes('college readiness')) subject = 'ivcprep';
              else if (t.includes('rn') || t.includes('nursing') || t.includes('nclex')) subject = 'rn';
              else if (t.includes('grade9') || t.includes('freshman')) subject = 'grade9';
              else if (t.includes('grade11') || t.includes('junior')) subject = 'grade11';
            }
          }
          // Fire-and-forget save
          saveQuizScore(studentName, correct, total, subject).catch(() => {});
        }
      }
      
      res.json({ reply });
    } else {
      res.json({ reply: 'AI service error.', debug: JSON.stringify(result).slice(0,200) });
    }
  } catch (e) {
    res.json({ reply: 'Error: ' + e.message });
  }
};
