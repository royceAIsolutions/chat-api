// Offline fallback for the US History deck (1920s & Great Depression study guide).
// Each set: Q1-Q6 True/False, Q7-Q39 multiple choice. The live sets are fetched from
// https://royceai.com/tutor/drill/ushist.json; this copy only serves if that fetch fails.
module.exports = {
 "id": "ushist",
 "title": "US History",
 "generated": "2026-12-26",
 "courses": [
  "US History"
 ],
 "source": "1920s & Great Depression study guide (5 themes); each set = 6 True/False + 33 multiple choice",
 "set_count": 3,
 "questions": [
  {
   "course": "US History",
   "unit": "Roaring economy: speculation",
   "stem": "In 1925 a Miami promoter sells lots in a drained swamp for a small deposit, assuring buyers they can resell next month at a profit without paying the balance. Sales stop when no new buyers appear, and the deposits vanish. Which label best fits the episode?",
   "correct": "A speculative bubble—buyers paid mainly because they expected resale gains, not because they planned to use the land.",
   "distractors": [
    "A bank run—depositors rushed to withdraw savings before the promoter's institution failed.",
    "Welfare capitalism—the promoter shared company profits with loyal employees.",
    "A tariff war—higher duties choked off foreign buyers for the drained land."
   ],
   "why": "Demand rested on expected resale, the defining feature of a speculative bubble; the bank-run option misreads a land scheme as a deposit panic, and welfare capitalism refers to employer benefits.",
   "n": 1,
   "options": [
    "A speculative bubble—buyers paid mainly because they expected resale gains, not because they planned to use the land.",
    "A tariff war—higher duties choked off foreign buyers for the drained land.",
    "A bank run—depositors rushed to withdraw savings before the promoter's institution failed.",
    "Welfare capitalism—the promoter shared company profits with loyal employees."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Laissez-faire and Hoover",
   "stem": "In 1925 Commerce Secretary Hoover brings trade associations to Washington to publish production statistics and adopt voluntary safety codes. When a member balks, Hoover says federal coercion would be worse than slow persuasion. What label best captures his approach?",
   "correct": "Associationalism—business cooperation through voluntary trade groups rather than mandated rules.",
   "distractors": [
    "Laissez-faire—government leaves business entirely alone and refuses even to convene such meetings.",
    "Keynesian pump priming—federal spending deliberately raises consumer demand.",
    "Welfare capitalism—employers fund private benefits to keep workers loyal."
   ],
   "why": "Hoover wanted voluntary coordination, not pure laissez-faire or federal spending; the laissez-faire option exploits the assumption that 1920s government did nothing at all.",
   "n": 2,
   "options": [
    "Keynesian pump priming—federal spending deliberately raises consumer demand.",
    "Laissez-faire—government leaves business entirely alone and refuses even to convene such meetings.",
    "Associationalism—business cooperation through voluntary trade groups rather than mandated rules.",
    "Welfare capitalism—employers fund private benefits to keep workers loyal."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Consumer culture: chain stores",
   "stem": "In 1929 a small-town council imposes a special license fee on any grocery with more than five branches, arguing that one national firm's bulk buying drains local merchants. Which development is the ordinance designed to check?",
   "correct": "The growth of chain stores, whose volume buying let them undersell independent grocers.",
   "distractors": [
    "The spread of mail-order catalogs, which let rural families bypass local shops.",
    "The rise of company towns, which tied workers' housing and wages to one employer.",
    "The expansion of installment credit, which let customers buy goods without paying cash."
   ],
   "why": "Branch networks and bulk buying identify chain stores; the mail-order option confuses remote ordering with multi-branch retailing.",
   "n": 3,
   "options": [
    "The rise of company towns, which tied workers' housing and wages to one employer.",
    "The growth of chain stores, whose volume buying let them undersell independent grocers.",
    "The expansion of installment credit, which let customers buy goods without paying cash.",
    "The spread of mail-order catalogs, which let rural families bypass local shops."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Harlem Renaissance: race records",
   "stem": "In 1928 a record company issues a catalog of blues and jazz by Black artists, advertises in Black newspapers, and sells chiefly in Black neighbourhoods under the label 'race records.' Which conclusion about segregation and Black culture does this strategy best support?",
   "correct": "Segregation produced a separate Black consumer market that made Black music commercially valuable.",
   "distractors": [
    "Segregation kept Black music out of the commercial economy, leaving it a purely folk tradition.",
    "Black artists refused to sell recordings to Black audiences and depended on white buyers.",
    "Radio's national networks had already erased the need for racially targeted marketing."
   ],
   "why": "Targeted advertising and sales show a profitable Black market shaped by segregation; the folk-tradition option mistakes separation for economic isolation.",
   "n": 4,
   "options": [
    "Black artists refused to sell recordings to Black audiences and depended on white buyers.",
    "Segregation kept Black music out of the commercial economy, leaving it a purely folk tradition.",
    "Segregation produced a separate Black consumer market that made Black music commercially valuable.",
    "Radio's national networks had already erased the need for racially targeted marketing."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Harlem Renaissance: New Negro",
   "stem": "Read this 1925 line from Alain Locke's anthology: 'The New Negro ... aims at ... a spiritual emancipation ... to be a collaborator in the building of a new world.' Which stance does the phrase 'New Negro' best identify?",
   "correct": "A demand for cultural self-definition and full citizenship, not mere imitation of white society.",
   "distractors": [
    "A strategy of accommodation that urged Black Americans to accept segregation in exchange for economic help.",
    "A nativist campaign to restrict immigration and purify the nation's racial stock.",
    "A plan for Black workers to abandon cities and return to sharecropping."
   ],
   "why": "Locke joins cultural independence to full participation; the accommodation option confuses the New Negro with an older Booker T. Washington strategy.",
   "n": 5,
   "options": [
    "A strategy of accommodation that urged Black Americans to accept segregation in exchange for economic help.",
    "A plan for Black workers to abandon cities and return to sharecropping.",
    "A nativist campaign to restrict immigration and purify the nation's racial stock.",
    "A demand for cultural self-definition and full citizenship, not mere imitation of white society."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Nativism",
   "stem": "In 1923 a fraternal lodge campaigns to remove Catholic teachers from public schools and warns that newcomers from southern Europe are 'unassimilable.' Its members demand a literacy test and a sharp cut in immigration. Which outlook does the lodge's program best represent?",
   "correct": "Nativism—hostility to allegedly foreign influences and a demand to protect a preferred native-born culture.",
   "distractors": [
    "Assimilation—a program to help immigrants adopt the host society's language and customs.",
    "Isolationism—a foreign policy of avoiding alliances and trade with other nations.",
    "Welfare capitalism—employer benefits meant to discourage union membership."
   ],
   "why": "The lodge treats Catholics and southern Europeans as culturally threatening, the core of nativism; the assimilation option confuses rejecting immigrants with integrating them.",
   "n": 6,
   "options": [
    "Isolationism—a foreign policy of avoiding alliances and trade with other nations.",
    "Welfare capitalism—employer benefits meant to discourage union membership.",
    "Assimilation—a program to help immigrants adopt the host society's language and customs.",
    "Nativism—hostility to allegedly foreign influences and a demand to protect a preferred native-born culture."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Prohibition: dry and wet",
   "stem": "In a 1926 Senate debate, one senator votes for more Prohibition agents and calls alcohol a 'national curse'; another proposes taxing beer and wine to raise revenue and calls federal raids 'unworkable.' A reporter labels the first 'bone dry' and the second 'wet.' Which pair of positions does the reporter assign?",
   "correct": "'Bone dry' means firm enforcement of the Eighteenth Amendment; 'wet' means relaxing or repealing the ban.",
   "distractors": [
    "'Bone dry' means favoring state control of liquor; 'wet' means favoring federal enforcement.",
    "'Bone dry' means a bootlegger; 'wet' means a Prohibition agent.",
    "'Bone dry' means opposing immigration; 'wet' means welcoming immigrants."
   ],
   "why": "The votes reveal the labels: drys support enforcement, wets seek relief from the ban; the bootlegger option mistakes slang for an occupation.",
   "n": 7,
   "options": [
    "'Bone dry' means a bootlegger; 'wet' means a Prohibition agent.",
    "'Bone dry' means firm enforcement of the Eighteenth Amendment; 'wet' means relaxing or repealing the ban.",
    "'Bone dry' means opposing immigration; 'wet' means welcoming immigrants.",
    "'Bone dry' means favoring state control of liquor; 'wet' means favoring federal enforcement."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "New Deal: regional planning",
   "stem": "A 1933 federal agency builds dams along a major river, sells low-cost electricity, replants eroded hillsides, and opens fertilizer plants for farmers across seven states. Critics call it 'socialized power'; supporters note that private utilities had ignored the region. Which New Deal idea does the agency embody?",
   "correct": "Regional planning—using federal resources to develop a river valley's power, soil, and industry together.",
   "distractors": [
    "Direct relief—cash payments to unemployed families with no development program.",
    "A bank holiday—a temporary closing of banks to stop runs.",
    "Court packing—adding justices to secure favorable rulings."
   ],
   "why": "Dams, power, soil work, and fertilizer show coordinated regional development, the Tennessee Valley model; the direct-relief option mistakes construction for cash aid.",
   "n": 8,
   "options": [
    "Court packing—adding justices to secure favorable rulings.",
    "A bank holiday—a temporary closing of banks to stop runs.",
    "Direct relief—cash payments to unemployed families with no development program.",
    "Regional planning—using federal resources to develop a river valley's power, soil, and industry together."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "New Deal periodization",
   "stem": "Historians divide the New Deal: 1933–34 agencies stressed emergency recovery, while 1935 laws such as the Wagner Act, Social Security, and the WPA addressed union rights and long-term security. Which label fits the second group, and why?",
   "correct": "'Second New Deal'—a shift toward durable protections for workers and the elderly, not just short-term relief.",
   "distractors": [
    "'First New Deal'—the 1933 burst of bank and farm recovery measures.",
    "'Hundred Days'—the opening session that produced emergency banking legislation.",
    "'Alphabet soup'—the nickname for agencies identified by initials."
   ],
   "why": "The 1935 measures sought lasting labor and welfare protections, marking the Second New Deal; the Hundred Days option misplaces later laws in 1933.",
   "n": 9,
   "options": [
    "'Second New Deal'—a shift toward durable protections for workers and the elderly, not just short-term relief.",
    "'First New Deal'—the 1933 burst of bank and farm recovery measures.",
    "'Alphabet soup'—the nickname for agencies identified by initials.",
    "'Hundred Days'—the opening session that produced emergency banking legislation."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "New Deal: brain trust",
   "stem": "During the 1932 campaign, a presidential candidate relies on a small group of university economists and lawyers to draft banking and securities reforms. Reporters call the advisers his 'brain trust.' What does the nickname suggest about New Deal policy-making?",
   "correct": "The New Deal drew on academic expertise and drafted reforms through unelected advisers.",
   "distractors": [
    "The New Deal was written mainly by party bosses seeking patronage jobs.",
    "The New Deal relied on bankers who opposed federal regulation.",
    "The New Deal was directed by union leaders who organized sit-down strikes."
   ],
   "why": "The nickname points to professors and lawyers shaping policy, not party machines; the banker option reverses their regulatory role.",
   "n": 10,
   "options": [
    "The New Deal was directed by union leaders who organized sit-down strikes.",
    "The New Deal was written mainly by party bosses seeking patronage jobs.",
    "The New Deal drew on academic expertise and drafted reforms through unelected advisers.",
    "The New Deal relied on bankers who opposed federal regulation."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "New Deal labor: sit-down strike",
   "stem": "In 1936 auto workers stop work but remain inside the factory, refusing to leave so managers cannot run the line with replacements without a clash. Police hesitate to force them out. What action does this describe, and why did it work?",
   "correct": "A sit-down strike—occupying the plant protected the workers' hold on the production line.",
   "distractors": [
    "An open-shop campaign—employers hired replacements to break the union.",
    "A company union—workers bargained through an employer-run committee.",
    "A consumer boycott—customers refused to buy the company's cars."
   ],
   "why": "Staying inside kept replacements off the line, the sit-down tactic; the open-shop option names the employers' counterstrategy, not the workers' action.",
   "n": 11,
   "options": [
    "A consumer boycott—customers refused to buy the company's cars.",
    "A sit-down strike—occupying the plant protected the workers' hold on the production line.",
    "An open-shop campaign—employers hired replacements to break the union.",
    "A company union—workers bargained through an employer-run committee."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Great Migration: push-pull",
   "stem": "In 1917 a Black Alabama family leaves after boll weevils and a crop lien leave them in debt; a labor agent in Pittsburgh offers a steel-mill job. No relative has preceded them. Which term names the forces acting together?",
   "correct": "Push-pull factors—crop failure and debt pushed them out, while the mill job pulled them north.",
   "distractors": [
    "Chain migration—relatives already settled in Pittsburgh sent for the family.",
    "Nativism—the family was barred from northern industry as foreign-born.",
    "Welfare capitalism—the steel company provided benefits to keep the family in Alabama."
   ],
   "why": "Debt and crop failure pushed while the job offer pulled; the chain-migration option is ruled out by the absence of relatives.",
   "n": 12,
   "options": [
    "Nativism—the family was barred from northern industry as foreign-born.",
    "Chain migration—relatives already settled in Pittsburgh sent for the family.",
    "Push-pull factors—crop failure and debt pushed them out, while the mill job pulled them north.",
    "Welfare capitalism—the steel company provided benefits to keep the family in Alabama."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "New Deal: NRA codes",
   "stem": "A 1933 federal law lets industries write codes setting minimum wages, maximum hours, and prices, with boards dominated by business and labor representatives. The Supreme Court later struck the arrangement down. What name did contemporaries give this system?",
   "correct": "Codes of fair competition—industry self-regulation under federal supervision.",
   "distractors": [
    "Collective bargaining—union contracts negotiated plant by plant.",
    "Deficit spending—government borrowing to raise consumer demand.",
    "Court packing—adding justices to uphold the law."
   ],
   "why": "The wage, hour, and price codes were the National Recovery Administration's supervised self-regulation; the collective-bargaining option confuses industry codes with union contracts.",
   "n": 13,
   "options": [
    "Deficit spending—government borrowing to raise consumer demand.",
    "Collective bargaining—union contracts negotiated plant by plant.",
    "Codes of fair competition—industry self-regulation under federal supervision.",
    "Court packing—adding justices to uphold the law."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Roaring Economy",
   "stem": "A 1927 survey finds that many families earning less than $2,500 a year own a car and a radio, often bought on installment credit. Which conclusion best corrects the view that 1920s consumer culture belonged only to the wealthy?",
   "correct": "Mass-produced goods and credit let many working-class families participate, though often by taking on debt.",
   "distractors": [
    "Installment buying was used mostly by the rich to buy luxuries.",
    "Working-class families avoided radio because it was too costly.",
    "The survey proves most families paid cash and carried no debt."
   ],
   "why": "The evidence pairs modest incomes with ownership of durable goods; the misconception is that consumer culture was confined to the rich or that credit was incidental. Wrong options either reverse the income pattern or ignore installment debt.",
   "n": 14,
   "options": [
    "Mass-produced goods and credit let many working-class families participate, though often by taking on debt.",
    "Working-class families avoided radio because it was too costly.",
    "The survey proves most families paid cash and carried no debt.",
    "Installment buying was used mostly by the rich to buy luxuries."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Roaring Economy",
   "stem": "A 1925 real-estate advertisement sells lots in new subdivisions outside the streetcar lines and promises buyers a short drive downtown. Which conclusion about the automobile's effect on American cities is best supported?",
   "correct": "Cars encouraged outward suburban growth by making land beyond transit lines practical.",
   "distractors": [
    "Cars discouraged suburban growth by making downtown traffic worse.",
    "Subdivisions appeared only where streetcar tracks already existed.",
    "Automobiles had little effect on city shape because most workers still walked."
   ],
   "why": "The ad links car ownership to land that streetcars could not serve, showing the auto reshaped urban space; the misconception is that city growth followed older transit routes. Wrong options deny or reverse that spatial effect.",
   "n": 15,
   "options": [
    "Automobiles had little effect on city shape because most workers still walked.",
    "Cars discouraged suburban growth by making downtown traffic worse.",
    "Cars encouraged outward suburban growth by making land beyond transit lines practical.",
    "Subdivisions appeared only where streetcar tracks already existed."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Changing Society",
   "stem": "In 1927 a Harlem club manager asks a Black band to play stereotyped 'jungle' numbers for white tourists and discourages protest songs. Which conclusion about the Harlem Renaissance is best supported?",
   "correct": "Black artists gained visibility, but often on terms set by white patrons and stereotypes.",
   "distractors": [
    "The Harlem Renaissance rejected jazz and blues in favour of classical music.",
    "White audiences refused to enter Harlem clubs, keeping the movement separate.",
    "The episode shows Harlem artists had complete control over their own image."
   ],
   "why": "The manager's request shows white patronage could shape Black performance; the misconception is that visibility meant artistic freedom. Wrong options reverse the audience, invent a classical turn, or overstate artists' control.",
   "n": 16,
   "options": [
    "Black artists gained visibility, but often on terms set by white patrons and stereotypes.",
    "The Harlem Renaissance rejected jazz and blues in favour of classical music.",
    "The episode shows Harlem artists had complete control over their own image.",
    "White audiences refused to enter Harlem clubs, keeping the movement separate."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Changing Society",
   "stem": "In 1932 a city school board dismisses a married teacher, explaining that her husband should support her; in the same year many wives of unemployed men seek work. Which conclusion about Depression-era gender roles is best supported?",
   "correct": "Official policy often treated married women's jobs as expendable even while families needed their wages.",
   "distractors": [
    "Married women were protected from layoffs because they were seen as family providers.",
    "The Depression ended public hostility toward working women by creating new jobs for them.",
    "School boards hired married women to replace men who had left teaching."
   ],
   "why": "The dismissals rested on the 'pin money' idea that a husband's income made women's wages unnecessary, while need pushed wives to work; the misconception is that marriage guaranteed support. Wrong options reverse or exaggerate the policy.",
   "n": 17,
   "options": [
    "The Depression ended public hostility toward working women by creating new jobs for them.",
    "Official policy often treated married women's jobs as expendable even while families needed their wages.",
    "Married women were protected from layoffs because they were seen as family providers.",
    "School boards hired married women to replace men who had left teaching."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Nativism & Conflict",
   "stem": "The trial judge in the Sacco and Vanzetti case was known for hostile remarks about the defendants' anarchism and foreign birth; the jury convicted after brief deliberation. Which conclusion about the trial is best supported?",
   "correct": "The political and ethnic atmosphere made a fair trial difficult to guarantee.",
   "distractors": [
    "The quick verdict shows jurors carefully weighed complicated ballistics evidence.",
    "The judge's hostility was harmless because anarchism was not the crime charged.",
    "The defendants' foreign birth was legally irrelevant and played no role in public opinion."
   ],
   "why": "The case occurred amid the Red Scare, and hostility toward anarchists and immigrants undermined due process; the misconception is that conviction rested only on neutral evidence. Wrong options mistake speed for care or ignore the atmosphere.",
   "n": 18,
   "options": [
    "The quick verdict shows jurors carefully weighed complicated ballistics evidence.",
    "The judge's hostility was harmless because anarchism was not the crime charged.",
    "The political and ethnic atmosphere made a fair trial difficult to guarantee.",
    "The defendants' foreign birth was legally irrelevant and played no role in public opinion."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Nativism & Conflict",
   "stem": "At the Scopes trial, Darrow called Bryan to testify as a Bible expert; Bryan conceded that some biblical passages might be read figuratively. Which conclusion about the trial's cultural conflict is best supported?",
   "correct": "Darrow undermined Bryan's literalist position, even though Scopes was still convicted.",
   "distractors": [
    "Bryan's testimony persuaded the jury to acquit Scopes of all charges.",
    "Darrow proved that the Bible and evolution were completely compatible.",
    "Bryan's concession ended fundamentalist opposition to teaching evolution."
   ],
   "why": "Bryan's admission under questioning weakened his literalist authority, but Scopes lost in court; the misconception is that the trial's legal outcome settled the cultural argument. Wrong options reverse the verdict or overstate the effect.",
   "n": 19,
   "options": [
    "Darrow undermined Bryan's literalist position, even though Scopes was still convicted.",
    "Bryan's testimony persuaded the jury to acquit Scopes of all charges.",
    "Bryan's concession ended fundamentalist opposition to teaching evolution.",
    "Darrow proved that the Bible and evolution were completely compatible."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Nativism & Conflict",
   "stem": "In 1919 a steel company advertisement calls striking workers 'Bolsheviks' and warns of revolution; after months the strike collapses. Which conclusion about the Red Scare's effect on labor is best supported?",
   "correct": "Anti-radical labels helped employers discredit ordinary wage strikes and weaken unions.",
   "distractors": [
    "The strike collapse proves workers were actually planning a revolution.",
    "The advertisement helped strikers win public sympathy and federal mediation.",
    "The Red Scare had no effect on labor because strikes were about wages only."
   ],
   "why": "Employers linked union demands to subversion, using Red Scare fears against the strike; the misconception is that all labor unrest was radical or that the scare stayed separate from labor. Wrong options accept the label, reverse its effect, or deny any link.",
   "n": 20,
   "options": [
    "The strike collapse proves workers were actually planning a revolution.",
    "Anti-radical labels helped employers discredit ordinary wage strikes and weaken unions.",
    "The advertisement helped strikers win public sympathy and federal mediation.",
    "The Red Scare had no effect on labor because strikes were about wages only."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Prohibition",
   "stem": "Al Capone was finally imprisoned for federal tax evasion rather than for bootlegging or gang violence. Which conclusion about Prohibition enforcement is best supported?",
   "correct": "Authorities often struggled to convict gangsters for Prohibition crimes or murder, so they used other laws.",
   "distractors": [
    "The tax conviction proves Capone had no role in bootlegging.",
    "Federal agents easily won Prohibition convictions whenever they had evidence.",
    "Tax evasion was the only crime Capone was ever suspected of committing."
   ],
   "why": "The tax case succeeded where Prohibition and murder prosecutions had failed, revealing enforcement weaknesses; the misconception is that the ban gave authorities easy convictions. Wrong options treat the tax charge as proof of innocence or ignore enforcement problems.",
   "n": 21,
   "options": [
    "Authorities often struggled to convict gangsters for Prohibition crimes or murder, so they used other laws.",
    "The tax conviction proves Capone had no role in bootlegging.",
    "Federal agents easily won Prohibition convictions whenever they had evidence.",
    "Tax evasion was the only crime Capone was ever suspected of committing."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Prohibition",
   "stem": "In 1931 the Wickersham Commission found Prohibition widely violated and enforcement inadequate, yet some members still defended the goal of banning alcohol. Which conclusion about the repeal debate is best supported?",
   "correct": "Many critics had turned against Prohibition as unenforceable without abandoning temperance ideals entirely.",
   "distractors": [
    "The commission's findings ended all support for Prohibition immediately.",
    "The report showed Prohibition was working well in most cities.",
    "The commission recommended that the federal government take over all liquor sales."
   ],
   "why": "The report separated the goal of temperance from the failed enforcement of Prohibition; the misconception is that all critics wanted unrestricted drinking. Wrong options overstate the report or reverse its findings.",
   "n": 22,
   "options": [
    "The report showed Prohibition was working well in most cities.",
    "The commission's findings ended all support for Prohibition immediately.",
    "Many critics had turned against Prohibition as unenforceable without abandoning temperance ideals entirely.",
    "The commission recommended that the federal government take over all liquor sales."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal",
   "stem": "In 1932 thousands of World War I veterans camped in Washington to demand early payment of a bonus; Hoover ordered the army to clear them, and images of the eviction spread. Why did this incident damage Hoover's reputation?",
   "correct": "It made him seem indifferent to suffering veterans and unwilling to offer federal help.",
   "distractors": [
    "It showed Hoover had personally promised the veterans their bonus and then paid them.",
    "It convinced voters that Hoover was too generous with federal relief.",
    "It proved the veterans were all radical agitators who rejected government aid."
   ],
   "why": "The forceful removal of needy veterans reinforced the image of Hoover as callous; the misconception is that his reputation suffered because he was too generous. Wrong options reverse the public reaction or accept administration labels.",
   "n": 23,
   "options": [
    "It convinced voters that Hoover was too generous with federal relief.",
    "It showed Hoover had personally promised the veterans their bonus and then paid them.",
    "It proved the veterans were all radical agitators who rejected government aid.",
    "It made him seem indifferent to suffering veterans and unwilling to offer federal help."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal",
   "stem": "In 1930 Hoover asked business leaders to maintain wages and avoid layoffs; when profits fell, many firms cut wages anyway. Which conclusion about Hoover's recovery strategy is best supported?",
   "correct": "Hoover relied on voluntary cooperation, which failed when firms faced falling profits.",
   "distractors": [
    "Hoover imposed mandatory wage controls that kept pay high through 1930.",
    "Hoover's strategy succeeded because business leaders kept all workers employed.",
    "Hoover refused to meet business leaders because he opposed any federal involvement."
   ],
   "why": "The episode shows Hoover's preference for voluntary business action rather than direct controls; the misconception is that he did nothing or that he imposed mandates. Wrong options claim coercion, success, or total withdrawal.",
   "n": 24,
   "options": [
    "Hoover refused to meet business leaders because he opposed any federal involvement.",
    "Hoover imposed mandatory wage controls that kept pay high through 1930.",
    "Hoover's strategy succeeded because business leaders kept all workers employed.",
    "Hoover relied on voluntary cooperation, which failed when firms faced falling profits."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal",
   "stem": "The Civilian Conservation Corps enrolled young men in work camps, but Black enrollees were segregated and often assigned to menial tasks. Which conclusion about New Deal relief is best supported?",
   "correct": "New Deal programs expanded federal aid but often preserved racial discrimination.",
   "distractors": [
    "The CCC refused all Black applicants and enrolled only white men.",
    "The CCC was designed mainly to enforce segregation in the South.",
    "New Deal relief was equally available to Black and white workers in practice."
   ],
   "why": "The CCC shows federal relief reaching Black Americans while institutional racism limited its benefits; the misconception is that New Deal programs were either segregated entirely or racially neutral. Wrong options exaggerate or deny discrimination.",
   "n": 25,
   "options": [
    "New Deal programs expanded federal aid but often preserved racial discrimination.",
    "New Deal relief was equally available to Black and white workers in practice.",
    "The CCC was designed mainly to enforce segregation in the South.",
    "The CCC refused all Black applicants and enrolled only white men."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal",
   "stem": "Many farmers resented the Agricultural Adjustment Act's limits on acreage and livestock, and some cotton growers opposed plowing under crops while people went hungry. Which conclusion about New Deal farm policy is best supported?",
   "correct": "The AAA raised some farm incomes but could conflict with farmers' independence and public concerns about scarcity.",
   "distractors": [
    "The AAA was popular with all farmers because it never limited production.",
    "The AAA ended the Depression in rural areas by guaranteeing full employment.",
    "The AAA's main goal was to increase crop prices by encouraging overproduction."
   ],
   "why": "The AAA used scarcity to raise prices, producing both benefits and resentment; the misconception is that farmers unanimously welcomed production controls. Wrong options deny limits, overstate recovery, or reverse the policy's mechanism.",
   "n": 26,
   "options": [
    "The AAA's main goal was to increase crop prices by encouraging overproduction.",
    "The AAA raised some farm incomes but could conflict with farmers' independence and public concerns about scarcity.",
    "The AAA ended the Depression in rural areas by guaranteeing full employment.",
    "The AAA was popular with all farmers because it never limited production."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Roaring economy — Ponzi finance",
   "stem": "A 1920 promoter promises investors a 50% return in 90 days and pays the first investors with money from later investors. New deposits slow sharply in the third month. Which sequence best explains why the scheme was certain to collapse?",
   "correct": "Payments to early investors required a growing flow of new deposits, so a slowdown left no money for promised returns.",
   "distractors": [
    "The promoter's manufacturing profits fell when wartime demand ended, so he could not pay dividends.",
    "Federal regulators froze the promoter's accounts as soon as the first investors complained.",
    "The first investors lost their money immediately because no returns were ever paid to anyone."
   ],
   "why": "The plan depended on new money, not profit; the manufacturing-profits option assumes a real business, and the no-returns option misreads a Ponzi scheme, which pays early investors to build trust.",
   "n": 27,
   "options": [
    "Federal regulators froze the promoter's accounts as soon as the first investors complained.",
    "Payments to early investors required a growing flow of new deposits, so a slowdown left no money for promised returns.",
    "The first investors lost their money immediately because no returns were ever paid to anyone.",
    "The promoter's manufacturing profits fell when wartime demand ended, so he could not pay dividends."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Roaring economy — radio regulation",
   "stem": "Licensed U.S. radio stations rose from 5 in 1921 to about 570 in 1922, and listeners complained that stations drowned one another out. Congress then passed the Radio Act of 1927. Which conclusion about that law is best supported?",
   "correct": "Federal licensing was needed to assign frequencies and reduce interference among rapidly growing stations.",
   "distractors": [
    "The law nationalized all radio stations because private broadcasters could not attract advertisers.",
    "The law ended radio broadcasting until the government could build its own network.",
    "The law was mainly a tax measure, since interference had already been solved by station owners."
   ],
   "why": "Rapid station growth and interference created a coordination problem, which licensing addressed. The nationalized and ended-broadcasting options assume federal ownership rather than regulation, and the tax option ignores the interference evidence.",
   "n": 28,
   "options": [
    "The law was mainly a tax measure, since interference had already been solved by station owners.",
    "The law nationalized all radio stations because private broadcasters could not attract advertisers.",
    "Federal licensing was needed to assign frequencies and reduce interference among rapidly growing stations.",
    "The law ended radio broadcasting until the government could build its own network."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Roaring economy — Ford and mass production",
   "stem": "At Ford's Highland Park plant, assembling a car took about 12.5 hours in 1913; after the moving assembly line was introduced, it took about 93 minutes. Which conclusion about mass production does this comparison best support?",
   "correct": "The moving line sharply cut labor time per car by bringing work to each worker instead of workers to the car.",
   "distractors": [
    "The moving line raised worker pay automatically, so Ford no longer needed to recruit immigrants.",
    "The moving line made each car more individually crafted and therefore more expensive to produce.",
    "The moving line reduced labor time only because Ford stopped using interchangeable parts."
   ],
   "why": "The time fell from roughly 12.5 hours to about 1.5 hours, showing the line's productivity gain. The individually-crafted option confuses mass production with custom work; the interchangeable-parts option reverses a key Ford method.",
   "n": 29,
   "options": [
    "The moving line made each car more individually crafted and therefore more expensive to produce.",
    "The moving line raised worker pay automatically, so Ford no longer needed to recruit immigrants.",
    "The moving line reduced labor time only because Ford stopped using interchangeable parts.",
    "The moving line sharply cut labor time per car by bringing work to each worker instead of workers to the car."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Changing society — Nineteenth Amendment",
   "stem": "In June 1919 suffragists celebrated Congress's approval of the Nineteenth Amendment. Which statement correctly identifies the remaining constitutional step before it became law?",
   "correct": "Ratification by three-fourths of the states, meaning 36 state legislatures, before certification.",
   "distractors": [
    "Approval by a majority of voters in a national referendum called by Congress.",
    "Signature by the president after Congress passed the amendment.",
    "A ruling by the Supreme Court that the amendment did not violate state voting laws."
   ],
   "why": "Article V requires three-fourths of the states to ratify a constitutional amendment; the Nineteenth reached 36 states in 1920. The referendum, presidential-signature, and Court options confuse ordinary lawmaking with amendment ratification.",
   "n": 30,
   "options": [
    "Ratification by three-fourths of the states, meaning 36 state legislatures, before certification.",
    "Signature by the president after Congress passed the amendment.",
    "Approval by a majority of voters in a national referendum called by Congress.",
    "A ruling by the Supreme Court that the amendment did not violate state voting laws."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Changing society — Lindbergh and mass media",
   "stem": "Lindbergh's 1927 flight was followed by ticker-tape parades, national radio coverage, and advertisements using his image. Which conclusion about 1920s mass culture does this evidence best support?",
   "correct": "Mass media could turn a single achievement into a national celebrity and a commercial symbol.",
   "distractors": [
    "Aviation immediately replaced railroads as the nation's main freight carrier.",
    "The federal government sponsored the flight to promote its own aircraft industry.",
    "Radio had little effect on national culture because it reached only a few listeners."
   ],
   "why": "Parades, radio, and ads show media linking a personal feat to national fame and marketing. The railroad option overstates aviation's impact; the radio option contradicts the evidence of national coverage.",
   "n": 31,
   "options": [
    "Radio had little effect on national culture because it reached only a few listeners.",
    "The federal government sponsored the flight to promote its own aircraft industry.",
    "Aviation immediately replaced railroads as the nation's main freight carrier.",
    "Mass media could turn a single achievement into a national celebrity and a commercial symbol."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Changing society — Harlem Renaissance",
   "stem": "In 1920s Harlem, a whites-only nightclub hired Black jazz musicians but barred Black patrons, while Black-owned newspapers, bookstores, and theaters drew Black audiences. Which conclusion about the Harlem Renaissance does this contrast best support?",
   "correct": "Black cultural life included institution-building that served Black communities even where white-owned venues segregated them.",
   "distractors": [
    "The Harlem Renaissance was created only for white tourists and had no Black audience.",
    "Black artists and audiences enjoyed equal access to Harlem's entertainment venues.",
    "Harlem's cultural institutions were financed mainly by state and federal arts agencies."
   ],
   "why": "The contrast shows both segregation and a parallel Black institution-building network. The only-for-white-tourists option ignores Black-owned outlets; the equal-access option contradicts the whites-only club.",
   "n": 32,
   "options": [
    "Black cultural life included institution-building that served Black communities even where white-owned venues segregated them.",
    "Harlem's cultural institutions were financed mainly by state and federal arts agencies.",
    "Black artists and audiences enjoyed equal access to Harlem's entertainment venues.",
    "The Harlem Renaissance was created only for white tourists and had no Black audience."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Changing society — Great Migration and conflict",
   "stem": "In July 1919, a Black teenager swimming off a Chicago beach was stoned and drowned, and the resulting riots killed 38 people. Which conclusion about the Great Migration's effects does this event best support?",
   "correct": "Rapid Black migration into northern cities intensified white resistance and produced deadly urban racial conflict.",
   "distractors": [
    "The Great Migration ended in 1919 because Black migrants returned to the South after the riot.",
    "Chicago had no pattern of residential segregation, so the violence was unrelated to migration.",
    "The riot was caused mainly by Prohibition agents raiding immigrant saloons."
   ],
   "why": "The 1919 Chicago riot followed wartime migration and housing competition; it shows migration's conflict side. The migration-ended option misreads a racial clash as demographic reversal; the Prohibition option invents a cause unsupported by the event.",
   "n": 33,
   "options": [
    "The riot was caused mainly by Prohibition agents raiding immigrant saloons.",
    "Rapid Black migration into northern cities intensified white resistance and produced deadly urban racial conflict.",
    "Chicago had no pattern of residential segregation, so the violence was unrelated to migration.",
    "The Great Migration ended in 1919 because Black migrants returned to the South after the riot."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Nativism & conflict — Klan political power",
   "stem": "At the 1924 Democratic National Convention, a plank condemning the Ku Klux Klan failed narrowly, and the party avoided naming the Klan in its platform. Which conclusion about the Klan's political influence is best supported?",
   "correct": "The Klan had enough leverage in the party to block a direct condemnation, even though it was not openly endorsed.",
   "distractors": [
    "The Klan was legally outlawed by the Democratic Party at its 1924 convention.",
    "Both major parties officially endorsed the Klan's platform in 1924.",
    "The Klan had no influence outside Indiana and could not affect national politics."
   ],
   "why": "A narrow failure to condemn shows political leverage without formal endorsement. The outlawed option confuses a party platform vote with legal prohibition; the no-influence-outside-Indiana option ignores the national convention fight.",
   "n": 34,
   "options": [
    "The Klan was legally outlawed by the Democratic Party at its 1924 convention.",
    "The Klan had enough leverage in the party to block a direct condemnation, even though it was not openly endorsed.",
    "The Klan had no influence outside Indiana and could not affect national politics.",
    "Both major parties officially endorsed the Klan's platform in 1924."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Nativism & conflict — Sacco and Vanzetti",
   "stem": "After Italian immigrant anarchists Sacco and Vanzetti were executed in 1927, protests erupted in Europe and Latin America. Which conclusion about their trial is best supported?",
   "correct": "The case became an international symbol of nativist and political injustice, not merely a local murder trial.",
   "distractors": [
    "The executions ended the Red Scare by proving that radicals had no support abroad.",
    "The protests showed that courts in Massachusetts had granted the defendants a new trial.",
    "The international reaction proved that the ballistic evidence was forged."
   ],
   "why": "Worldwide protests indicate the case was read as a political and nativist cause. The ended-the-Red-Scare option misreads foreign anger as domestic calm; the new-trial option invents a legal outcome.",
   "n": 35,
   "options": [
    "The case became an international symbol of nativist and political injustice, not merely a local murder trial.",
    "The protests showed that courts in Massachusetts had granted the defendants a new trial.",
    "The executions ended the Red Scare by proving that radicals had no support abroad.",
    "The international reaction proved that the ballistic evidence was forged."
   ],
   "answer": "A"
  },
  {
   "course": "US History",
   "unit": "Prohibition — Volstead Act threshold",
   "stem": "The Volstead Act defined 'intoxicating' liquor as more than 0.5 percent alcohol by volume. A brewer markets 'near beer' at 0.4 percent. Which conclusion best follows?",
   "correct": "The product was legal under the federal definition, though drys argued that near beer encouraged a taste for alcohol.",
   "distractors": [
    "The product was illegal because the Volstead Act banned all beer and wine without exception.",
    "The product was legal only if a doctor wrote a prescription for medicinal alcohol.",
    "The product was illegal because any beverage made in a brewery violated Prohibition."
   ],
   "why": "Applying the 0.5 percent rule, 0.4 percent near beer fell below the threshold. The banned-all-beer option ignores the threshold; the prescription option confuses near beer with medicinal alcohol loopholes.",
   "n": 36,
   "options": [
    "The product was legal only if a doctor wrote a prescription for medicinal alcohol.",
    "The product was illegal because any beverage made in a brewery violated Prohibition.",
    "The product was illegal because the Volstead Act banned all beer and wine without exception.",
    "The product was legal under the federal definition, though drys argued that near beer encouraged a taste for alcohol."
   ],
   "answer": "D"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal — FHA and redlining",
   "stem": "The Federal Housing Administration in the 1930s insured long-term home mortgages but advised appraisers to mark Black and mixed neighborhoods as risky 'red' areas. Which conclusion about New Deal housing policy is best supported?",
   "correct": "It expanded homeownership for many while institutionalizing racial discrimination in mortgage lending.",
   "distractors": [
    "It banned racial segregation in housing by refusing to insure any segregated neighborhood.",
    "It helped only renters, because the federal government did not insure home mortgages.",
    "It was designed mainly to rescue failing banks rather than to affect home buying."
   ],
   "why": "FHA insurance widened access, but its appraisal maps entrenched redlining. The banned-segregation option reverses the maps; the renters-only option ignores mortgage insurance.",
   "n": 37,
   "options": [
    "It banned racial segregation in housing by refusing to insure any segregated neighborhood.",
    "It expanded homeownership for many while institutionalizing racial discrimination in mortgage lending.",
    "It was designed mainly to rescue failing banks rather than to affect home buying.",
    "It helped only renters, because the federal government did not insure home mortgages."
   ],
   "answer": "B"
  },
  {
   "course": "US History",
   "unit": "Depression & Dust Bowl — shelterbelt",
   "stem": "In 1935 the federal government began planting a 'shelterbelt' of trees from Texas to North Dakota. Which problem did it target, and what limited its immediate effect?",
   "correct": "Wind erosion of Dust Bowl soil; the trees took years to mature and could not stop the next storms.",
   "distractors": [
    "Urban overcrowding; the trees were meant to create new suburbs for Dust Bowl migrants.",
    "River flooding; the trees were dams that could hold back spring floods immediately.",
    "Bank failures; the trees were planted as collateral for new farm mortgages."
   ],
   "why": "Shelterbelts were windbreaks against soil blowing, but trees mature slowly. The flooding and bank options confuse the program with dams or finance; the suburbs option misreads a rural conservation project.",
   "n": 38,
   "options": [
    "River flooding; the trees were dams that could hold back spring floods immediately.",
    "Bank failures; the trees were planted as collateral for new farm mortgages.",
    "Wind erosion of Dust Bowl soil; the trees took years to mature and could not stop the next storms.",
    "Urban overcrowding; the trees were meant to create new suburbs for Dust Bowl migrants."
   ],
   "answer": "C"
  },
  {
   "course": "US History",
   "unit": "Depression & New Deal — Fair Labor Standards Act",
   "stem": "The Fair Labor Standards Act of 1938 set a minimum wage and maximum hours and restricted child labor. In 1939 a covered factory employs 14-year-olds and pays below the minimum. Which conclusion best follows?",
   "correct": "The factory's practices violated federal law for covered manufacturing work.",
   "distractors": [
    "The factory was acting legally because the FLSA left wage and child-labor rules to the states.",
    "The factory was acting legally because the FLSA applied only to farm workers.",
    "The factory was acting legally because 14-year-olds could work unlimited hours in factories."
   ],
   "why": "The FLSA set federal minimum-wage and child-labor standards for covered firms. The states-only and farm-workers options reverse its scope; the unlimited-hours option ignores child-labor limits.",
   "n": 39,
   "options": [
    "The factory was acting legally because the FLSA left wage and child-labor rules to the states.",
    "The factory was acting legally because the FLSA applied only to farm workers.",
    "The factory was acting legally because 14-year-olds could work unlimited hours in factories.",
    "The factory's practices violated federal law for covered manufacturing work."
   ],
   "answer": "D"
  }
 ],
 "sets": [
  {
   "set": 5,
   "generated": "2026-12-24",
   "questions": [
    {
     "course": "US History",
     "unit": "Roaring economy",
     "stem": "Treasury Secretary Andrew Mellon argued in the 1920s that high wartime tax rates on the wealthy discouraged investment. Which causal chain best expresses the result he predicted from cutting those rates?",
     "correct": "Lower top rates would free wealthy investors' money, which would be invested in factories and stocks, raising output and eventually tax receipts.",
     "distractors": [
      "Lower top rates would raise the price of imported goods, which would shift consumer spending to domestic manufacturers and raise tariff revenue.",
      "Lower top rates would reduce federal borrowing, which would lower interest rates and force banks to lend more to small farmers.",
      "Lower top rates would shrink the federal budget, which would reduce demand and cause businesses to cut prices and hire more workers."
     ],
     "why": "Mellon's 'trickle-down' logic assumed tax cuts on the rich would be invested and expand the economy; the tariff, borrowing, and austerity chains attach unrelated mechanisms.",
     "n": 1,
     "options": [
      "Lower top rates would free wealthy investors' money, which would be invested in factories and stocks, raising output and eventually tax receipts.",
      "Lower top rates would shrink the federal budget, which would reduce demand and cause businesses to cut prices and hire more workers.",
      "Lower top rates would reduce federal borrowing, which would lower interest rates and force banks to lend more to small farmers.",
      "Lower top rates would raise the price of imported goods, which would shift consumer spending to domestic manufacturers and raise tariff revenue."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Roaring economy",
     "stem": "The Federal Reserve kept interest rates relatively low for much of the 1920s. What sequence best accounts for how that policy could later make the 1929 downturn worse?",
     "correct": "Cheap credit encouraged borrowing for speculation and consumer purchases; when asset prices fell, debtors cut spending and defaulted, weakening banks and shrinking credit.",
     "distractors": [
      "Cheap credit raised savings rates; when the crash came, savers withdrew deposits and forced banks to call in loans.",
      "Cheap credit caused inflation; when the crash came, the Federal Reserve raised interest rates and caused a deflationary spiral.",
      "Cheap credit reduced stock prices; when the crash came, investors shifted money into bonds and stabilized the banks."
     ],
     "why": "Easy money fed debt-financed spending and speculation, so a price decline turned into defaults and a credit contraction; the other chains assume savings, rate increases, or price declines that the policy did not produce.",
     "n": 2,
     "options": [
      "Cheap credit caused inflation; when the crash came, the Federal Reserve raised interest rates and caused a deflationary spiral.",
      "Cheap credit reduced stock prices; when the crash came, investors shifted money into bonds and stabilized the banks.",
      "Cheap credit raised savings rates; when the crash came, savers withdrew deposits and forced banks to call in loans.",
      "Cheap credit encouraged borrowing for speculation and consumer purchases; when asset prices fell, debtors cut spending and defaulted, weakening banks and shrinking credit."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "How did the National Woman's Party under Alice Paul alter the suffrage campaign after 1913?",
     "correct": "It demanded a federal constitutional amendment and picketed the White House, forcing Congress to act ahead of the slower state-by-state referenda.",
     "distractors": [
      "It abandoned suffrage for wartime service, hoping Congress would reward women with the vote after the war.",
      "It concentrated on winning state referenda in the South, where the National American Woman Suffrage Association had failed.",
      "It sought a Supreme Court ruling that the 14th Amendment already guaranteed women the vote."
     ],
     "why": "The National Woman's Party shifted from state-by-state campaigns to federal amendment pressure and wartime picketing; the other options reverse its strategy or confuse it with other groups.",
     "n": 3,
     "options": [
      "It concentrated on winning state referenda in the South, where the National American Woman Suffrage Association had failed.",
      "It abandoned suffrage for wartime service, hoping Congress would reward women with the vote after the war.",
      "It demanded a federal constitutional amendment and picketed the White House, forcing Congress to act ahead of the slower state-by-state referenda.",
      "It sought a Supreme Court ruling that the 14th Amendment already guaranteed women the vote."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "What sequence best explains why the Great Migration slowed around 1920-21 and then resumed later in the 1920s?",
     "correct": "Wartime factory demand ended and a brief postwar recession reduced northern jobs; then the 1924 immigration law cut European labor, and northern employers recruited Black workers again.",
     "distractors": [
      "Southern floods drove Black workers north in 1919; then the 1924 law barred them from returning south and forced them to stay.",
      "Northern unions welcomed Black workers during the war; then the 1924 law gave unions control over hiring and slowed migration.",
      "The 19th Amendment drew women into northern factories in 1920; then the 1924 law reduced female labor and reopened jobs to men."
     ],
     "why": "Migration followed labor demand: it fell in the 1920-21 slump and rose when immigration restriction tightened the northern labor supply; the distractors invent floods, union control, or a female-labor effect.",
     "n": 4,
     "options": [
      "Southern floods drove Black workers north in 1919; then the 1924 law barred them from returning south and forced them to stay.",
      "The 19th Amendment drew women into northern factories in 1920; then the 1924 law reduced female labor and reopened jobs to men.",
      "Northern unions welcomed Black workers during the war; then the 1924 law gave unions control over hiring and slowed migration.",
      "Wartime factory demand ended and a brief postwar recession reduced northern jobs; then the 1924 immigration law cut European labor, and northern employers recruited Black workers again."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism and conflict",
     "stem": "What sequence best explains how the Scopes 'Monkey Trial' came to be held in Dayton, Tennessee, in 1925?",
     "correct": "The ACLU offered to pay for a test case; Dayton businessmen saw a chance for publicity and advertised for a teacher; John Scopes volunteered; the trial drew national reporters.",
     "distractors": [
      "Tennessee's governor selected Dayton as a neutral site; the Butler Act required a local teacher to be prosecuted there; reporters then followed the case.",
      "William Jennings Bryan chose Dayton to challenge evolution; local ministers recruited Scopes; the ACLU then joined the prosecution.",
      "The Supreme Court ordered a test case in Dayton; Scopes was chosen by the school board; the trial was closed to reporters."
     ],
     "why": "The trial began as a staged test case promoted by Dayton boosters after the ACLU's offer, with Scopes volunteering; the distractors reverse the roles of the ACLU, Bryan, and the courts.",
     "n": 5,
     "options": [
      "William Jennings Bryan chose Dayton to challenge evolution; local ministers recruited Scopes; the ACLU then joined the prosecution.",
      "Tennessee's governor selected Dayton as a neutral site; the Butler Act required a local teacher to be prosecuted there; reporters then followed the case.",
      "The ACLU offered to pay for a test case; Dayton businessmen saw a chance for publicity and advertised for a teacher; John Scopes volunteered; the trial drew national reporters.",
      "The Supreme Court ordered a test case in Dayton; Scopes was chosen by the school board; the trial was closed to reporters."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Nativism and conflict",
     "stem": "Which explanation best accounts for the Red Scare receding after 1920 while nativist immigration restriction still advanced in 1924?",
     "correct": "The feared revolutionary wave did not materialize and the raids lost public favor, but economic and cultural anxieties about immigrants remained strong enough to support quotas.",
     "distractors": [
      "The raids proved that radicals had been deported, so Congress no longer needed to restrict immigration.",
      "The public rejected nativism after the Palmer Raids, and the 1924 law passed only because business demanded cheap labor.",
      "The Soviet Union signed a treaty with the United States, ending fears of communism and leaving only religious prejudice."
     ],
     "why": "The Red Scare faded as immediate fear subsided and raids drew criticism, but nativism persisted and produced the 1924 quotas; the other options invent causation or reversal.",
     "n": 6,
     "options": [
      "The feared revolutionary wave did not materialize and the raids lost public favor, but economic and cultural anxieties about immigrants remained strong enough to support quotas.",
      "The raids proved that radicals had been deported, so Congress no longer needed to restrict immigration.",
      "The public rejected nativism after the Palmer Raids, and the 1924 law passed only because business demanded cheap labor.",
      "The Soviet Union signed a treaty with the United States, ending fears of communism and leaving only religious prejudice."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "What sequence best explains how World War I helped Prohibition supporters secure the 18th Amendment?",
     "correct": "Wartime concern about grain use and anti-German sentiment weakened opponents, Congress passed the amendment in 1917, and enough states ratified it by 1919.",
     "distractors": [
      "Wartime beer shortages led brewers to ask Congress for a ban; ratification followed quickly in 1920.",
      "The war created a federal income tax that replaced alcohol taxes, so Congress repealed liquor taxes and banned saloons in 1917.",
      "Women's wartime service persuaded every state to grant suffrage, and women then voted in enough states to ratify Prohibition."
     ],
     "why": "Wartime sacrifice and hostility to German brewers reduced resistance, allowing the amendment to pass Congress in 1917 and be ratified by 1919; the other chains reverse causation or mix up suffrage.",
     "n": 7,
     "options": [
      "Wartime concern about grain use and anti-German sentiment weakened opponents, Congress passed the amendment in 1917, and enough states ratified it by 1919.",
      "The war created a federal income tax that replaced alcohol taxes, so Congress repealed liquor taxes and banned saloons in 1917.",
      "Women's wartime service persuaded every state to grant suffrage, and women then voted in enough states to ratify Prohibition.",
      "Wartime beer shortages led brewers to ask Congress for a ban; ratification followed quickly in 1920."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "Why did Prohibition enforcement become a cultural conflict between rural Protestants and urban immigrants rather than simply a law-enforcement problem?",
     "correct": "Rural Protestants saw the saloon as a threat to family and morals and backed the ban, while many urban immigrants saw drinking as part of ethnic community life and resisted it.",
     "distractors": [
      "Rural Protestants opposed Prohibition because they wanted federal revenue from liquor taxes, while urban immigrants supported it to protect factory workers.",
      "Urban immigrants supported Prohibition because it weakened political machines, while rural Protestants opposed it because it expanded federal power.",
      "Both groups opposed Prohibition, but rural Protestants disobeyed openly while urban immigrants smuggled liquor quietly."
     ],
     "why": "Prohibition drew support from rural Protestant moral reform and faced resistance in immigrant cities where drinking was embedded in ethnic life; the other options reverse or invent the groups' positions.",
     "n": 8,
     "options": [
      "Rural Protestants opposed Prohibition because they wanted federal revenue from liquor taxes, while urban immigrants supported it to protect factory workers.",
      "Both groups opposed Prohibition, but rural Protestants disobeyed openly while urban immigrants smuggled liquor quietly.",
      "Urban immigrants supported Prohibition because it weakened political machines, while rural Protestants opposed it because it expanded federal power.",
      "Rural Protestants saw the saloon as a threat to family and morals and backed the ban, while many urban immigrants saw drinking as part of ethnic community life and resisted it."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression and New Deal",
     "stem": "What sequence best explains why many tenant farmers and sharecroppers gained little from the Agricultural Adjustment Act?",
     "correct": "Landowners signed the acreage-reduction contracts, took the payments, and often evicted tenants or shifted land to other uses, leaving landless farmworkers with less work.",
     "distractors": [
      "Tenants signed the contracts directly, but the government paid them in crop surplus rather than cash, so they could not buy seed.",
      "The AAA paid tenants to move to California, where factory jobs were waiting, so few remained on southern farms.",
      "The AAA required landowners to hire more sharecroppers, but the wage increases pushed many farms into bankruptcy."
     ],
     "why": "Payment went to landowners who controlled the contracts, and they often cut tenancy, so benefits bypassed the rural poor; the wrong options invent direct tenant payments, migration, or hiring requirements.",
     "n": 9,
     "options": [
      "Landowners signed the acreage-reduction contracts, took the payments, and often evicted tenants or shifted land to other uses, leaving landless farmworkers with less work.",
      "The AAA paid tenants to move to California, where factory jobs were waiting, so few remained on southern farms.",
      "The AAA required landowners to hire more sharecroppers, but the wage increases pushed many farms into bankruptcy.",
      "Tenants signed the contracts directly, but the government paid them in crop surplus rather than cash, so they could not buy seed."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression and New Deal",
     "stem": "How was the Civilian Conservation Corps meant to fight both unemployment and Dust Bowl damage at the same time?",
     "correct": "Unemployed young men were hired for conservation work, planted shelterbelts and improved soil, and their wages helped support their families.",
     "distractors": [
      "The government bought marginal farms and resettled families in cities, where they worked in defense plants and sent money home.",
      "The CCC paid farmers to leave fields fallow, and the resulting grass cover reduced wind erosion while raising crop prices.",
      "The CCC gave direct cash relief to Dust Bowl families, who then moved to California and found agricultural work."
     ],
     "why": "The CCC combined relief employment with soil and wind-erosion projects, so wages and conservation worked together; the distractors confuse it with acreage payments, resettlement, or direct relief.",
     "n": 10,
     "options": [
      "The CCC gave direct cash relief to Dust Bowl families, who then moved to California and found agricultural work.",
      "The CCC paid farmers to leave fields fallow, and the resulting grass cover reduced wind erosion while raising crop prices.",
      "The government bought marginal farms and resettled families in cities, where they worked in defense plants and sent money home.",
      "Unemployed young men were hired for conservation work, planted shelterbelts and improved soil, and their wages helped support their families."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression and New Deal",
     "stem": "How did the Social Security Act of 1935 create a new federal role in Americans' old age?",
     "correct": "Payroll taxes on covered workers and employers funded federal old-age pensions, making retirement income a national entitlement rather than only a state or family responsibility.",
     "distractors": [
      "Federal income taxes funded direct relief for all unemployed workers, replacing state and local poor laws.",
      "The act gave states block grants to run their own pension systems, with no federal payroll tax or national benefit.",
      "The act required employers to buy private annuities for workers, with the federal government guaranteeing profits."
     ],
     "why": "Social Security created federally administered old-age insurance funded by payroll taxes, a new national entitlement; the others describe relief, block grants, or private annuities.",
     "n": 11,
     "options": [
      "Payroll taxes on covered workers and employers funded federal old-age pensions, making retirement income a national entitlement rather than only a state or family responsibility.",
      "The act required employers to buy private annuities for workers, with the federal government guaranteeing profits.",
      "The act gave states block grants to run their own pension systems, with no federal payroll tax or national benefit.",
      "Federal income taxes funded direct relief for all unemployed workers, replacing state and local poor laws."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression and New Deal",
     "stem": "What economic mechanism did New Dealers expect deficit spending to set off during the 1930s?",
     "correct": "Federal borrowing and spending put money into people's hands, raising demand and employment, which could then increase private investment and tax revenue.",
     "distractors": [
      "Federal borrowing reduced private debt, which lowered interest rates and allowed banks to lend more without government spending.",
      "Federal spending replaced private investment, which allowed the government to cut taxes and balance the budget by 1936.",
      "Federal borrowing forced up interest rates, which attracted foreign capital and stabilized the dollar without affecting employment."
     ],
     "why": "Deficit spending was meant to prime demand directly during a slump, not wait for private lending or budget balance; the wrong chains describe crowding-out or austerity mechanisms.",
     "n": 12,
     "options": [
      "Federal borrowing and spending put money into people's hands, raising demand and employment, which could then increase private investment and tax revenue.",
      "Federal spending replaced private investment, which allowed the government to cut taxes and balance the budget by 1936.",
      "Federal borrowing forced up interest rates, which attracted foreign capital and stabilized the dollar without affecting employment.",
      "Federal borrowing reduced private debt, which lowered interest rates and allowed banks to lend more without government spending."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Roaring economy",
     "stem": "How did mass-produced automobiles stimulate growth in other industries during the 1920s?",
     "correct": "Lower-priced cars increased ownership, which raised demand for steel, rubber, glass, gasoline, and roads, creating jobs and more consumer spending.",
     "distractors": [
      "Lower-priced cars reduced demand for steel because manufacturers switched to aluminum, so growth came mainly from oil exports.",
      "Car ownership cut suburban construction, so growth came from people staying in cities and buying electrical appliances.",
      "Car sales were financed entirely by federal loans, so growth came from government spending rather than private demand."
     ],
     "why": "The automobile's multiplier effect ran through related materials, fuel, roads, and suburbs; the wrong options invent substitution, reduced suburbanization, or federal financing.",
     "n": 13,
     "options": [
      "Lower-priced cars reduced demand for steel because manufacturers switched to aluminum, so growth came mainly from oil exports.",
      "Car sales were financed entirely by federal loans, so growth came from government spending rather than private demand.",
      "Lower-priced cars increased ownership, which raised demand for steel, rubber, glass, gasoline, and roads, creating jobs and more consumer spending.",
      "Car ownership cut suburban construction, so growth came from people staying in cities and buying electrical appliances."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — Ford and mass production",
     "stem": "Table — Ford's Highland Park plant: annual worker turnover, 1913: 370%; 1914 (after the $5 day): 54%. Output per worker, 1913 = 100; 1914 = 130. Which conclusion about the $5 day is best supported?",
     "correct": "The wage cut costly turnover and helped raise output per worker.",
     "distractors": [
      "The wage lowered productivity by making workers harder to supervise.",
      "Turnover fell because Ford replaced immigrant workers with native-born workers.",
      "Ford raised pay only after the assembly line had eliminated all turnover."
     ],
     "why": "Turnover plunged and output per worker rose after the wage increase; the misconception is that the $5 day was pure charity or that it slowed production.",
     "n": 14,
     "options": [
      "The wage lowered productivity by making workers harder to supervise.",
      "Turnover fell because Ford replaced immigrant workers with native-born workers.",
      "The wage cut costly turnover and helped raise output per worker.",
      "Ford raised pay only after the assembly line had eliminated all turnover."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — credit and weak demand",
     "stem": "Table — U.S. manufacturing, 1919 = 100: output per worker, 1929 = 143; average hourly real earnings, 1929 = 121. Which conclusion does the gap between these two figures best support?",
     "correct": "Productivity gains outran pay, so rising output needed credit and business investment to find buyers.",
     "distractors": [
      "Workers' real pay fell during the 1920s.",
      "Manufacturers produced less per worker than in 1919.",
      "The gap proves farmers earned more than factory workers."
     ],
     "why": "Output per worker grew faster than real earnings, which helps explain reliance on installment credit; the wrong options misread the direction of both figures.",
     "n": 15,
     "options": [
      "Manufacturers produced less per worker than in 1919.",
      "Workers' real pay fell during the 1920s.",
      "The gap proves farmers earned more than factory workers.",
      "Productivity gains outran pay, so rising output needed credit and business investment to find buyers."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — buying on margin",
     "stem": "Table — 1927 = 100: stock prices, 1929 = 210; industrial production, 1929 = 112; corporate profits, 1929 = 128. Which conclusion is best supported?",
     "correct": "Stock prices rose much faster than output or profits, a sign of speculative buying.",
     "distractors": [
      "Profits had collapsed while stock prices stayed level.",
      "Industrial production doubled between 1927 and 1929.",
      "Stock prices tracked profits closely, so no bubble existed."
     ],
     "why": "The table shows share prices far outpacing the real economy; the wrong options reverse the trend or treat the rise as justified by earnings.",
     "n": 16,
     "options": [
      "Profits had collapsed while stock prices stayed level.",
      "Stock prices rose much faster than output or profits, a sign of speculative buying.",
      "Stock prices tracked profits closely, so no bubble existed.",
      "Industrial production doubled between 1927 and 1929."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Changing society — 19th Amendment",
     "stem": "Table — U.S. presidential elections, eligible voters who voted: men 1920: 68%, 1928: 64%; women 1920: 36%, 1928: 38%. Which conclusion is best supported?",
     "correct": "Enfranchisement was formal and immediate, but women's turnout lagged well behind men's through the 1920s.",
     "distractors": [
      "Women voted at higher rates than men by 1928.",
      "The 19th Amendment had no measurable effect on the electorate.",
      "Women's turnout fell sharply after 1920."
     ],
     "why": "The gender gap in turnout persisted even as women's participation edged up; the distractors assume the amendment instantly produced equal voting or had no effect.",
     "n": 17,
     "options": [
      "Enfranchisement was formal and immediate, but women's turnout lagged well behind men's through the 1920s.",
      "The 19th Amendment had no measurable effect on the electorate.",
      "Women's turnout fell sharply after 1920.",
      "Women voted at higher rates than men by 1928."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Changing society — Harlem Renaissance",
     "stem": "Table — Harlem residents: Black population 1910: 10,000; 1920: 105,000; 1930: 200,000. White population 1910: 90,000; 1930: 20,000. Which conclusion is best supported?",
     "correct": "A fast, concentrated Black in-migration created the audience and institutions that sustained the Harlem Renaissance.",
     "distractors": [
      "Harlem remained racially mixed, so the Renaissance had no Black audience.",
      "White residents increased alongside Black residents after 1910.",
      "Black migration to Harlem stopped after 1920."
     ],
     "why": "The population shift made Harlem a dense Black cultural center; the wrong options contradict the direction of the table or misstate the demographic change.",
     "n": 18,
     "options": [
      "White residents increased alongside Black residents after 1910.",
      "A fast, concentrated Black in-migration created the audience and institutions that sustained the Harlem Renaissance.",
      "Black migration to Harlem stopped after 1920.",
      "Harlem remained racially mixed, so the Renaissance had no Black audience."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Nativism — Ku Klux Klan",
     "stem": "Table — Estimated Klan membership in selected states, 1924 (thousands): Indiana 250; Texas 150; Georgia 100; Ohio 100; California 40. Which conclusion is best supported?",
     "correct": "Klan strength was national, with major bases in the Midwest and West as well as the South.",
     "distractors": [
      "The Klan was almost entirely confined to the former Confederacy.",
      "The Klan's largest membership was in Northeastern cities.",
      "The Klan peaked in 1920 and then declined steadily."
     ],
     "why": "Indiana and Ohio rival or exceed Georgia, and California has a presence too; the misconception is that the 1920s Klan was only a Southern phenomenon.",
     "n": 19,
     "options": [
      "The Klan's largest membership was in Northeastern cities.",
      "The Klan was almost entirely confined to the former Confederacy.",
      "Klan strength was national, with major bases in the Midwest and West as well as the South.",
      "The Klan peaked in 1920 and then declined steadily."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Nativism — 1924 immigration restriction",
     "stem": "Table — U.S. immigrant admissions: Europe 1921: 600,000; 1929: 150,000. Mexico 1921: 30,000; 1929: 60,000. Canada 1921: 100,000; 1929: 120,000. Which conclusion is best supported?",
     "correct": "Quotas sharply cut European admissions while Western Hemisphere migration continued, making restriction selective by region.",
     "distractors": [
      "The 1924 quotas ended immigration from Mexico and Canada.",
      "Asian immigration rose to replace European immigrants.",
      "Total immigration rose after 1924 because quotas were not enforced."
     ],
     "why": "European numbers collapse while Mexican and Canadian numbers rise or hold; the wrong options ignore the Western Hemisphere exemption or invent an Asian surge.",
     "n": 20,
     "options": [
      "Quotas sharply cut European admissions while Western Hemisphere migration continued, making restriction selective by region.",
      "Total immigration rose after 1924 because quotas were not enforced.",
      "The 1924 quotas ended immigration from Mexico and Canada.",
      "Asian immigration rose to replace European immigrants."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition — repeal coalition",
     "stem": "Table — U.S. brewing: 1919 — about 1,200 breweries and 60,000 workers; 1925 — no legal breweries; 1933 — about 300 reopened after repeal. Which conclusion is best supported?",
     "correct": "Prohibition destroyed a legal industry and its jobs, giving business and labor groups a reason to support repeal.",
     "distractors": [
      "Breweries moved abroad and returned unchanged in 1933.",
      "Illegal brewing preserved most brewing jobs through the 1920s.",
      "Repeal came mainly because Americans drank more than before 1920."
     ],
     "why": "The industry's legal collapse and partial postwar reopening show the economic stake in repeal; the distractors assume illegal brewing replaced all lost jobs or that repeal had no economic motive.",
     "n": 21,
     "options": [
      "Breweries moved abroad and returned unchanged in 1933.",
      "Illegal brewing preserved most brewing jobs through the 1920s.",
      "Prohibition destroyed a legal industry and its jobs, giving business and labor groups a reason to support repeal.",
      "Repeal came mainly because Americans drank more than before 1920."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Prohibition — urban-rural divide",
     "stem": "Table — 1928 presidential vote, Democrat Al Smith's share: cities over 100,000: 58%; small towns and rural counties outside the South: 30%; national: 41%. Which conclusion is best supported?",
     "correct": "Smith's urban strength and rural weakness outside the South show Prohibition and urban-immigrant identity split the electorate.",
     "distractors": [
      "Hoover won the largest cities while Smith swept rural areas.",
      "The election showed voters had lost interest in Prohibition.",
      "Smith's support was evenly distributed across city and countryside."
     ],
     "why": "The city-country gap reflects the wet, immigrant, Catholic urban coalition versus dry rural Protestants; the wrong options reverse the geography or deny the cultural split.",
     "n": 22,
     "options": [
      "The election showed voters had lost interest in Prohibition.",
      "Smith's support was evenly distributed across city and countryside.",
      "Smith's urban strength and rural weakness outside the South show Prohibition and urban-immigrant identity split the electorate.",
      "Hoover won the largest cities while Smith swept rural areas."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression — collapse of demand",
     "stem": "Table — U.S. spending, 1929 = 100: food 1933 = 82; clothing 80; automobiles 38; furniture 45. Which conclusion is best supported?",
     "correct": "The collapse hit durable goods far harder, cutting factory demand and spreading unemployment.",
     "distractors": [
      "Spending on food and clothing fell more than spending on cars.",
      "All categories fell by roughly the same proportion.",
      "Consumers kept buying cars and furniture while cutting food."
     ],
     "why": "Autos and furniture fall much more sharply than food and clothing, showing durable-goods collapse; the wrong options misread the relative declines.",
     "n": 23,
     "options": [
      "All categories fell by roughly the same proportion.",
      "The collapse hit durable goods far harder, cutting factory demand and spreading unemployment.",
      "Consumers kept buying cars and furniture while cutting food.",
      "Spending on food and clothing fell more than spending on cars."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Dust Bowl — migration pattern",
     "stem": "Table — Migrants entering California, 1930–1935 (sample): from Oklahoma 40%; Texas 20%; Arkansas/Missouri 15%; other states 25%; farm background 70%. Which conclusion is best supported?",
     "correct": "The exodus was concentrated among farm families from a few Plains and nearby states, not a nationwide flight.",
     "distractors": [
      "Most migrants came from California's own cities.",
      "Migrants were mainly industrial workers from the Northeast.",
      "The migration was evenly spread across all states."
     ],
     "why": "The sample is overwhelmingly farm-based and regionally concentrated; the wrong options place the migrants in cities, the Northeast, or an even national distribution.",
     "n": 24,
     "options": [
      "Most migrants came from California's own cities.",
      "The exodus was concentrated among farm families from a few Plains and nearby states, not a nationwide flight.",
      "Migrants were mainly industrial workers from the Northeast.",
      "The migration was evenly spread across all states."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "New Deal — Social Security limits",
     "stem": "Table — 1935 Social Security old-age insurance: covered most factory and office wage earners; excluded farm laborers, domestic servants, and the self-employed. Which conclusion is best supported?",
     "correct": "The program created federal old-age pensions but left out many women and Black workers concentrated in farm and domestic labor.",
     "distractors": [
      "The law covered all U.S. workers from its start.",
      "It set up private accounts run by employers.",
      "It excluded factory workers but covered farm laborers."
     ],
     "why": "The exclusions fell hardest on occupations dominated by women and Black workers; the distractors claim universal coverage, private accounts, or reversed exclusions.",
     "n": 25,
     "options": [
      "It set up private accounts run by employers.",
      "The law covered all U.S. workers from its start.",
      "It excluded factory workers but covered farm laborers.",
      "The program created federal old-age pensions but left out many women and Black workers concentrated in farm and domestic labor."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "New Deal — labor and unions",
     "stem": "Table — U.S. union membership: 1929: 3.5 million; 1933: 2.9 million; 1937: 7.2 million. Which conclusion is best supported?",
     "correct": "Depression initially weakened unions, but New Deal labor protections then produced a surge in membership.",
     "distractors": [
      "Union membership rose steadily through the Depression's first years.",
      "The Wagner Act reduced union membership after 1935.",
      "Union growth after 1933 occurred without any change in federal labor law."
     ],
     "why": "Membership dips from 1929 to 1933 and then more than doubles by 1937, matching the Wagner Act's effect; the wrong options misread the early decline or deny the legal cause.",
     "n": 26,
     "options": [
      "Union membership rose steadily through the Depression's first years.",
      "Depression initially weakened unions, but New Deal labor protections then produced a surge in membership.",
      "The Wagner Act reduced union membership after 1935.",
      "Union growth after 1933 occurred without any change in federal labor law."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — welfare capitalism",
     "stem": "A 1924 manufacturer raises wages, funds a company baseball team, and offers stock-purchase plans while warning workers against unions. After 1929 the same firm cuts the benefits first. Which conclusion about 1920s welfare capitalism does this sequence best support?",
     "correct": "It bought worker loyalty without unions, but its benefits depended on profits and collapsed in the Depression.",
     "distractors": [
      "It was a federal program that guaranteed workers' pensions and union rights.",
      "It was a form of buying on margin that let workers borrow to buy company stock.",
      "It was a Prohibition-era arrangement that traded liquor for factory housing."
     ],
     "why": "Welfare capitalism was employer paternalism meant to undercut unions; the 1929 cut shows benefits were discretionary. The federal-program option mistakes voluntary corporate policy for New Deal-style legislation.",
     "n": 27,
     "options": [
      "It was a form of buying on margin that let workers borrow to buy company stock.",
      "It bought worker loyalty without unions, but its benefits depended on profits and collapsed in the Depression.",
      "It was a federal program that guaranteed workers' pensions and union rights.",
      "It was a Prohibition-era arrangement that traded liquor for factory housing."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — scientific management",
     "stem": "A 1920s factory manager uses a stopwatch to break each job into motions, retrains workers to repeat one motion, and replaces skilled mechanics with cheaper helpers. Which result would a critic of scientific management predict?",
     "correct": "Output rises, but workers lose autonomy and bargaining power as jobs are deskilled.",
     "distractors": [
      "Output falls, because workers refuse to repeat a single motion without unions.",
      "Government ownership increases, because efficiency experts were federal officials.",
      "Consumer demand collapses, because scientific management banned advertising."
     ],
     "why": "Scientific management separated planning from execution and deskilled labor; critics feared efficiency gains came at workers' expense. The government-ownership option confuses a private management theory with socialism.",
     "n": 28,
     "options": [
      "Consumer demand collapses, because scientific management banned advertising.",
      "Government ownership increases, because efficiency experts were federal officials.",
      "Output falls, because workers refuse to repeat a single motion without unions.",
      "Output rises, but workers lose autonomy and bargaining power as jobs are deskilled."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — uneven prosperity",
     "stem": "In 1927 a coal town lays off miners while a nearby auto-parts plant adds a second shift. A banker calls the mine a 'sick industry' but continues lending to the plant. Which feature of the 1920s economy does this contrast best illustrate?",
     "correct": "Prosperity was uneven, concentrated in newer industries while older sectors and their workers lagged.",
     "distractors": [
      "Federal laissez-faire policy required banks to lend only to growing industries.",
      "Mass production had eliminated all skilled labor in older industries.",
      "Prohibition had made coal mining illegal in most states."
     ],
     "why": "The 1920s boom was patchy: autos, electricity, and chemicals grew while coal, textiles, and agriculture struggled. The laissez-faire option mistakes a general policy climate for a legal lending rule.",
     "n": 29,
     "options": [
      "Prohibition had made coal mining illegal in most states.",
      "Mass production had eliminated all skilled labor in older industries.",
      "Prosperity was uneven, concentrated in newer industries while older sectors and their workers lagged.",
      "Federal laissez-faire policy required banks to lend only to growing industries."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Changing society — 19th Amendment limits",
     "stem": "A 1920 Alabama registrar tells a Black woman that the Nineteenth Amendment does not cancel the state's literacy test. Which conclusion about the amendment does this episode best support?",
     "correct": "It barred sex discrimination at the polls but left racial disenfranchisement intact in the South.",
     "distractors": [
      "It repealed the Fifteenth Amendment's protections for Black male voters.",
      "It applied only to federal elections and not to state contests.",
      "It was invalid in Southern states until the Twenty-First Amendment."
     ],
     "why": "The Nineteenth Amendment removed sex as a voting barrier, but states still used literacy tests and other devices against Black women and men. The Fifteenth Amendment option reverses the constitutional relationship.",
     "n": 30,
     "options": [
      "It applied only to federal elections and not to state contests.",
      "It barred sex discrimination at the polls but left racial disenfranchisement intact in the South.",
      "It repealed the Fifteenth Amendment's protections for Black male voters.",
      "It was invalid in Southern states until the Twenty-First Amendment."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Changing society — Great Migration",
     "stem": "A Black migrant writes home from Chicago in 1921: 'I earn more than in Mississippi, but I pay two dollars more rent and am told to stay out of certain streets.' Which conclusion about the Great Migration does this letter best support?",
     "correct": "Migrants gained wages and independence but met northern racism and higher living costs.",
     "distractors": [
      "Migrants found northern cities free of racial segregation and violence.",
      "Migrants were barred from industrial work and returned South in large numbers.",
      "Migrants lost the vote because the Nineteenth Amendment did not apply to them."
     ],
     "why": "The letter balances a real economic pull against northern housing discrimination and racism. The segregation-free option mistakes the absence of Jim Crow laws for the absence of racism.",
     "n": 31,
     "options": [
      "Migrants found northern cities free of racial segregation and violence.",
      "Migrants lost the vote because the Nineteenth Amendment did not apply to them.",
      "Migrants were barred from industrial work and returned South in large numbers.",
      "Migrants gained wages and independence but met northern racism and higher living costs."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism — Americanization",
     "stem": "A 1923 steel company requires immigrant workers to attend English classes and pledge allegiance at company assemblies; a supervisor calls it 'Americanization.' Which conclusion about this program does the term best support?",
     "correct": "It sought assimilation into Anglo-Protestant norms and treated immigrant cultures as a threat.",
     "distractors": [
      "It was a federal immigration quota that limited Southern and Eastern Europeans.",
      "It was a welfare-capitalist plan that gave workers stock and pensions.",
      "It was a Prohibition enforcement measure aimed at immigrant saloons."
     ],
     "why": "Americanization programs were part of 1920s nativism: they tried to remake immigrants rather than merely exclude them. The quota option confuses a coercive assimilation program with the National Origins Act.",
     "n": 32,
     "options": [
      "It was a federal immigration quota that limited Southern and Eastern Europeans.",
      "It sought assimilation into Anglo-Protestant norms and treated immigrant cultures as a threat.",
      "It was a Prohibition enforcement measure aimed at immigrant saloons.",
      "It was a welfare-capitalist plan that gave workers stock and pensions."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Prohibition — rum-running",
     "stem": "A fishing boat off Long Island meets a Canadian freighter at night and unloads crates of liquor—rum-running that supplies New York gangs. Which conclusion about Prohibition does this scene best support?",
     "correct": "Smuggling across borders and coastlines produced profits that strengthened organized crime and undermined enforcement.",
     "distractors": [
      "The Volstead Act allowed foreign liquor if it was shipped at night.",
      "Federal agents had enough boats to seal the entire coastline.",
      "The cargo was legal because the Twenty-First Amendment had already passed."
     ],
     "why": "Rum-running showed how Prohibition's border and coastal enforcement gaps created a lucrative black market. The Volstead option invents a legal exception; repeal came only in 1933.",
     "n": 33,
     "options": [
      "The Volstead Act allowed foreign liquor if it was shipped at night.",
      "The cargo was legal because the Twenty-First Amendment had already passed.",
      "Federal agents had enough boats to seal the entire coastline.",
      "Smuggling across borders and coastlines produced profits that strengthened organized crime and undermined enforcement."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Prohibition — jury nullification",
     "stem": "In 1925 a federal prosecutor complains that juries in a wet city refuse to convict small bootleggers even when agents testify to the evidence. Which term best names this practice, and what does it reveal about Prohibition?",
     "correct": "Jury nullification; local citizens were refusing to enforce a law they did not accept.",
     "distractors": [
      "Welfare capitalism; employers were shielding workers from federal agents.",
      "Buying on margin; bootleggers were borrowing liquor on credit.",
      "Laissez-faire; the federal government had withdrawn from enforcement."
     ],
     "why": "Jury nullification occurs when jurors acquit despite evidence because they reject the law; it shows Prohibition lacked local legitimacy in wet cities. The laissez-faire option confuses popular resistance with official withdrawal.",
     "n": 34,
     "options": [
      "Buying on margin; bootleggers were borrowing liquor on credit.",
      "Jury nullification; local citizens were refusing to enforce a law they did not accept.",
      "Welfare capitalism; employers were shielding workers from federal agents.",
      "Laissez-faire; the federal government had withdrawn from enforcement."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Depression — Hooverville",
     "stem": "A shantytown of packing crates and tar paper on the edge of Denver is named 'Hooverville' by its unemployed residents. Which interpretation of the name is best supported?",
     "correct": "It blamed Hoover for unemployment and rejected his claim that voluntary aid was enough.",
     "distractors": [
      "It honored Hoover's Reconstruction Finance Corporation for lending to the poor.",
      "It was a New Deal public-works camp built by the federal government.",
      "It was a Dust Bowl migrant camp named for a California governor."
     ],
     "why": "The name was ironic political criticism, not praise; Hoovervilles symbolized failure of private charity and Hoover's reluctance on direct relief. The RFC option mistakes loans to institutions for aid to unemployed families.",
     "n": 35,
     "options": [
      "It was a Dust Bowl migrant camp named for a California governor.",
      "It blamed Hoover for unemployment and rejected his claim that voluntary aid was enough.",
      "It was a New Deal public-works camp built by the federal government.",
      "It honored Hoover's Reconstruction Finance Corporation for lending to the poor."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Depression — breadline",
     "stem": "A 1931 photograph shows unemployed men waiting outside a church for free bread. A local charity says it cannot keep up with demand. Which conclusion about the early Depression does this scene best support?",
     "correct": "Voluntary relief was overwhelmed, undermining faith that private charity could handle mass unemployment.",
     "distractors": [
      "Federal unemployment insurance had already replaced church charities.",
      "The men were refusing work because New Deal jobs paid more.",
      "The church was distributing Reconstruction Finance Corporation cash grants."
     ],
     "why": "Breadlines showed the scale of need outrunning private and local charity, a key reason later New Dealers favored federal relief. The unemployment-insurance option misplaces a 1935 program before 1931.",
     "n": 36,
     "options": [
      "Federal unemployment insurance had already replaced church charities.",
      "The men were refusing work because New Deal jobs paid more.",
      "Voluntary relief was overwhelmed, undermining faith that private charity could handle mass unemployment.",
      "The church was distributing Reconstruction Finance Corporation cash grants."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression — fireside chat",
     "stem": "In March 1933 the president tells radio listeners that when banks reopen tomorrow it is safer to keep money in them than under a mattress. Which term best names these broadcasts, and why were they effective?",
     "correct": "Fireside chats; they used familiar radio to explain policy and calm public fear.",
     "distractors": [
      "Hoovervilles; they were radio speeches that blamed the unemployed for their own poverty.",
      "Public works; they were federal construction projects announced by radio.",
      "Welfare capitalism; they were corporate ads encouraging workers to save at company banks."
     ],
     "why": "FDR's fireside chats spoke directly to ordinary listeners, building confidence during the banking crisis. The Hooverville option confuses a shantytown with a radio address.",
     "n": 37,
     "options": [
      "Fireside chats; they used familiar radio to explain policy and calm public fear.",
      "Hoovervilles; they were radio speeches that blamed the unemployed for their own poverty.",
      "Welfare capitalism; they were corporate ads encouraging workers to save at company banks.",
      "Public works; they were federal construction projects announced by radio."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression — public works",
     "stem": "A 1934 federal agency pays unemployed men to build a school stadium, pave streets, and repair a dam. Critics call the projects 'make-work,' while defenders say they put wages in workers' pockets. Which term best names the projects, and what was the defenders' argument?",
     "correct": "Public works; hiring the unemployed created income and demand as well as useful structures.",
     "distractors": [
      "Direct relief; the projects gave cash payments without requiring work.",
      "Buying on margin; the projects were financed by stock-market borrowing.",
      "Welfare capitalism; the projects were voluntary company benefits for workers."
     ],
     "why": "Public works put people on payrolls, so defenders expected spending to ripple through local economies. The direct-relief option confuses work programs with cash assistance.",
     "n": 38,
     "options": [
      "Public works; hiring the unemployed created income and demand as well as useful structures.",
      "Direct relief; the projects gave cash payments without requiring work.",
      "Buying on margin; the projects were financed by stock-market borrowing.",
      "Welfare capitalism; the projects were voluntary company benefits for workers."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression — direct relief",
     "stem": "In 1932 a Chicago relief office reports that private charities are exhausted; a proposal asks the federal government to send cash to unemployed families. Which term best names the proposed aid, and what was Hoover's objection?",
     "correct": "Direct relief; Hoover feared federal cash payments would weaken self-reliance and preferred loans to institutions.",
     "distractors": [
      "Public works; Hoover wanted the cash spent only on federal construction projects.",
      "Buying on margin; Hoover thought families should borrow against their homes.",
      "Welfare capitalism; Hoover wanted employers to provide the cash voluntarily."
     ],
     "why": "Direct relief means cash or goods to needy people without work requirements; Hoover resisted federal cash aid on self-help grounds. The public-works option confuses direct payments with work-relief construction.",
     "n": 39,
     "options": [
      "Welfare capitalism; Hoover wanted employers to provide the cash voluntarily.",
      "Public works; Hoover wanted the cash spent only on federal construction projects.",
      "Direct relief; Hoover feared federal cash payments would weaken self-reliance and preferred loans to institutions.",
      "Buying on margin; Hoover thought families should borrow against their homes."
     ],
     "answer": "C"
    }
   ]
  },
  {
   "set": 6,
   "generated": "2026-12-25",
   "questions": [
    {
     "course": "US History",
     "unit": "Roaring economy & consumer culture",
     "stem": "U.S. national advertising spending ($ millions): newspapers—1920: 600; 1929: 900. Magazines—1920: 400; 1929: 700. Radio—1920: 0; 1929: 400. Which conclusion is best supported?",
     "correct": "Radio became a major advertising medium by 1929, but newspapers still carried more national advertising.",
     "distractors": [
      "Radio outspent newspapers in national advertising by 1929.",
      "Total national advertising spending fell during the 1920s.",
      "Magazines were the only advertising medium that grew during the 1920s."
     ],
     "why": "Radio rose from zero to $400 million, but newspapers still led at $900 million; the first distractor mistakes rapid growth for dominance.",
     "n": 1,
     "options": [
      "Radio outspent newspapers in national advertising by 1929.",
      "Total national advertising spending fell during the 1920s.",
      "Magazines were the only advertising medium that grew during the 1920s.",
      "Radio became a major advertising medium by 1929, but newspapers still carried more national advertising."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Roaring economy & consumer culture",
     "stem": "U.S. homes with electricity, 1930: nonfarm homes—85%; farm homes—10%. Radios in 1930: nonfarm homes—60%; farm homes—20%. Which conclusion about 1920s consumer culture is best supported?",
     "correct": "Consumer goods spread unevenly, with farm households far less likely to have electricity and radio.",
     "distractors": [
      "Farm and nonfarm homes adopted electricity at the same rate.",
      "Radio ownership was higher on farms than in cities in 1930.",
      "Most farm homes had both electricity and radio by 1930."
     ],
     "why": "Both columns show a large rural lag; the distractors reverse the comparison or treat the minority farm figures as a majority.",
     "n": 2,
     "options": [
      "Most farm homes had both electricity and radio by 1930.",
      "Consumer goods spread unevenly, with farm households far less likely to have electricity and radio.",
      "Radio ownership was higher on farms than in cities in 1930.",
      "Farm and nonfarm homes adopted electricity at the same rate."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "Women in state legislatures and in the U.S. House: state legislatures—1920: 36; 1925: 108; 1929: 149. U.S. House—1921: 1; 1929: 9. Which conclusion is best supported?",
     "correct": "Women's officeholding grew after suffrage but remained far below a proportional share.",
     "distractors": [
      "Women dominated state legislatures by 1929.",
      "The Nineteenth Amendment had no measurable effect on officeholding.",
      "Women won federal offices but no state offices during the 1920s."
     ],
     "why": "Both figures rise yet stay small; the distractors either overstate the trend or deny it despite the increases.",
     "n": 3,
     "options": [
      "Women dominated state legislatures by 1929.",
      "Women's officeholding grew after suffrage but remained far below a proportional share.",
      "Women won federal offices but no state offices during the 1920s.",
      "The Nineteenth Amendment had no measurable effect on officeholding."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "Black population (thousands): Detroit—1910: 6; 1920: 41; 1930: 120. Cleveland—1910: 8; 1920: 35; 1930: 71. Pittsburgh—1910: 26; 1920: 38; 1930: 55. Which conclusion is best supported?",
     "correct": "Several northern industrial cities absorbed Great Migration migrants, though growth varied.",
     "distractors": [
      "The Great Migration bypassed the Midwest after 1920.",
      "Pittsburgh grew fastest among the three cities.",
      "The Great Migration ended in 1920."
     ],
     "why": "All three cities gained Black residents across both decades, but at different rates; the distractors misread a column or assume migration stopped.",
     "n": 4,
     "options": [
      "Several northern industrial cities absorbed Great Migration migrants, though growth varied.",
      "The Great Migration bypassed the Midwest after 1920.",
      "Pittsburgh grew fastest among the three cities.",
      "The Great Migration ended in 1920."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict",
     "stem": "U.S. foreign-born population: 1910—13.2 million (14.7% of total); 1920—13.9 million (13.2%); 1930—14.2 million (11.6%). Which conclusion is best supported?",
     "correct": "Restriction slowed new immigration, but the foreign-born population stayed large as its share fell.",
     "distractors": [
      "The foreign-born population fell sharply after 1924.",
      "Immigration restriction reduced the total U.S. population.",
      "Most foreign-born residents left the United States during the 1920s."
     ],
     "why": "The absolute foreign-born number rises slightly while the percentage falls because the total population grew; the distractors confuse a falling share with a falling number.",
     "n": 5,
     "options": [
      "Most foreign-born residents left the United States during the 1920s.",
      "The foreign-born population fell sharply after 1924.",
      "Restriction slowed new immigration, but the foreign-born population stayed large as its share fell.",
      "Immigration restriction reduced the total U.S. population."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "New York City speakeasies (estimated) and federal Prohibition agents in the New York district: 1920—1,000 speakeasies, 20 agents; 1926—20,000, 40; 1929—32,000, 60. Which conclusion is best supported?",
     "correct": "Illegal drinking outlets multiplied far faster than federal enforcement capacity.",
     "distractors": [
      "Prohibition agents shut down most speakeasies by 1929.",
      "Federal agents outnumbered speakeasies in New York by 1926.",
      "New York City had become dry by 1926."
     ],
     "why": "Speakeasies rose from 1,000 to 32,000 while agents rose only from 20 to 60; the distractors reverse the trend or misread the gap.",
     "n": 6,
     "options": [
      "Prohibition agents shut down most speakeasies by 1929.",
      "Illegal drinking outlets multiplied far faster than federal enforcement capacity.",
      "Federal agents outnumbered speakeasies in New York by 1926.",
      "New York City had become dry by 1926."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Depression & Dust Bowl",
     "stem": "U.S. farm income (billions) and farm population (millions): 1929—$13, 30.5; 1932—$5, 31.5; 1935—$7, 32.0. Which conclusion is best supported?",
     "correct": "Farm income collapsed while farm population rose, showing hard times did not simply drive everyone off the land.",
     "distractors": [
      "Farm income had fully recovered by 1935.",
      "Farm population fell as farm income fell.",
      "The Dust Bowl emptied the farm population by 1932."
     ],
     "why": "Income drops sharply while farm population increases; the distractors assume income and population moved together or overstate recovery.",
     "n": 7,
     "options": [
      "Farm population fell as farm income fell.",
      "The Dust Bowl emptied the farm population by 1932.",
      "Farm income collapsed while farm population rose, showing hard times did not simply drive everyone off the land.",
      "Farm income had fully recovered by 1935."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "WPA employment (thousands): 1935—3,500; 1936—3,000; 1937—2,000; 1938—3,300. Federal work-relief spending ($ billions): 1935—3.0; 1937—1.5; 1938—3.0. Which conclusion is best supported?",
     "correct": "Federal work relief was cut when recovery seemed to improve in 1937, then restored in 1938.",
     "distractors": [
      "The WPA was abolished in 1937.",
      "Work relief grew steadily from 1935 to 1938.",
      "New Deal work-relief spending never changed after 1935."
     ],
     "why": "Both WPA employment and spending fall by 1937 and rebound in 1938; the distractors misread the 1938 rebound or claim a permanent end.",
     "n": 8,
     "options": [
      "Work relief grew steadily from 1935 to 1938.",
      "The WPA was abolished in 1937.",
      "New Deal work-relief spending never changed after 1935.",
      "Federal work relief was cut when recovery seemed to improve in 1937, then restored in 1938."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Roaring economy & consumer culture",
     "stem": "U.S. income distribution, 1929: the top 5% of families received about 25% of income; the bottom 60% received about 20%. Which conclusion about the 1920s economy is best supported?",
     "correct": "Most families had little purchasing power, so prosperity depended heavily on credit and high-income spending.",
     "distractors": [
      "Income was distributed evenly enough to sustain mass demand without credit.",
      "The bottom 60% of families earned most of the nation's income.",
      "High-income families made up most of the U.S. population."
     ],
     "why": "The shares show concentrated income and weak mass purchasing power; the distractors reverse the shares or confuse a small wealthy group with the majority.",
     "n": 9,
     "options": [
      "Income was distributed evenly enough to sustain mass demand without credit.",
      "The bottom 60% of families earned most of the nation's income.",
      "High-income families made up most of the U.S. population.",
      "Most families had little purchasing power, so prosperity depended heavily on credit and high-income spending."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression & Dust Bowl",
     "stem": "U.S. acres treated with soil-conserving practices (millions) and federal conservation payments ($ millions): 1935—10, $100; 1937—40, $200; 1939—60, $250. Which conclusion is best supported?",
     "correct": "Federal conservation aid expanded soil-conserving practices during the later Dust Bowl years.",
     "distractors": [
      "Farmers adopted conservation without any federal role.",
      "Conservation practices declined after 1935.",
      "Federal payments ended the Dust Bowl by 1937."
     ],
     "why": "Treated acres and federal payments rise together; the distractors deny the federal link, reverse the trend, or claim an unsupported end to the Dust Bowl.",
     "n": 10,
     "options": [
      "Federal conservation aid expanded soil-conserving practices during the later Dust Bowl years.",
      "Conservation practices declined after 1935.",
      "Federal payments ended the Dust Bowl by 1937.",
      "Farmers adopted conservation without any federal role."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "Black-authored books published in the U.S. and Broadway productions with Black casts: books—1920: 4; 1924: 12; 1928: 22. Broadway—1920: 1; 1925: 4; 1929: 6. Which conclusion is best supported?",
     "correct": "Black writers and performers gained more mainstream visibility in the 1920s, though still far from dominant.",
     "distractors": [
      "Black authors dominated U.S. publishing by 1928.",
      "The Harlem Renaissance ended before 1924.",
      "Broadway was fully integrated by 1929."
     ],
     "why": "Both figures increase but remain small; the distractors overstate the numbers or misdate the movement.",
     "n": 11,
     "options": [
      "Black authors dominated U.S. publishing by 1928.",
      "Broadway was fully integrated by 1929.",
      "The Harlem Renaissance ended before 1924.",
      "Black writers and performers gained more mainstream visibility in the 1920s, though still far from dominant."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict",
     "stem": "Palmer Raids, January 1920: about 6,000 arrests; about 556 deportations. Which conclusion about the raids is best supported?",
     "correct": "The raids swept up far more people than officials could prove should be deported.",
     "distractors": [
      "Every person arrested in the raids was deported.",
      "The raids targeted only U.S. citizens.",
      "Federal courts convicted most arrestees of crimes."
     ],
     "why": "The huge gap between arrests and deportations shows broad suspicion without proportional proof; the distractors treat arrest as proof or misstate the targets.",
     "n": 12,
     "options": [
      "The raids swept up far more people than officials could prove should be deported.",
      "The raids targeted only U.S. citizens.",
      "Every person arrested in the raids was deported.",
      "Federal courts convicted most arrestees of crimes."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "Chicago homicide rate per 100,000 residents: 1920—10; 1925—16; 1929—26; 1933—12. Which conclusion is best supported?",
     "correct": "The pattern is consistent with Prohibition increasing violence, but it does not prove that Prohibition caused it.",
     "distractors": [
      "Repeal caused homicide rates to rise after 1929.",
      "Prohibition had no possible connection to Chicago violence.",
      "Chicago's homicide rate was the nation's highest in 1929."
     ],
     "why": "The rate rises during Prohibition and falls after repeal, which fits a link but is only correlation; the distractors reverse the trend or make unsupported claims.",
     "n": 13,
     "options": [
      "The pattern is consistent with Prohibition increasing violence, but it does not prove that Prohibition caused it.",
      "Chicago's homicide rate was the nation's highest in 1929.",
      "Prohibition had no possible connection to Chicago violence.",
      "Repeal caused homicide rates to rise after 1929."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Consumer culture",
     "stem": "In 1927 a Chicago family that already owns a car buys a new sedan and a radio chiefly so neighbors will see that it has prospered. Which concept does this purchase best illustrate?",
     "correct": "Conspicuous consumption—spending to display social status",
     "distractors": [
      "Deficit spending—government borrowing to stimulate demand",
      "Welfare capitalism—employer benefits meant to weaken unions",
      "Installment credit—buying goods now and paying later"
     ],
     "why": "The motive is visible status, not need or financing; deficit spending and welfare capitalism involve government or employers, while installment credit names a payment method the stem does not mention.",
     "n": 14,
     "options": [
      "Deficit spending—government borrowing to stimulate demand",
      "Conspicuous consumption—spending to display social status",
      "Welfare capitalism—employer benefits meant to weaken unions",
      "Installment credit—buying goods now and paying later"
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Consumer culture",
     "stem": "A 1928 automaker restyles its cars every autumn and advertises that last year's model now looks out of date, hoping owners will trade up. Which business practice is this?",
     "correct": "Planned obsolescence—making goods seem outdated before they wear out",
     "distractors": [
      "Scientific management—timing workers' motions to raise efficiency",
      "Welfare capitalism—offering benefits to discourage union membership",
      "Open-shop hiring—employing workers without requiring union membership"
     ],
     "why": "The firm manufactures dissatisfaction with a still-working product; scientific management concerns labor efficiency and welfare capitalism concerns employee benefits, not styling cycles.",
     "n": 15,
     "options": [
      "Planned obsolescence—making goods seem outdated before they wear out",
      "Welfare capitalism—offering benefits to discourage union membership",
      "Scientific management—timing workers' motions to raise efficiency",
      "Open-shop hiring—employing workers without requiring union membership"
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Laissez-faire",
     "stem": "In 1923 the Supreme Court struck down a federal minimum-wage law for women, reasoning that it interfered with workers' freedom to make their own contracts. Business groups praised the ruling. Which doctrine does the decision best reflect?",
     "correct": "Laissez-faire—government should leave markets and private contracts alone",
     "distractors": [
      "Welfare capitalism—firms voluntarily provide benefits to build loyalty",
      "Keynesianism—deficit spending should offset economic downturns",
      "Progressivism—government should regulate conditions of labor"
     ],
     "why": "The Court treated wage regulation as an improper interference with private contracts, the core of laissez-faire; welfare capitalism is voluntary employer policy, while Keynesianism calls for fiscal stimulus.",
     "n": 16,
     "options": [
      "Welfare capitalism—firms voluntarily provide benefits to build loyalty",
      "Laissez-faire—government should leave markets and private contracts alone",
      "Keynesianism—deficit spending should offset economic downturns",
      "Progressivism—government should regulate conditions of labor"
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Labor conflict",
     "stem": "A 1920 employers' association advertises a factory as an 'open shop' and asks each worker to sign a card promising not to join a union. Which goal is the association pursuing?",
     "correct": "Keeping unions out by hiring without union membership or bargaining",
     "distractors": [
      "Hiring only union members who have completed apprenticeships",
      "Sharing profits with workers in exchange for a no-strike pledge",
      "Turning wage disputes over to federal arbitrators"
     ],
     "why": "An open shop meant a union-free workplace, not a closed union shop; the anti-union card shows the aim was excluding organized labor, not profit sharing or arbitration.",
     "n": 17,
     "options": [
      "Sharing profits with workers in exchange for a no-strike pledge",
      "Turning wage disputes over to federal arbitrators",
      "Hiring only union members who have completed apprenticeships",
      "Keeping unions out by hiring without union membership or bargaining"
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism",
     "stem": "During the 1924 immigration debate, a lobbyist warns that immigrants from southern and eastern Europe are biologically inferior and will weaken the nation's 'racial stock.' Which idea is the lobbyist invoking?",
     "correct": "Eugenics—ranking groups as biologically superior or inferior",
     "distractors": [
      "Cultural pluralism—preserving distinct traditions within one nation",
      "Laissez-faire—keeping government out of economic life",
      "Isolationism—avoiding political commitments abroad"
     ],
     "why": "The claim rests on inherited biological rank, the core of eugenics; cultural pluralism would value immigrant traditions, while isolationism concerns foreign policy.",
     "n": 18,
     "options": [
      "Cultural pluralism—preserving distinct traditions within one nation",
      "Isolationism—avoiding political commitments abroad",
      "Eugenics—ranking groups as biologically superior or inferior",
      "Laissez-faire—keeping government out of economic life"
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "A 1926 college suspends a woman for smoking in public but merely warns a male student caught doing the same. Which term best captures the rule the college applied?",
     "correct": "A double standard—holding women and men to different moral expectations",
     "distractors": [
      "A quota system—limiting a group's numbers by nationality",
      "An open shop—hiring workers without requiring union membership",
      "A loyalty oath—requiring a pledge of political allegiance"
     ],
     "why": "Identical conduct brought unequal punishment because of sex, which is a double standard; quotas, open shops, and loyalty oaths concern immigration, labor, and political loyalty.",
     "n": 19,
     "options": [
      "A loyalty oath—requiring a pledge of political allegiance",
      "A double standard—holding women and men to different moral expectations",
      "A quota system—limiting a group's numbers by nationality",
      "An open shop—hiring workers without requiring union membership"
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Labor conflict",
     "stem": "In 1922 a federal judge orders striking railroad workers to stop picketing and fines their leaders for disobeying the order. Which legal tool did the judge use?",
     "correct": "An injunction—a court order requiring or forbidding an action",
     "distractors": [
      "A yellow-dog contract—a worker's promise not to join a union",
      "A moratorium—a temporary legal delay of debt payments",
      "A referendum—a direct vote by citizens on a law"
     ],
     "why": "The judge commanded an action and punished defiance, which is an injunction; a yellow-dog contract is a private pledge, a moratorium delays debts, and a referendum is an election device.",
     "n": 20,
     "options": [
      "An injunction—a court order requiring or forbidding an action",
      "A moratorium—a temporary legal delay of debt payments",
      "A yellow-dog contract—a worker's promise not to join a union",
      "A referendum—a direct vote by citizens on a law"
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "A 1920 reform leaflet argues that alcohol wastes a worker's wages, invites domestic violence, and should be abolished to protect the family. This argument belongs to which long-running movement?",
     "correct": "The temperance movement—campaigning to restrict or ban alcohol",
     "distractors": [
      "The nativist movement—campaigning to restrict immigration",
      "The settlement house movement—providing social services to immigrants",
      "The welfare capitalism movement—employers offering benefits to workers"
     ],
     "why": "The leaflet's target is liquor and its harm to home life, the hallmark of temperance; nativism targets immigrants, settlement houses serve neighborhoods, and welfare capitalism is a business strategy.",
     "n": 21,
     "options": [
      "The nativist movement—campaigning to restrict immigration",
      "The settlement house movement—providing social services to immigrants",
      "The temperance movement—campaigning to restrict or ban alcohol",
      "The welfare capitalism movement—employers offering benefits to workers"
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression farmers",
     "stem": "In 1933, with farm foreclosures rising, a state legislature passes a law postponing mortgage payments for distressed farmers. Which term names this temporary legal protection?",
     "correct": "A mortgage moratorium—a delay in debt payments",
     "distractors": [
      "A tariff—a tax on imported goods",
      "A quota—a limit on immigration",
      "A subsidy—a government payment to support an industry"
     ],
     "why": "Postponing payments is a moratorium, not an import tax, immigration limit, or production payment; students often confuse debt relief with farm subsidies.",
     "n": 22,
     "options": [
      "A subsidy—a government payment to support an industry",
      "A mortgage moratorium—a delay in debt payments",
      "A tariff—a tax on imported goods",
      "A quota—a limit on immigration"
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Dust Bowl migration",
     "stem": "Californians in the 1930s called nearly all Plains migrants 'Okies,' including families from Texas and Missouri. What does this label reveal about how the migrants were viewed?",
     "correct": "They were lumped together as a single, unwanted outsider group",
     "distractors": [
      "They were welcomed as skilled farmers needed by California growers",
      "They were recognized as federal relief officials sent to help",
      "They were mistaken for Mexican farmworkers who had returned home"
     ],
     "why": "The label ignored varied origins and turned all Plains migrants into one stigmatized category; it did not signal welcome, official status, or confusion with Mexican workers.",
     "n": 23,
     "options": [
      "They were lumped together as a single, unwanted outsider group",
      "They were recognized as federal relief officials sent to help",
      "They were welcomed as skilled farmers needed by California growers",
      "They were mistaken for Mexican farmworkers who had returned home"
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "New Deal",
     "stem": "A 1934 federal law creates a commission to police stock sales and require honest financial reports from public companies. Which New Deal goal does this law chiefly serve?",
     "correct": "Reform—changing rules to prevent another market crash",
     "distractors": [
      "Relief—providing immediate aid to the unemployed",
      "Recovery—creating short-term jobs and restarting factories",
      "Isolationism—withdrawing from international affairs"
     ],
     "why": "Disclosure rules reshape the financial system to prevent future abuses, which is reform; relief and recovery address immediate suffering and restart production, not market rules.",
     "n": 24,
     "options": [
      "Relief—providing immediate aid to the unemployed",
      "Isolationism—withdrawing from international affairs",
      "Recovery—creating short-term jobs and restarting factories",
      "Reform—changing rules to prevent another market crash"
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Stock market",
     "stem": "In 1928 a clerk who knows nothing about a company's earnings buys its shares with her savings because the price jumped sharply last month and she hopes to sell before it falls. Which term best describes her transaction?",
     "correct": "Speculation—betting on a price rise rather than on earnings",
     "distractors": [
      "Buying on margin—borrowing most of the purchase price from a broker",
      "A bank run—many depositors withdrawing funds at once",
      "Welfare capitalism—an employer sharing stock with loyal workers"
     ],
     "why": "She is betting on resale price with no earnings basis and no borrowed money, so this is speculation, not margin buying; a bank run concerns deposits and welfare capitalism is an employer policy.",
     "n": 25,
     "options": [
      "Buying on margin—borrowing most of the purchase price from a broker",
      "Welfare capitalism—an employer sharing stock with loyal workers",
      "Speculation—betting on a price rise rather than on earnings",
      "A bank run—many depositors withdrawing funds at once"
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Dust Bowl",
     "stem": "A 1935 Kansas newspaper reports a wall of dust thousands of feet high turning noon into night and leaving soil piled against fences. Which term names this event, and what does it show?",
     "correct": "A black blizzard, showing how drought and plowing exposed soil to wind erosion",
     "distractors": [
      "A bank run, showing how depositors' panic could destroy a bank",
      "A Hooverville, showing how unemployed families built makeshift shelter",
      "A moratorium, showing how states delayed farm mortgage payments"
     ],
     "why": "The dust wall is a black blizzard, caused by wind lifting soil from drought-stricken, overplowed land; bank runs, Hoovervilles, and moratoriums concern finance, housing, and debt.",
     "n": 26,
     "options": [
      "A Hooverville, showing how unemployed families built makeshift shelter",
      "A bank run, showing how depositors' panic could destroy a bank",
      "A black blizzard, showing how drought and plowing exposed soil to wind erosion",
      "A moratorium, showing how states delayed farm mortgage payments"
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Roaring economy & consumer culture",
     "stem": "A 1924 editorial calls the federal government a 'silent partner' in business. Which evidence best corrects the claim that Washington practiced pure laissez-faire in the 1920s?",
     "correct": "Congress raised protective tariffs and cut taxes while courts and regulators often sided with employers.",
     "distractors": [
      "Congress nationalized the steel industry and set national wage boards.",
      "Federal agencies fixed production quotas for automobile and radio firms.",
      "The government banned all business advertising on the new radio networks."
     ],
     "why": "The 'silent partner' image assumes the federal government did nothing; pro-business tariffs, tax cuts, and anti-union legal action were active policy.",
     "n": 27,
     "options": [
      "Congress nationalized the steel industry and set national wage boards.",
      "Congress raised protective tariffs and cut taxes while courts and regulators often sided with employers.",
      "Federal agencies fixed production quotas for automobile and radio firms.",
      "The government banned all business advertising on the new radio networks."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "At a 1923 congressional hearing, supporters say the Equal Rights Amendment would guarantee women's legal equality; opponents warn it would erase laws limiting women's work hours. Which conclusion about the 1920s women's movement does this debate best support?",
     "correct": "The women's movement was split over whether legal equality should override protective labor laws.",
     "distractors": [
      "All major women's organizations agreed the amendment was unnecessary because suffrage was enough.",
      "The debate showed that women had already won equal pay and equal employment laws.",
      "Opponents feared the amendment would give women the vote for the first time."
     ],
     "why": "The misconception is that women's groups spoke with one voice; the ERA divided suffragists and labor reformers over protective laws.",
     "n": 28,
     "options": [
      "All major women's organizations agreed the amendment was unnecessary because suffrage was enough.",
      "Opponents feared the amendment would give women the vote for the first time.",
      "The women's movement was split over whether legal equality should override protective labor laws.",
      "The debate showed that women had already won equal pay and equal employment laws."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Harlem Renaissance",
     "stem": "Billie Holiday's 1939 recording 'Strange Fruit' describes lynching in the South, and many radio stations refused to play it. Which conclusion about Black artistic expression in the period does this episode best support?",
     "correct": "Black performers used commercial music to protest racial violence, but broadcasters and mass audiences often limited that protest.",
     "distractors": [
      "Harlem Renaissance artists avoided political subjects and focused only on romance.",
      "Radio networks eagerly promoted protest songs as part of national consumer culture.",
      "Black musicians had no access to recording studios until after World War II."
     ],
     "why": "The misconception is that Harlem Renaissance art was apolitical or that commercial media welcomed protest; Holiday's song shows both reach and censorship.",
     "n": 29,
     "options": [
      "Radio networks eagerly promoted protest songs as part of national consumer culture.",
      "Harlem Renaissance artists avoided political subjects and focused only on romance.",
      "Black musicians had no access to recording studios until after World War II.",
      "Black performers used commercial music to protest racial violence, but broadcasters and mass audiences often limited that protest."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Changing society",
     "stem": "Wyoming women voted in 1869, and by 1919 many states allowed women to vote in some elections. Which conclusion about the Nineteenth Amendment does this evidence best support?",
     "correct": "It nationalized a right already established in some states rather than creating women's suffrage from nothing.",
     "distractors": [
      "It was the first law in U.S. history to let any woman cast a ballot.",
      "It abolished all state control over election rules and voting qualifications.",
      "It gave women the right to hold federal office but not the right to vote."
     ],
     "why": "The misconception is that 1920 was the absolute beginning of women's voting; state suffrage and the amendment's national guarantee must be distinguished.",
     "n": 30,
     "options": [
      "It gave women the right to hold federal office but not the right to vote.",
      "It was the first law in U.S. history to let any woman cast a ballot.",
      "It abolished all state control over election rules and voting qualifications.",
      "It nationalized a right already established in some states rather than creating women's suffrage from nothing."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict",
     "stem": "In 1920 Attorney General A. Mitchell Palmer warned that radicals would launch a nationwide uprising on May 1; the date passed quietly, but raids and deportations continued. Which conclusion about the Red Scare does this evidence best support?",
     "correct": "Fear of radical violence often outran evidence, and federal action targeted suspects partly on political grounds.",
     "distractors": [
      "The May Day warning proved that a communist revolution was imminent in the United States.",
      "The raids ended because courts ruled that noncitizens had full due-process rights.",
      "The Red Scare was driven mainly by a shortage of industrial workers after the war."
     ],
     "why": "The misconception is that the Red Scare responded to a proven plot; Palmer's failed prediction shows how fear outpaced evidence.",
     "n": 31,
     "options": [
      "The May Day warning proved that a communist revolution was imminent in the United States.",
      "The Red Scare was driven mainly by a shortage of industrial workers after the war.",
      "Fear of radical violence often outran evidence, and federal action targeted suspects partly on political grounds.",
      "The raids ended because courts ruled that noncitizens had full due-process rights."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict",
     "stem": "In 1919 the Senate refused to seat Socialist Victor Berger, and in 1920 New York's legislature expelled five elected Socialists. Which conclusion about the Red Scare does this evidence best support?",
     "correct": "The Red Scare included political repression against elected radicals, not only raids on immigrant suspects.",
     "distractors": [
      "The Red Scare ended as soon as the Palmer Raids stopped.",
      "Socialists were barred from elections by a federal constitutional amendment.",
      "The expulsions showed that radicals controlled most state legislatures."
     ],
     "why": "The misconception is that the Red Scare was only about immigrant radicals; elected Socialists were also excluded from office.",
     "n": 32,
     "options": [
      "The Red Scare included political repression against elected radicals, not only raids on immigrant suspects.",
      "The Red Scare ended as soon as the Palmer Raids stopped.",
      "The expulsions showed that radicals controlled most state legislatures.",
      "Socialists were barred from elections by a federal constitutional amendment."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "A 1920 newspaper headline reads 'Amendment Makes Drinking Illegal.' Which correction most accurately states what the Eighteenth Amendment and Volstead Act actually did?",
     "correct": "The amendment banned manufacture, sale, and transport of intoxicating liquor; the Volstead Act defined enforcement and allowed some exceptions.",
     "distractors": [
      "The amendment banned only beer and wine, leaving distilled spirits legal for adults.",
      "The amendment made drinking illegal but allowed home production for sale.",
      "The Volstead Act repealed the amendment before it took effect nationwide."
     ],
     "why": "The headline conflates a ban on the liquor trade with a total ban on consumption; the Volstead Act set the 0.5 percent standard and exceptions.",
     "n": 33,
     "options": [
      "The amendment made drinking illegal but allowed home production for sale.",
      "The Volstead Act repealed the amendment before it took effect nationwide.",
      "The amendment banned only beer and wine, leaving distilled spirits legal for adults.",
      "The amendment banned manufacture, sale, and transport of intoxicating liquor; the Volstead Act defined enforcement and allowed some exceptions."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "A 1926 New York guide lists speakeasies with jazz bands, dance floors, and restaurant menus; federal agents meanwhile concentrate on small immigrant saloons. Which conclusion about Prohibition enforcement does this evidence best support?",
     "correct": "Enforcement was uneven, and fashionable illegal drinking often drew less scrutiny than working-class or immigrant establishments.",
     "distractors": [
      "Speakeasies were legal whenever they served food and live music.",
      "Federal agents had no authority to raid any establishment in New York.",
      "Prohibition agents targeted wealthy nightclubs more aggressively than poor saloons."
     ],
     "why": "The misconception is that Prohibition was enforced uniformly; the evidence shows class and ethnic selectivity.",
     "n": 34,
     "options": [
      "Federal agents had no authority to raid any establishment in New York.",
      "Enforcement was uneven, and fashionable illegal drinking often drew less scrutiny than working-class or immigrant establishments.",
      "Prohibition agents targeted wealthy nightclubs more aggressively than poor saloons.",
      "Speakeasies were legal whenever they served food and live music."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "After the Twenty-first Amendment, several states and counties kept their own bans on alcohol sales. Which conclusion about repeal does this evidence best support?",
     "correct": "Repeal ended federal Prohibition but left the cultural conflict to be fought out through state and local laws.",
     "distractors": [
      "The Twenty-first Amendment required every state to legalize saloons.",
      "Repeal immediately eliminated all alcohol regulation in the United States.",
      "The amendment banned distillation but allowed beer and wine sales everywhere."
     ],
     "why": "The misconception is that repeal settled the drinking question; local option and dry counties showed the conflict continued.",
     "n": 35,
     "options": [
      "Repeal immediately eliminated all alcohol regulation in the United States.",
      "The amendment banned distillation but allowed beer and wine sales everywhere.",
      "Repeal ended federal Prohibition but left the cultural conflict to be fought out through state and local laws.",
      "The Twenty-first Amendment required every state to legalize saloons."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "The Wagner Act of 1935 guaranteed workers the right to organize and bargain collectively and created the National Labor Relations Board. Which explanation best accounts for the union growth that followed?",
     "correct": "Federal law protected organizing and forced employers to bargain, making union membership more viable.",
     "distractors": [
      "The law abolished the CIO and returned union leadership to craft unions.",
      "The law made union membership mandatory for all industrial workers.",
      "The law ended the sit-down strikes by making them illegal."
     ],
     "why": "The misconception is that union growth was only a mood swing; the Wagner Act changed the legal consequences of organizing.",
     "n": 36,
     "options": [
      "The law abolished the CIO and returned union leadership to craft unions.",
      "The law made union membership mandatory for all industrial workers.",
      "Federal law protected organizing and forced employers to bargain, making union membership more viable.",
      "The law ended the sit-down strikes by making them illegal."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "New Deal politics",
     "stem": "In 1937, after the Supreme Court struck down several New Deal laws, Roosevelt proposed adding justices to the Court; Congress rejected the plan. Which conclusion about New Deal politics does this episode best support?",
     "correct": "Even many New Deal supporters feared enlarging the Court for political advantage, and the fight damaged Roosevelt's coalition.",
     "distractors": [
      "Roosevelt's plan succeeded and gave him control of the Supreme Court for the rest of his presidency.",
      "Congress rejected the plan because it opposed all federal regulation of the economy.",
      "The fight proved that the Supreme Court had no power to review New Deal legislation."
     ],
     "why": "The misconception is that the New Deal coalition supported every Roosevelt initiative; court-packing exposed limits and worries about executive power.",
     "n": 37,
     "options": [
      "Roosevelt's plan succeeded and gave him control of the Supreme Court for the rest of his presidency.",
      "Even many New Deal supporters feared enlarging the Court for political advantage, and the fight damaged Roosevelt's coalition.",
      "Congress rejected the plan because it opposed all federal regulation of the economy.",
      "The fight proved that the Supreme Court had no power to review New Deal legislation."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "New Deal coalition",
     "stem": "Outside the South, most Black voters had backed Republicans since Reconstruction; by 1936 many Black voters in Northern cities supported Roosevelt. Which explanation best accounts for this shift?",
     "correct": "New Deal relief and jobs, plus Democratic outreach in cities, addressed immediate needs more directly than Republican loyalty did.",
     "distractors": [
      "The Democratic Party had always been the party of Black civil rights since the Civil War.",
      "Roosevelt's administration ended segregation in the federal government and the armed forces.",
      "Black voters moved to the Democratic Party because the Republicans abolished the New Deal."
     ],
     "why": "The misconception is that party loyalty was fixed; Depression relief and urban Democratic machines pulled Black voters toward FDR despite continuing discrimination.",
     "n": 38,
     "options": [
      "New Deal relief and jobs, plus Democratic outreach in cities, addressed immediate needs more directly than Republican loyalty did.",
      "Roosevelt's administration ended segregation in the federal government and the armed forces.",
      "Black voters moved to the Democratic Party because the Republicans abolished the New Deal.",
      "The Democratic Party had always been the party of Black civil rights since the Civil War."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "A 1940 campaign leaflet claims the New Deal 'ended the Depression.' Which conclusion best corrects that claim?",
     "correct": "New Deal programs restored confidence and built lasting safety nets, but unemployment stayed high until wartime spending.",
     "distractors": [
      "The New Deal left the economy unchanged from Hoover's years.",
      "The New Deal eliminated unemployment completely by 1936.",
      "The New Deal abolished private banking and most private industry."
     ],
     "why": "The misconception is that New Deal spending fully cured the Depression; recovery was partial and full employment came with World War II.",
     "n": 39,
     "options": [
      "New Deal programs restored confidence and built lasting safety nets, but unemployment stayed high until wartime spending.",
      "The New Deal eliminated unemployment completely by 1936.",
      "The New Deal abolished private banking and most private industry.",
      "The New Deal left the economy unchanged from Hoover's years."
     ],
     "answer": "A"
    }
   ]
  },
  {
   "set": 7,
   "generated": "2026-12-26",
   "questions": [
    {
     "course": "US History",
     "unit": "Roaring economy: speculation",
     "stem": "In 1925 a Miami promoter sells lots in a drained swamp for a small deposit, assuring buyers they can resell next month at a profit without paying the balance. Sales stop when no new buyers appear, and the deposits vanish. Which label best fits the episode?",
     "correct": "A speculative bubble—buyers paid mainly because they expected resale gains, not because they planned to use the land.",
     "distractors": [
      "A bank run—depositors rushed to withdraw savings before the promoter's institution failed.",
      "Welfare capitalism—the promoter shared company profits with loyal employees.",
      "A tariff war—higher duties choked off foreign buyers for the drained land."
     ],
     "why": "Demand rested on expected resale, the defining feature of a speculative bubble; the bank-run option misreads a land scheme as a deposit panic, and welfare capitalism refers to employer benefits.",
     "n": 1,
     "options": [
      "A speculative bubble—buyers paid mainly because they expected resale gains, not because they planned to use the land.",
      "A tariff war—higher duties choked off foreign buyers for the drained land.",
      "A bank run—depositors rushed to withdraw savings before the promoter's institution failed.",
      "Welfare capitalism—the promoter shared company profits with loyal employees."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Laissez-faire and Hoover",
     "stem": "In 1925 Commerce Secretary Hoover brings trade associations to Washington to publish production statistics and adopt voluntary safety codes. When a member balks, Hoover says federal coercion would be worse than slow persuasion. What label best captures his approach?",
     "correct": "Associationalism—business cooperation through voluntary trade groups rather than mandated rules.",
     "distractors": [
      "Laissez-faire—government leaves business entirely alone and refuses even to convene such meetings.",
      "Keynesian pump priming—federal spending deliberately raises consumer demand.",
      "Welfare capitalism—employers fund private benefits to keep workers loyal."
     ],
     "why": "Hoover wanted voluntary coordination, not pure laissez-faire or federal spending; the laissez-faire option exploits the assumption that 1920s government did nothing at all.",
     "n": 2,
     "options": [
      "Keynesian pump priming—federal spending deliberately raises consumer demand.",
      "Laissez-faire—government leaves business entirely alone and refuses even to convene such meetings.",
      "Associationalism—business cooperation through voluntary trade groups rather than mandated rules.",
      "Welfare capitalism—employers fund private benefits to keep workers loyal."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Consumer culture: chain stores",
     "stem": "In 1929 a small-town council imposes a special license fee on any grocery with more than five branches, arguing that one national firm's bulk buying drains local merchants. Which development is the ordinance designed to check?",
     "correct": "The growth of chain stores, whose volume buying let them undersell independent grocers.",
     "distractors": [
      "The spread of mail-order catalogs, which let rural families bypass local shops.",
      "The rise of company towns, which tied workers' housing and wages to one employer.",
      "The expansion of installment credit, which let customers buy goods without paying cash."
     ],
     "why": "Branch networks and bulk buying identify chain stores; the mail-order option confuses remote ordering with multi-branch retailing.",
     "n": 3,
     "options": [
      "The rise of company towns, which tied workers' housing and wages to one employer.",
      "The growth of chain stores, whose volume buying let them undersell independent grocers.",
      "The expansion of installment credit, which let customers buy goods without paying cash.",
      "The spread of mail-order catalogs, which let rural families bypass local shops."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Harlem Renaissance: race records",
     "stem": "In 1928 a record company issues a catalog of blues and jazz by Black artists, advertises in Black newspapers, and sells chiefly in Black neighbourhoods under the label 'race records.' Which conclusion about segregation and Black culture does this strategy best support?",
     "correct": "Segregation produced a separate Black consumer market that made Black music commercially valuable.",
     "distractors": [
      "Segregation kept Black music out of the commercial economy, leaving it a purely folk tradition.",
      "Black artists refused to sell recordings to Black audiences and depended on white buyers.",
      "Radio's national networks had already erased the need for racially targeted marketing."
     ],
     "why": "Targeted advertising and sales show a profitable Black market shaped by segregation; the folk-tradition option mistakes separation for economic isolation.",
     "n": 4,
     "options": [
      "Black artists refused to sell recordings to Black audiences and depended on white buyers.",
      "Segregation kept Black music out of the commercial economy, leaving it a purely folk tradition.",
      "Segregation produced a separate Black consumer market that made Black music commercially valuable.",
      "Radio's national networks had already erased the need for racially targeted marketing."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Harlem Renaissance: New Negro",
     "stem": "Read this 1925 line from Alain Locke's anthology: 'The New Negro ... aims at ... a spiritual emancipation ... to be a collaborator in the building of a new world.' Which stance does the phrase 'New Negro' best identify?",
     "correct": "A demand for cultural self-definition and full citizenship, not mere imitation of white society.",
     "distractors": [
      "A strategy of accommodation that urged Black Americans to accept segregation in exchange for economic help.",
      "A nativist campaign to restrict immigration and purify the nation's racial stock.",
      "A plan for Black workers to abandon cities and return to sharecropping."
     ],
     "why": "Locke joins cultural independence to full participation; the accommodation option confuses the New Negro with an older Booker T. Washington strategy.",
     "n": 5,
     "options": [
      "A strategy of accommodation that urged Black Americans to accept segregation in exchange for economic help.",
      "A plan for Black workers to abandon cities and return to sharecropping.",
      "A nativist campaign to restrict immigration and purify the nation's racial stock.",
      "A demand for cultural self-definition and full citizenship, not mere imitation of white society."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Nativism",
     "stem": "In 1923 a fraternal lodge campaigns to remove Catholic teachers from public schools and warns that newcomers from southern Europe are 'unassimilable.' Its members demand a literacy test and a sharp cut in immigration. Which outlook does the lodge's program best represent?",
     "correct": "Nativism—hostility to allegedly foreign influences and a demand to protect a preferred native-born culture.",
     "distractors": [
      "Assimilation—a program to help immigrants adopt the host society's language and customs.",
      "Isolationism—a foreign policy of avoiding alliances and trade with other nations.",
      "Welfare capitalism—employer benefits meant to discourage union membership."
     ],
     "why": "The lodge treats Catholics and southern Europeans as culturally threatening, the core of nativism; the assimilation option confuses rejecting immigrants with integrating them.",
     "n": 6,
     "options": [
      "Isolationism—a foreign policy of avoiding alliances and trade with other nations.",
      "Welfare capitalism—employer benefits meant to discourage union membership.",
      "Assimilation—a program to help immigrants adopt the host society's language and customs.",
      "Nativism—hostility to allegedly foreign influences and a demand to protect a preferred native-born culture."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Prohibition: dry and wet",
     "stem": "In a 1926 Senate debate, one senator votes for more Prohibition agents and calls alcohol a 'national curse'; another proposes taxing beer and wine to raise revenue and calls federal raids 'unworkable.' A reporter labels the first 'bone dry' and the second 'wet.' Which pair of positions does the reporter assign?",
     "correct": "'Bone dry' means firm enforcement of the Eighteenth Amendment; 'wet' means relaxing or repealing the ban.",
     "distractors": [
      "'Bone dry' means favoring state control of liquor; 'wet' means favoring federal enforcement.",
      "'Bone dry' means a bootlegger; 'wet' means a Prohibition agent.",
      "'Bone dry' means opposing immigration; 'wet' means welcoming immigrants."
     ],
     "why": "The votes reveal the labels: drys support enforcement, wets seek relief from the ban; the bootlegger option mistakes slang for an occupation.",
     "n": 7,
     "options": [
      "'Bone dry' means a bootlegger; 'wet' means a Prohibition agent.",
      "'Bone dry' means firm enforcement of the Eighteenth Amendment; 'wet' means relaxing or repealing the ban.",
      "'Bone dry' means opposing immigration; 'wet' means welcoming immigrants.",
      "'Bone dry' means favoring state control of liquor; 'wet' means favoring federal enforcement."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "New Deal: regional planning",
     "stem": "A 1933 federal agency builds dams along a major river, sells low-cost electricity, replants eroded hillsides, and opens fertilizer plants for farmers across seven states. Critics call it 'socialized power'; supporters note that private utilities had ignored the region. Which New Deal idea does the agency embody?",
     "correct": "Regional planning—using federal resources to develop a river valley's power, soil, and industry together.",
     "distractors": [
      "Direct relief—cash payments to unemployed families with no development program.",
      "A bank holiday—a temporary closing of banks to stop runs.",
      "Court packing—adding justices to secure favorable rulings."
     ],
     "why": "Dams, power, soil work, and fertilizer show coordinated regional development, the Tennessee Valley model; the direct-relief option mistakes construction for cash aid.",
     "n": 8,
     "options": [
      "Court packing—adding justices to secure favorable rulings.",
      "A bank holiday—a temporary closing of banks to stop runs.",
      "Direct relief—cash payments to unemployed families with no development program.",
      "Regional planning—using federal resources to develop a river valley's power, soil, and industry together."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "New Deal periodization",
     "stem": "Historians divide the New Deal: 1933–34 agencies stressed emergency recovery, while 1935 laws such as the Wagner Act, Social Security, and the WPA addressed union rights and long-term security. Which label fits the second group, and why?",
     "correct": "'Second New Deal'—a shift toward durable protections for workers and the elderly, not just short-term relief.",
     "distractors": [
      "'First New Deal'—the 1933 burst of bank and farm recovery measures.",
      "'Hundred Days'—the opening session that produced emergency banking legislation.",
      "'Alphabet soup'—the nickname for agencies identified by initials."
     ],
     "why": "The 1935 measures sought lasting labor and welfare protections, marking the Second New Deal; the Hundred Days option misplaces later laws in 1933.",
     "n": 9,
     "options": [
      "'Second New Deal'—a shift toward durable protections for workers and the elderly, not just short-term relief.",
      "'First New Deal'—the 1933 burst of bank and farm recovery measures.",
      "'Alphabet soup'—the nickname for agencies identified by initials.",
      "'Hundred Days'—the opening session that produced emergency banking legislation."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "New Deal: brain trust",
     "stem": "During the 1932 campaign, a presidential candidate relies on a small group of university economists and lawyers to draft banking and securities reforms. Reporters call the advisers his 'brain trust.' What does the nickname suggest about New Deal policy-making?",
     "correct": "The New Deal drew on academic expertise and drafted reforms through unelected advisers.",
     "distractors": [
      "The New Deal was written mainly by party bosses seeking patronage jobs.",
      "The New Deal relied on bankers who opposed federal regulation.",
      "The New Deal was directed by union leaders who organized sit-down strikes."
     ],
     "why": "The nickname points to professors and lawyers shaping policy, not party machines; the banker option reverses their regulatory role.",
     "n": 10,
     "options": [
      "The New Deal was directed by union leaders who organized sit-down strikes.",
      "The New Deal was written mainly by party bosses seeking patronage jobs.",
      "The New Deal drew on academic expertise and drafted reforms through unelected advisers.",
      "The New Deal relied on bankers who opposed federal regulation."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "New Deal labor: sit-down strike",
     "stem": "In 1936 auto workers stop work but remain inside the factory, refusing to leave so managers cannot run the line with replacements without a clash. Police hesitate to force them out. What action does this describe, and why did it work?",
     "correct": "A sit-down strike—occupying the plant protected the workers' hold on the production line.",
     "distractors": [
      "An open-shop campaign—employers hired replacements to break the union.",
      "A company union—workers bargained through an employer-run committee.",
      "A consumer boycott—customers refused to buy the company's cars."
     ],
     "why": "Staying inside kept replacements off the line, the sit-down tactic; the open-shop option names the employers' counterstrategy, not the workers' action.",
     "n": 11,
     "options": [
      "A consumer boycott—customers refused to buy the company's cars.",
      "A sit-down strike—occupying the plant protected the workers' hold on the production line.",
      "An open-shop campaign—employers hired replacements to break the union.",
      "A company union—workers bargained through an employer-run committee."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Great Migration: push-pull",
     "stem": "In 1917 a Black Alabama family leaves after boll weevils and a crop lien leave them in debt; a labor agent in Pittsburgh offers a steel-mill job. No relative has preceded them. Which term names the forces acting together?",
     "correct": "Push-pull factors—crop failure and debt pushed them out, while the mill job pulled them north.",
     "distractors": [
      "Chain migration—relatives already settled in Pittsburgh sent for the family.",
      "Nativism—the family was barred from northern industry as foreign-born.",
      "Welfare capitalism—the steel company provided benefits to keep the family in Alabama."
     ],
     "why": "Debt and crop failure pushed while the job offer pulled; the chain-migration option is ruled out by the absence of relatives.",
     "n": 12,
     "options": [
      "Nativism—the family was barred from northern industry as foreign-born.",
      "Chain migration—relatives already settled in Pittsburgh sent for the family.",
      "Push-pull factors—crop failure and debt pushed them out, while the mill job pulled them north.",
      "Welfare capitalism—the steel company provided benefits to keep the family in Alabama."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "New Deal: NRA codes",
     "stem": "A 1933 federal law lets industries write codes setting minimum wages, maximum hours, and prices, with boards dominated by business and labor representatives. The Supreme Court later struck the arrangement down. What name did contemporaries give this system?",
     "correct": "Codes of fair competition—industry self-regulation under federal supervision.",
     "distractors": [
      "Collective bargaining—union contracts negotiated plant by plant.",
      "Deficit spending—government borrowing to raise consumer demand.",
      "Court packing—adding justices to uphold the law."
     ],
     "why": "The wage, hour, and price codes were the National Recovery Administration's supervised self-regulation; the collective-bargaining option confuses industry codes with union contracts.",
     "n": 13,
     "options": [
      "Deficit spending—government borrowing to raise consumer demand.",
      "Collective bargaining—union contracts negotiated plant by plant.",
      "Codes of fair competition—industry self-regulation under federal supervision.",
      "Court packing—adding justices to uphold the law."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Roaring Economy",
     "stem": "A 1927 survey finds that many families earning less than $2,500 a year own a car and a radio, often bought on installment credit. Which conclusion best corrects the view that 1920s consumer culture belonged only to the wealthy?",
     "correct": "Mass-produced goods and credit let many working-class families participate, though often by taking on debt.",
     "distractors": [
      "Installment buying was used mostly by the rich to buy luxuries.",
      "Working-class families avoided radio because it was too costly.",
      "The survey proves most families paid cash and carried no debt."
     ],
     "why": "The evidence pairs modest incomes with ownership of durable goods; the misconception is that consumer culture was confined to the rich or that credit was incidental. Wrong options either reverse the income pattern or ignore installment debt.",
     "n": 14,
     "options": [
      "Mass-produced goods and credit let many working-class families participate, though often by taking on debt.",
      "Working-class families avoided radio because it was too costly.",
      "The survey proves most families paid cash and carried no debt.",
      "Installment buying was used mostly by the rich to buy luxuries."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Roaring Economy",
     "stem": "A 1925 real-estate advertisement sells lots in new subdivisions outside the streetcar lines and promises buyers a short drive downtown. Which conclusion about the automobile's effect on American cities is best supported?",
     "correct": "Cars encouraged outward suburban growth by making land beyond transit lines practical.",
     "distractors": [
      "Cars discouraged suburban growth by making downtown traffic worse.",
      "Subdivisions appeared only where streetcar tracks already existed.",
      "Automobiles had little effect on city shape because most workers still walked."
     ],
     "why": "The ad links car ownership to land that streetcars could not serve, showing the auto reshaped urban space; the misconception is that city growth followed older transit routes. Wrong options deny or reverse that spatial effect.",
     "n": 15,
     "options": [
      "Automobiles had little effect on city shape because most workers still walked.",
      "Cars discouraged suburban growth by making downtown traffic worse.",
      "Cars encouraged outward suburban growth by making land beyond transit lines practical.",
      "Subdivisions appeared only where streetcar tracks already existed."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Changing Society",
     "stem": "In 1927 a Harlem club manager asks a Black band to play stereotyped 'jungle' numbers for white tourists and discourages protest songs. Which conclusion about the Harlem Renaissance is best supported?",
     "correct": "Black artists gained visibility, but often on terms set by white patrons and stereotypes.",
     "distractors": [
      "The Harlem Renaissance rejected jazz and blues in favour of classical music.",
      "White audiences refused to enter Harlem clubs, keeping the movement separate.",
      "The episode shows Harlem artists had complete control over their own image."
     ],
     "why": "The manager's request shows white patronage could shape Black performance; the misconception is that visibility meant artistic freedom. Wrong options reverse the audience, invent a classical turn, or overstate artists' control.",
     "n": 16,
     "options": [
      "Black artists gained visibility, but often on terms set by white patrons and stereotypes.",
      "The Harlem Renaissance rejected jazz and blues in favour of classical music.",
      "The episode shows Harlem artists had complete control over their own image.",
      "White audiences refused to enter Harlem clubs, keeping the movement separate."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Changing Society",
     "stem": "In 1932 a city school board dismisses a married teacher, explaining that her husband should support her; in the same year many wives of unemployed men seek work. Which conclusion about Depression-era gender roles is best supported?",
     "correct": "Official policy often treated married women's jobs as expendable even while families needed their wages.",
     "distractors": [
      "Married women were protected from layoffs because they were seen as family providers.",
      "The Depression ended public hostility toward working women by creating new jobs for them.",
      "School boards hired married women to replace men who had left teaching."
     ],
     "why": "The dismissals rested on the 'pin money' idea that a husband's income made women's wages unnecessary, while need pushed wives to work; the misconception is that marriage guaranteed support. Wrong options reverse or exaggerate the policy.",
     "n": 17,
     "options": [
      "The Depression ended public hostility toward working women by creating new jobs for them.",
      "Official policy often treated married women's jobs as expendable even while families needed their wages.",
      "Married women were protected from layoffs because they were seen as family providers.",
      "School boards hired married women to replace men who had left teaching."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Nativism & Conflict",
     "stem": "The trial judge in the Sacco and Vanzetti case was known for hostile remarks about the defendants' anarchism and foreign birth; the jury convicted after brief deliberation. Which conclusion about the trial is best supported?",
     "correct": "The political and ethnic atmosphere made a fair trial difficult to guarantee.",
     "distractors": [
      "The quick verdict shows jurors carefully weighed complicated ballistics evidence.",
      "The judge's hostility was harmless because anarchism was not the crime charged.",
      "The defendants' foreign birth was legally irrelevant and played no role in public opinion."
     ],
     "why": "The case occurred amid the Red Scare, and hostility toward anarchists and immigrants undermined due process; the misconception is that conviction rested only on neutral evidence. Wrong options mistake speed for care or ignore the atmosphere.",
     "n": 18,
     "options": [
      "The quick verdict shows jurors carefully weighed complicated ballistics evidence.",
      "The judge's hostility was harmless because anarchism was not the crime charged.",
      "The political and ethnic atmosphere made a fair trial difficult to guarantee.",
      "The defendants' foreign birth was legally irrelevant and played no role in public opinion."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Nativism & Conflict",
     "stem": "At the Scopes trial, Darrow called Bryan to testify as a Bible expert; Bryan conceded that some biblical passages might be read figuratively. Which conclusion about the trial's cultural conflict is best supported?",
     "correct": "Darrow undermined Bryan's literalist position, even though Scopes was still convicted.",
     "distractors": [
      "Bryan's testimony persuaded the jury to acquit Scopes of all charges.",
      "Darrow proved that the Bible and evolution were completely compatible.",
      "Bryan's concession ended fundamentalist opposition to teaching evolution."
     ],
     "why": "Bryan's admission under questioning weakened his literalist authority, but Scopes lost in court; the misconception is that the trial's legal outcome settled the cultural argument. Wrong options reverse the verdict or overstate the effect.",
     "n": 19,
     "options": [
      "Darrow undermined Bryan's literalist position, even though Scopes was still convicted.",
      "Bryan's testimony persuaded the jury to acquit Scopes of all charges.",
      "Bryan's concession ended fundamentalist opposition to teaching evolution.",
      "Darrow proved that the Bible and evolution were completely compatible."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Nativism & Conflict",
     "stem": "In 1919 a steel company advertisement calls striking workers 'Bolsheviks' and warns of revolution; after months the strike collapses. Which conclusion about the Red Scare's effect on labor is best supported?",
     "correct": "Anti-radical labels helped employers discredit ordinary wage strikes and weaken unions.",
     "distractors": [
      "The strike collapse proves workers were actually planning a revolution.",
      "The advertisement helped strikers win public sympathy and federal mediation.",
      "The Red Scare had no effect on labor because strikes were about wages only."
     ],
     "why": "Employers linked union demands to subversion, using Red Scare fears against the strike; the misconception is that all labor unrest was radical or that the scare stayed separate from labor. Wrong options accept the label, reverse its effect, or deny any link.",
     "n": 20,
     "options": [
      "The strike collapse proves workers were actually planning a revolution.",
      "Anti-radical labels helped employers discredit ordinary wage strikes and weaken unions.",
      "The advertisement helped strikers win public sympathy and federal mediation.",
      "The Red Scare had no effect on labor because strikes were about wages only."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "Al Capone was finally imprisoned for federal tax evasion rather than for bootlegging or gang violence. Which conclusion about Prohibition enforcement is best supported?",
     "correct": "Authorities often struggled to convict gangsters for Prohibition crimes or murder, so they used other laws.",
     "distractors": [
      "The tax conviction proves Capone had no role in bootlegging.",
      "Federal agents easily won Prohibition convictions whenever they had evidence.",
      "Tax evasion was the only crime Capone was ever suspected of committing."
     ],
     "why": "The tax case succeeded where Prohibition and murder prosecutions had failed, revealing enforcement weaknesses; the misconception is that the ban gave authorities easy convictions. Wrong options treat the tax charge as proof of innocence or ignore enforcement problems.",
     "n": 21,
     "options": [
      "Authorities often struggled to convict gangsters for Prohibition crimes or murder, so they used other laws.",
      "The tax conviction proves Capone had no role in bootlegging.",
      "Federal agents easily won Prohibition convictions whenever they had evidence.",
      "Tax evasion was the only crime Capone was ever suspected of committing."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition",
     "stem": "In 1931 the Wickersham Commission found Prohibition widely violated and enforcement inadequate, yet some members still defended the goal of banning alcohol. Which conclusion about the repeal debate is best supported?",
     "correct": "Many critics had turned against Prohibition as unenforceable without abandoning temperance ideals entirely.",
     "distractors": [
      "The commission's findings ended all support for Prohibition immediately.",
      "The report showed Prohibition was working well in most cities.",
      "The commission recommended that the federal government take over all liquor sales."
     ],
     "why": "The report separated the goal of temperance from the failed enforcement of Prohibition; the misconception is that all critics wanted unrestricted drinking. Wrong options overstate the report or reverse its findings.",
     "n": 22,
     "options": [
      "The report showed Prohibition was working well in most cities.",
      "The commission's findings ended all support for Prohibition immediately.",
      "Many critics had turned against Prohibition as unenforceable without abandoning temperance ideals entirely.",
      "The commission recommended that the federal government take over all liquor sales."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "In 1932 thousands of World War I veterans camped in Washington to demand early payment of a bonus; Hoover ordered the army to clear them, and images of the eviction spread. Why did this incident damage Hoover's reputation?",
     "correct": "It made him seem indifferent to suffering veterans and unwilling to offer federal help.",
     "distractors": [
      "It showed Hoover had personally promised the veterans their bonus and then paid them.",
      "It convinced voters that Hoover was too generous with federal relief.",
      "It proved the veterans were all radical agitators who rejected government aid."
     ],
     "why": "The forceful removal of needy veterans reinforced the image of Hoover as callous; the misconception is that his reputation suffered because he was too generous. Wrong options reverse the public reaction or accept administration labels.",
     "n": 23,
     "options": [
      "It convinced voters that Hoover was too generous with federal relief.",
      "It showed Hoover had personally promised the veterans their bonus and then paid them.",
      "It proved the veterans were all radical agitators who rejected government aid.",
      "It made him seem indifferent to suffering veterans and unwilling to offer federal help."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "In 1930 Hoover asked business leaders to maintain wages and avoid layoffs; when profits fell, many firms cut wages anyway. Which conclusion about Hoover's recovery strategy is best supported?",
     "correct": "Hoover relied on voluntary cooperation, which failed when firms faced falling profits.",
     "distractors": [
      "Hoover imposed mandatory wage controls that kept pay high through 1930.",
      "Hoover's strategy succeeded because business leaders kept all workers employed.",
      "Hoover refused to meet business leaders because he opposed any federal involvement."
     ],
     "why": "The episode shows Hoover's preference for voluntary business action rather than direct controls; the misconception is that he did nothing or that he imposed mandates. Wrong options claim coercion, success, or total withdrawal.",
     "n": 24,
     "options": [
      "Hoover refused to meet business leaders because he opposed any federal involvement.",
      "Hoover imposed mandatory wage controls that kept pay high through 1930.",
      "Hoover's strategy succeeded because business leaders kept all workers employed.",
      "Hoover relied on voluntary cooperation, which failed when firms faced falling profits."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "The Civilian Conservation Corps enrolled young men in work camps, but Black enrollees were segregated and often assigned to menial tasks. Which conclusion about New Deal relief is best supported?",
     "correct": "New Deal programs expanded federal aid but often preserved racial discrimination.",
     "distractors": [
      "The CCC refused all Black applicants and enrolled only white men.",
      "The CCC was designed mainly to enforce segregation in the South.",
      "New Deal relief was equally available to Black and white workers in practice."
     ],
     "why": "The CCC shows federal relief reaching Black Americans while institutional racism limited its benefits; the misconception is that New Deal programs were either segregated entirely or racially neutral. Wrong options exaggerate or deny discrimination.",
     "n": 25,
     "options": [
      "New Deal programs expanded federal aid but often preserved racial discrimination.",
      "New Deal relief was equally available to Black and white workers in practice.",
      "The CCC was designed mainly to enforce segregation in the South.",
      "The CCC refused all Black applicants and enrolled only white men."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal",
     "stem": "Many farmers resented the Agricultural Adjustment Act's limits on acreage and livestock, and some cotton growers opposed plowing under crops while people went hungry. Which conclusion about New Deal farm policy is best supported?",
     "correct": "The AAA raised some farm incomes but could conflict with farmers' independence and public concerns about scarcity.",
     "distractors": [
      "The AAA was popular with all farmers because it never limited production.",
      "The AAA ended the Depression in rural areas by guaranteeing full employment.",
      "The AAA's main goal was to increase crop prices by encouraging overproduction."
     ],
     "why": "The AAA used scarcity to raise prices, producing both benefits and resentment; the misconception is that farmers unanimously welcomed production controls. Wrong options deny limits, overstate recovery, or reverse the policy's mechanism.",
     "n": 26,
     "options": [
      "The AAA's main goal was to increase crop prices by encouraging overproduction.",
      "The AAA raised some farm incomes but could conflict with farmers' independence and public concerns about scarcity.",
      "The AAA ended the Depression in rural areas by guaranteeing full employment.",
      "The AAA was popular with all farmers because it never limited production."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — Ponzi finance",
     "stem": "A 1920 promoter promises investors a 50% return in 90 days and pays the first investors with money from later investors. New deposits slow sharply in the third month. Which sequence best explains why the scheme was certain to collapse?",
     "correct": "Payments to early investors required a growing flow of new deposits, so a slowdown left no money for promised returns.",
     "distractors": [
      "The promoter's manufacturing profits fell when wartime demand ended, so he could not pay dividends.",
      "Federal regulators froze the promoter's accounts as soon as the first investors complained.",
      "The first investors lost their money immediately because no returns were ever paid to anyone."
     ],
     "why": "The plan depended on new money, not profit; the manufacturing-profits option assumes a real business, and the no-returns option misreads a Ponzi scheme, which pays early investors to build trust.",
     "n": 27,
     "options": [
      "Federal regulators froze the promoter's accounts as soon as the first investors complained.",
      "Payments to early investors required a growing flow of new deposits, so a slowdown left no money for promised returns.",
      "The first investors lost their money immediately because no returns were ever paid to anyone.",
      "The promoter's manufacturing profits fell when wartime demand ended, so he could not pay dividends."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — radio regulation",
     "stem": "Licensed U.S. radio stations rose from 5 in 1921 to about 570 in 1922, and listeners complained that stations drowned one another out. Congress then passed the Radio Act of 1927. Which conclusion about that law is best supported?",
     "correct": "Federal licensing was needed to assign frequencies and reduce interference among rapidly growing stations.",
     "distractors": [
      "The law nationalized all radio stations because private broadcasters could not attract advertisers.",
      "The law ended radio broadcasting until the government could build its own network.",
      "The law was mainly a tax measure, since interference had already been solved by station owners."
     ],
     "why": "Rapid station growth and interference created a coordination problem, which licensing addressed. The nationalized and ended-broadcasting options assume federal ownership rather than regulation, and the tax option ignores the interference evidence.",
     "n": 28,
     "options": [
      "The law was mainly a tax measure, since interference had already been solved by station owners.",
      "The law nationalized all radio stations because private broadcasters could not attract advertisers.",
      "Federal licensing was needed to assign frequencies and reduce interference among rapidly growing stations.",
      "The law ended radio broadcasting until the government could build its own network."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Roaring economy — Ford and mass production",
     "stem": "At Ford's Highland Park plant, assembling a car took about 12.5 hours in 1913; after the moving assembly line was introduced, it took about 93 minutes. Which conclusion about mass production does this comparison best support?",
     "correct": "The moving line sharply cut labor time per car by bringing work to each worker instead of workers to the car.",
     "distractors": [
      "The moving line raised worker pay automatically, so Ford no longer needed to recruit immigrants.",
      "The moving line made each car more individually crafted and therefore more expensive to produce.",
      "The moving line reduced labor time only because Ford stopped using interchangeable parts."
     ],
     "why": "The time fell from roughly 12.5 hours to about 1.5 hours, showing the line's productivity gain. The individually-crafted option confuses mass production with custom work; the interchangeable-parts option reverses a key Ford method.",
     "n": 29,
     "options": [
      "The moving line made each car more individually crafted and therefore more expensive to produce.",
      "The moving line raised worker pay automatically, so Ford no longer needed to recruit immigrants.",
      "The moving line reduced labor time only because Ford stopped using interchangeable parts.",
      "The moving line sharply cut labor time per car by bringing work to each worker instead of workers to the car."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Changing society — Nineteenth Amendment",
     "stem": "In June 1919 suffragists celebrated Congress's approval of the Nineteenth Amendment. Which statement correctly identifies the remaining constitutional step before it became law?",
     "correct": "Ratification by three-fourths of the states, meaning 36 state legislatures, before certification.",
     "distractors": [
      "Approval by a majority of voters in a national referendum called by Congress.",
      "Signature by the president after Congress passed the amendment.",
      "A ruling by the Supreme Court that the amendment did not violate state voting laws."
     ],
     "why": "Article V requires three-fourths of the states to ratify a constitutional amendment; the Nineteenth reached 36 states in 1920. The referendum, presidential-signature, and Court options confuse ordinary lawmaking with amendment ratification.",
     "n": 30,
     "options": [
      "Ratification by three-fourths of the states, meaning 36 state legislatures, before certification.",
      "Signature by the president after Congress passed the amendment.",
      "Approval by a majority of voters in a national referendum called by Congress.",
      "A ruling by the Supreme Court that the amendment did not violate state voting laws."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Changing society — Lindbergh and mass media",
     "stem": "Lindbergh's 1927 flight was followed by ticker-tape parades, national radio coverage, and advertisements using his image. Which conclusion about 1920s mass culture does this evidence best support?",
     "correct": "Mass media could turn a single achievement into a national celebrity and a commercial symbol.",
     "distractors": [
      "Aviation immediately replaced railroads as the nation's main freight carrier.",
      "The federal government sponsored the flight to promote its own aircraft industry.",
      "Radio had little effect on national culture because it reached only a few listeners."
     ],
     "why": "Parades, radio, and ads show media linking a personal feat to national fame and marketing. The railroad option overstates aviation's impact; the radio option contradicts the evidence of national coverage.",
     "n": 31,
     "options": [
      "Radio had little effect on national culture because it reached only a few listeners.",
      "The federal government sponsored the flight to promote its own aircraft industry.",
      "Aviation immediately replaced railroads as the nation's main freight carrier.",
      "Mass media could turn a single achievement into a national celebrity and a commercial symbol."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Changing society — Harlem Renaissance",
     "stem": "In 1920s Harlem, a whites-only nightclub hired Black jazz musicians but barred Black patrons, while Black-owned newspapers, bookstores, and theaters drew Black audiences. Which conclusion about the Harlem Renaissance does this contrast best support?",
     "correct": "Black cultural life included institution-building that served Black communities even where white-owned venues segregated them.",
     "distractors": [
      "The Harlem Renaissance was created only for white tourists and had no Black audience.",
      "Black artists and audiences enjoyed equal access to Harlem's entertainment venues.",
      "Harlem's cultural institutions were financed mainly by state and federal arts agencies."
     ],
     "why": "The contrast shows both segregation and a parallel Black institution-building network. The only-for-white-tourists option ignores Black-owned outlets; the equal-access option contradicts the whites-only club.",
     "n": 32,
     "options": [
      "Black cultural life included institution-building that served Black communities even where white-owned venues segregated them.",
      "Harlem's cultural institutions were financed mainly by state and federal arts agencies.",
      "Black artists and audiences enjoyed equal access to Harlem's entertainment venues.",
      "The Harlem Renaissance was created only for white tourists and had no Black audience."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Changing society — Great Migration and conflict",
     "stem": "In July 1919, a Black teenager swimming off a Chicago beach was stoned and drowned, and the resulting riots killed 38 people. Which conclusion about the Great Migration's effects does this event best support?",
     "correct": "Rapid Black migration into northern cities intensified white resistance and produced deadly urban racial conflict.",
     "distractors": [
      "The Great Migration ended in 1919 because Black migrants returned to the South after the riot.",
      "Chicago had no pattern of residential segregation, so the violence was unrelated to migration.",
      "The riot was caused mainly by Prohibition agents raiding immigrant saloons."
     ],
     "why": "The 1919 Chicago riot followed wartime migration and housing competition; it shows migration's conflict side. The migration-ended option misreads a racial clash as demographic reversal; the Prohibition option invents a cause unsupported by the event.",
     "n": 33,
     "options": [
      "The riot was caused mainly by Prohibition agents raiding immigrant saloons.",
      "Rapid Black migration into northern cities intensified white resistance and produced deadly urban racial conflict.",
      "Chicago had no pattern of residential segregation, so the violence was unrelated to migration.",
      "The Great Migration ended in 1919 because Black migrants returned to the South after the riot."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict — Klan political power",
     "stem": "At the 1924 Democratic National Convention, a plank condemning the Ku Klux Klan failed narrowly, and the party avoided naming the Klan in its platform. Which conclusion about the Klan's political influence is best supported?",
     "correct": "The Klan had enough leverage in the party to block a direct condemnation, even though it was not openly endorsed.",
     "distractors": [
      "The Klan was legally outlawed by the Democratic Party at its 1924 convention.",
      "Both major parties officially endorsed the Klan's platform in 1924.",
      "The Klan had no influence outside Indiana and could not affect national politics."
     ],
     "why": "A narrow failure to condemn shows political leverage without formal endorsement. The outlawed option confuses a party platform vote with legal prohibition; the no-influence-outside-Indiana option ignores the national convention fight.",
     "n": 34,
     "options": [
      "The Klan was legally outlawed by the Democratic Party at its 1924 convention.",
      "The Klan had enough leverage in the party to block a direct condemnation, even though it was not openly endorsed.",
      "The Klan had no influence outside Indiana and could not affect national politics.",
      "Both major parties officially endorsed the Klan's platform in 1924."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Nativism & conflict — Sacco and Vanzetti",
     "stem": "After Italian immigrant anarchists Sacco and Vanzetti were executed in 1927, protests erupted in Europe and Latin America. Which conclusion about their trial is best supported?",
     "correct": "The case became an international symbol of nativist and political injustice, not merely a local murder trial.",
     "distractors": [
      "The executions ended the Red Scare by proving that radicals had no support abroad.",
      "The protests showed that courts in Massachusetts had granted the defendants a new trial.",
      "The international reaction proved that the ballistic evidence was forged."
     ],
     "why": "Worldwide protests indicate the case was read as a political and nativist cause. The ended-the-Red-Scare option misreads foreign anger as domestic calm; the new-trial option invents a legal outcome.",
     "n": 35,
     "options": [
      "The case became an international symbol of nativist and political injustice, not merely a local murder trial.",
      "The protests showed that courts in Massachusetts had granted the defendants a new trial.",
      "The executions ended the Red Scare by proving that radicals had no support abroad.",
      "The international reaction proved that the ballistic evidence was forged."
     ],
     "answer": "A"
    },
    {
     "course": "US History",
     "unit": "Prohibition — Volstead Act threshold",
     "stem": "The Volstead Act defined 'intoxicating' liquor as more than 0.5 percent alcohol by volume. A brewer markets 'near beer' at 0.4 percent. Which conclusion best follows?",
     "correct": "The product was legal under the federal definition, though drys argued that near beer encouraged a taste for alcohol.",
     "distractors": [
      "The product was illegal because the Volstead Act banned all beer and wine without exception.",
      "The product was legal only if a doctor wrote a prescription for medicinal alcohol.",
      "The product was illegal because any beverage made in a brewery violated Prohibition."
     ],
     "why": "Applying the 0.5 percent rule, 0.4 percent near beer fell below the threshold. The banned-all-beer option ignores the threshold; the prescription option confuses near beer with medicinal alcohol loopholes.",
     "n": 36,
     "options": [
      "The product was legal only if a doctor wrote a prescription for medicinal alcohol.",
      "The product was illegal because any beverage made in a brewery violated Prohibition.",
      "The product was illegal because the Volstead Act banned all beer and wine without exception.",
      "The product was legal under the federal definition, though drys argued that near beer encouraged a taste for alcohol."
     ],
     "answer": "D"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal — FHA and redlining",
     "stem": "The Federal Housing Administration in the 1930s insured long-term home mortgages but advised appraisers to mark Black and mixed neighborhoods as risky 'red' areas. Which conclusion about New Deal housing policy is best supported?",
     "correct": "It expanded homeownership for many while institutionalizing racial discrimination in mortgage lending.",
     "distractors": [
      "It banned racial segregation in housing by refusing to insure any segregated neighborhood.",
      "It helped only renters, because the federal government did not insure home mortgages.",
      "It was designed mainly to rescue failing banks rather than to affect home buying."
     ],
     "why": "FHA insurance widened access, but its appraisal maps entrenched redlining. The banned-segregation option reverses the maps; the renters-only option ignores mortgage insurance.",
     "n": 37,
     "options": [
      "It banned racial segregation in housing by refusing to insure any segregated neighborhood.",
      "It expanded homeownership for many while institutionalizing racial discrimination in mortgage lending.",
      "It was designed mainly to rescue failing banks rather than to affect home buying.",
      "It helped only renters, because the federal government did not insure home mortgages."
     ],
     "answer": "B"
    },
    {
     "course": "US History",
     "unit": "Depression & Dust Bowl — shelterbelt",
     "stem": "In 1935 the federal government began planting a 'shelterbelt' of trees from Texas to North Dakota. Which problem did it target, and what limited its immediate effect?",
     "correct": "Wind erosion of Dust Bowl soil; the trees took years to mature and could not stop the next storms.",
     "distractors": [
      "Urban overcrowding; the trees were meant to create new suburbs for Dust Bowl migrants.",
      "River flooding; the trees were dams that could hold back spring floods immediately.",
      "Bank failures; the trees were planted as collateral for new farm mortgages."
     ],
     "why": "Shelterbelts were windbreaks against soil blowing, but trees mature slowly. The flooding and bank options confuse the program with dams or finance; the suburbs option misreads a rural conservation project.",
     "n": 38,
     "options": [
      "River flooding; the trees were dams that could hold back spring floods immediately.",
      "Bank failures; the trees were planted as collateral for new farm mortgages.",
      "Wind erosion of Dust Bowl soil; the trees took years to mature and could not stop the next storms.",
      "Urban overcrowding; the trees were meant to create new suburbs for Dust Bowl migrants."
     ],
     "answer": "C"
    },
    {
     "course": "US History",
     "unit": "Depression & New Deal — Fair Labor Standards Act",
     "stem": "The Fair Labor Standards Act of 1938 set a minimum wage and maximum hours and restricted child labor. In 1939 a covered factory employs 14-year-olds and pays below the minimum. Which conclusion best follows?",
     "correct": "The factory's practices violated federal law for covered manufacturing work.",
     "distractors": [
      "The factory was acting legally because the FLSA left wage and child-labor rules to the states.",
      "The factory was acting legally because the FLSA applied only to farm workers.",
      "The factory was acting legally because 14-year-olds could work unlimited hours in factories."
     ],
     "why": "The FLSA set federal minimum-wage and child-labor standards for covered firms. The states-only and farm-workers options reverse its scope; the unlimited-hours option ignores child-labor limits.",
     "n": 39,
     "options": [
      "The factory was acting legally because the FLSA left wage and child-labor rules to the states.",
      "The factory was acting legally because the FLSA applied only to farm workers.",
      "The factory was acting legally because 14-year-olds could work unlimited hours in factories.",
      "The factory's practices violated federal law for covered manufacturing work."
     ],
     "answer": "D"
    }
   ]
  }
 ]
};
