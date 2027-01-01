// Offline fallback for the AP Bio 3.5 — Cellular Respiration deck.
// Live set: https://royceai.com/tutor/drill/bio35.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "bio35",
 "title": "AP Bio 3.5 — Cellular Respiration",
 "generated": "2026-12-31",
 "source": "PoseKnows Biology, '3.5 Cellular Respiration' (updated 2025-2026), video id 1iYUXH9R1fM, 21:17, captions transcribed 2026-12-31 -> state/carter-notes/apbio-3.5-cellular-respiration-video.md; one set, 33 items, 3.5 scope only.",
 "courses": [
  "AP Biology"
 ],
 "sets": [
  {
   "set": 1,
   "generated": "2026-12-31",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "ATP yield by stage",
     "stem": "A cell respires one glucose molecule completely. ATP yield by stage: glycolysis 2; Krebs cycle 2; electron transport chain 32. Which conclusion is best supported by these data?",
     "correct": "The electron transport chain yields far more ATP than glycolysis alone.",
     "distractors": [
      "Glycolysis yields far more ATP than the Krebs cycle and chain combined.",
      "The Krebs cycle yields far more ATP than glycolysis and chain combined.",
      "The transport chain and glycolysis together yield less than Krebs alone."
     ],
     "why": "The data show 32 of the roughly 36 ATP coming from the electron transport chain, so oxidative phosphorylation dwarfs the 2 ATP from glycolysis; the distractors misassign the largest yield to glycolysis or the Krebs cycle or reverse the comparison.",
     "n": 1,
     "options": [
      "The electron transport chain yields far more ATP than glycolysis alone.",
      "The Krebs cycle yields far more ATP than glycolysis and chain combined.",
      "Glycolysis yields far more ATP than the Krebs cycle and chain combined.",
      "The transport chain and glycolysis together yield less than Krebs alone."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Krebs cycle location",
     "stem": "A cell is gently broken open and its components separated. CO2 release from added pyruvate occurs only in the fraction containing mitochondrial matrix; no CO2 is released by cytosol, inner membrane, or intermembrane space fractions. Which conclusion is best supported?",
     "correct": "Krebs cycle reactions occur in the mitochondrial matrix.",
     "distractors": [
      "Glycolysis reactions take place inside the cell's mitochondrial matrix.",
      "The electron transport chain reactions occur in the cytosol.",
      "The Krebs cycle reactions occur in the intermembrane space."
     ],
     "why": "CO2 release appears only with the matrix fraction, matching the Krebs cycle's location inside the inner membrane; the distractors place glycolysis or the chain in the matrix, put the chain in the cytosol, or put the Krebs cycle in the intermembrane space.",
     "n": 2,
     "options": [
      "The electron transport chain reactions occur in the cytosol.",
      "Krebs cycle reactions occur in the mitochondrial matrix.",
      "The Krebs cycle reactions occur in the intermembrane space.",
      "Glycolysis reactions take place inside the cell's mitochondrial matrix."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Anaerobic yeast",
     "stem": "Yeast in a sealed flask with glucose has no detectable O2, accumulates ethanol, releases CO2, and makes only 2 ATP per glucose. Which conclusion is best supported?",
     "correct": "Without oxygen, cells rely only on glycolysis and fermentation.",
     "distractors": [
      "Without oxygen, cells run the Krebs cycle to make ATP.",
      "Without oxygen, cells keep the electron transport chain running.",
      "Without oxygen, fermentation raises the yield to thirty ATP."
     ],
     "why": "No oxygen plus ethanol and only 2 ATP per glucose is the signature of fermentation, which lets glycolysis continue without oxygen; the distractors wrongly keep the Krebs cycle or chain running anaerobically or inflate the fermentation yield.",
     "n": 3,
     "options": [
      "Without oxygen, cells keep the electron transport chain running.",
      "Without oxygen, cells run the Krebs cycle to make ATP.",
      "Without oxygen, cells rely only on glycolysis and fermentation.",
      "Without oxygen, fermentation raises the yield to thirty ATP."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "ATP synthase block",
     "stem": "An isolated mitochondrion is supplied with NADH and O2 plus a drug that blocks ATP synthase. The pH of the intermembrane space drops sharply, ATP synthesis stops, and O2 consumption soon stops. Which conclusion fits these results?",
     "correct": "Blocking ATP synthase traps protons in the intermembrane space, halting ATP production.",
     "distractors": [
      "Blocking ATP synthase always traps protons in the matrix, halting ATP production.",
      "Blocking ATP synthase traps all electrons in the intermembrane space, halting ATP production.",
      "Blocking ATP synthase traps all oxygen in the matrix, halting ATP production."
     ],
     "why": "The pH drop means protons piled up in the intermembrane space because they cannot re-enter through blocked ATP synthase; the matrix distractor reverses the gradient, while oxygen and electrons are not the gradient's stored particles.",
     "n": 4,
     "options": [
      "Blocking ATP synthase traps all electrons in the intermembrane space, halting ATP production.",
      "Blocking ATP synthase traps all oxygen in the matrix, halting ATP production.",
      "Blocking ATP synthase always traps protons in the matrix, halting ATP production.",
      "Blocking ATP synthase traps protons in the intermembrane space, halting ATP production."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Prokaryote ETC location",
     "stem": "In an aerobic bacterium, electron transport and ATP synthase activity appear only in the plasma membrane fraction. In a eukaryote, the same activities appear only in the inner mitochondrial membrane fraction. Which conclusion is best supported?",
     "correct": "Aerobic prokaryotes carry out oxidative phosphorylation on their plasma membrane.",
     "distractors": [
      "Eukaryotes carry out oxidative phosphorylation on their own plasma membrane.",
      "Aerobic prokaryotes run the Krebs cycle on the plasma membrane.",
      "Aerobic prokaryotes lack electron transport chains and rely only on fermentation."
     ],
     "why": "Fractionation shows electron transport and ATP synthase activity at the bacterial plasma membrane, so oxidative phosphorylation is membrane-bound in prokaryotes too; the distractors move it to the eukaryotic surface, mislocate the Krebs cycle, or deny the bacterial chain.",
     "n": 5,
     "options": [
      "Aerobic prokaryotes carry out oxidative phosphorylation on their plasma membrane.",
      "Aerobic prokaryotes run the Krebs cycle on the plasma membrane.",
      "Eukaryotes carry out oxidative phosphorylation on their own plasma membrane.",
      "Aerobic prokaryotes lack electron transport chains and rely only on fermentation."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Oxygen as terminal acceptor",
     "stem": "A mitochondrion is given 18O-labeled O2 along with NADH and ADP. After the chain runs, most of the label appears in water, not in CO2 or ATP. Which conclusion is best supported?",
     "correct": "Oxygen accepts the spent electrons and protons at the chain's end, forming water.",
     "distractors": [
      "Oxygen donates the electrons that start the transport chain and later becomes water.",
      "Oxygen accepts the spent electrons and is converted into carbon dioxide and ATP.",
      "NADH accepts all the spent electrons and is converted into water inside the matrix."
     ],
     "why": "Labeled O2 ending up in water shows oxygen is the terminal electron acceptor that combines with spent electrons and H+; the distractors make oxygen an electron donor, send the label into CO2 and ATP, or cast NADH as the acceptor.",
     "n": 6,
     "options": [
      "Oxygen donates the electrons that start the transport chain and later becomes water.",
      "Oxygen accepts the spent electrons and protons at the chain's end, forming water.",
      "NADH accepts all the spent electrons and is converted into water inside the matrix.",
      "Oxygen accepts the spent electrons and is converted into carbon dioxide and ATP."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "CO2 source",
     "stem": "In an experiment, 14C-labeled glucose yields 14CO2 only after pyruvate enters the mitochondrial matrix; inhibiting Krebs cycle enzymes stops the release, and the electron transport chain alone releases none. Which conclusion is best supported?",
     "correct": "The Krebs cycle releases the carbon dioxide exhaled from the glucose.",
     "distractors": [
      "Electron transport chain reactions release all the carbon dioxide exhaled from glucose.",
      "Glycolysis in the cytosol releases the carbon dioxide exhaled from glucose.",
      "Fermentation without oxygen releases all the carbon dioxide exhaled from glucose."
     ],
     "why": "CO2 appears only after pyruvate enters the matrix and Krebs enzymes act, so the cycle releases the respired carbon; the distractors place CO2 release in the electron transport chain, glycolysis, or fermentation.",
     "n": 7,
     "options": [
      "Fermentation without oxygen releases all the carbon dioxide exhaled from glucose.",
      "Glycolysis in the cytosol releases the carbon dioxide exhaled from glucose.",
      "The Krebs cycle releases the carbon dioxide exhaled from the glucose.",
      "Electron transport chain reactions release all the carbon dioxide exhaled from glucose."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Cristae surface area",
     "stem": "Three muscle cell samples differ in inner mitochondrial membrane folding: low, moderate, and extensive. Their ETC ATP production rates are 10, 24, and 36 units. Which conclusion is best supported?",
     "correct": "Extensive inner membrane folding supports a higher rate of ATP synthesis.",
     "distractors": [
      "Extensive inner membrane folding greatly lowers the cell's rate of ATP synthesis.",
      "Extensive inner matrix folding supports a higher rate of ATP synthesis.",
      "Extensive outer membrane folding supports a higher rate of ATP synthesis."
     ],
     "why": "The data pair more inner membrane folding with a faster ATP production rate, consistent with cristae increasing the surface area holding electron transport proteins; the distractors reverse the trend or attribute it to the matrix or outer membrane.",
     "n": 8,
     "options": [
      "Extensive outer membrane folding supports a higher rate of ATP synthesis.",
      "Extensive inner matrix folding supports a higher rate of ATP synthesis.",
      "Extensive inner membrane folding greatly lowers the cell's rate of ATP synthesis.",
      "Extensive inner membrane folding supports a higher rate of ATP synthesis."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Lactate fermentation",
     "stem": "During a sprint, a muscle's O2 supply falls, lactate rises sharply, and ATP per glucose drops from 32 to 2. At rest, lactate is low and ATP per glucose is 32. Which conclusion is best supported?",
     "correct": "With too little oxygen, muscle relies on glycolysis and lactate formation.",
     "distractors": [
      "With too little oxygen, muscle runs the Krebs cycle and transport chain.",
      "With too little oxygen, muscle makes thirty ATP per glucose by fermentation.",
      "With too little oxygen, muscle stops making ATP and accumulates pyruvate only."
     ],
     "why": "Low oxygen, rising lactate, and a 2-ATP yield are the signature of lactate fermentation in muscle; the distractors wrongly keep the Krebs cycle and chain running without oxygen, inflate fermentation's yield, or deny ATP production entirely.",
     "n": 9,
     "options": [
      "With too little oxygen, muscle relies on glycolysis and lactate formation.",
      "With too little oxygen, muscle makes thirty ATP per glucose by fermentation.",
      "With too little oxygen, muscle runs the Krebs cycle and transport chain.",
      "With too little oxygen, muscle stops making ATP and accumulates pyruvate only."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Heat from ETC",
     "stem": "In brown fat of a hibernating mammal, oxygen consumption and heat output rise sharply during arousal, but ATP production rises very little; the tissue is packed with mitochondria. Which conclusion is best supported?",
     "correct": "The electron transport chain can release stored energy as heat instead of ATP.",
     "distractors": [
      "The electron transport chain can release stored energy only as ATP in mitochondria.",
      "Glycolysis in the cytosol can release stored energy as heat instead of ATP.",
      "The Krebs cycle can also release stored energy mainly as heat instead of ATP."
     ],
     "why": "High oxygen use with heat but little ATP points to the electron transport chain dissipating its gradient as heat, a known role in endotherms; the distractors deny heat release or attribute it to glycolysis or the Krebs cycle.",
     "n": 10,
     "options": [
      "The electron transport chain can release stored energy only as ATP in mitochondria.",
      "The electron transport chain can release stored energy as heat instead of ATP.",
      "The Krebs cycle can also release stored energy mainly as heat instead of ATP.",
      "Glycolysis in the cytosol can release stored energy as heat instead of ATP."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Electron carriers",
     "stem": "Isolated mitochondria are given O2 and ADP plus one of several additives. With NADH or FADH2, ATP is made and O2 is consumed. With neither carrier, O2 is still present but no ATP is made. Which conclusion is best supported?",
     "correct": "Electron carriers such as NADH and FADH2 are needed to feed the chain.",
     "distractors": [
      "Oxygen alone is enough to drive ATP synthesis through the entire electron transport chain.",
      "Electron carriers such as NADH and FADH2 are needed to accept oxygen's electrons.",
      "ATP synthase alone is enough to make ATP without any proton gradient present."
     ],
     "why": "ATP appears only when NADH or FADH2 is supplied, showing these carriers deliver the electrons that power proton pumping; the distractors make oxygen sufficient alone, reverse the carriers' role, or ignore the need for a proton gradient.",
     "n": 11,
     "options": [
      "Oxygen alone is enough to drive ATP synthesis through the entire electron transport chain.",
      "ATP synthase alone is enough to make ATP without any proton gradient present.",
      "Electron carriers such as NADH and FADH2 are needed to feed the chain.",
      "Electron carriers such as NADH and FADH2 are needed to accept oxygen's electrons."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Respiration Definition",
     "stem": "A newly discovered microbe has no mitochondria and lives without oxygen, yet it converts glucose into ATP using a series of enzyme-mediated reactions. Which conclusion about cellular respiration is best supported?",
     "correct": "It is cellular respiration in all life forms.",
     "distractors": [
      "It is not respiration when mitochondria are absent.",
      "It is only possible in oxygen-rich living environments.",
      "It is a form of photosynthesis using glucose."
     ],
     "why": "The video defines cellular respiration as enzyme-mediated ATP synthesis from macromolecules in all life; lacking mitochondria or O2 does not exclude it. The wrong options treat mitochondria or oxygen as universal requirements.",
     "n": 12,
     "options": [
      "It is only possible in oxygen-rich living environments.",
      "It is not respiration when mitochondria are absent.",
      "It is a form of photosynthesis using glucose.",
      "It is cellular respiration in all life forms."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Mitochondrial Origin",
     "stem": "A mitochondrion has a smooth outer membrane and a highly folded inner membrane. Which evolutionary origin for this organelle is consistent with the video's account?",
     "correct": "A free-living aerobic prokaryote swallowed by another cell.",
     "distractors": [
      "An infolding of the cell's Golgi membrane system.",
      "A chloroplast that lost pigments and photosynthetic role.",
      "A virus that entered the cell and became enclosed."
     ],
     "why": "The mitochondrion is described as a swallowed free-living aerobic prokaryote; its smooth outer membrane and folded inner membrane fit that origin. The wrong options invoke Golgi infolding, chloroplast loss, or viral enclosure, none in the account.",
     "n": 13,
     "options": [
      "A free-living aerobic prokaryote swallowed by another cell.",
      "A virus that entered the cell and became enclosed.",
      "A chloroplast that lost pigments and photosynthetic role.",
      "An infolding of the cell's Golgi membrane system."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Redox Vocabulary",
     "stem": "In a respiring cell, an enzyme transfers electrons from a glucose-derived intermediate to NAD+, forming NADH. Which statement correctly applies OIL RIG to this step?",
     "correct": "NAD+ was reduced because it gained an electron.",
     "distractors": [
      "NAD+ was oxidized because it gained an electron.",
      "NAD+ was reduced because it lost an electron.",
      "NAD+ was oxidized because it lost an electron."
     ],
     "why": "OIL RIG says reduction is gaining an electron, so NAD+ becoming NADH is reduction. The distractors swap reduction and oxidation or electron gain and loss, the common OIL RIG reversal error.",
     "n": 14,
     "options": [
      "NAD+ was reduced because it lost an electron.",
      "NAD+ was reduced because it gained an electron.",
      "NAD+ was oxidized because it lost an electron.",
      "NAD+ was oxidized because it gained an electron."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Electron Carriers",
     "stem": "NADH and FADH2 produced during glycolysis and the Krebs cycle arrive at the inner mitochondrial membrane. Which role do they play there?",
     "correct": "They donate electrons as reducing agents and become oxidized.",
     "distractors": [
      "They accept electrons as oxidizing agents and become reduced.",
      "They accept terminal electrons and combine with oxygen gas.",
      "They phosphorylate ADP directly by using their stored electrons."
     ],
     "why": "NADH and FADH2 are reducing agents: they donate electrons to inner-membrane proteins and are oxidized. The distractors confuse them with oxidizing agents, terminal oxygen, or ATP synthase.",
     "n": 15,
     "options": [
      "They phosphorylate ADP directly by using their stored electrons.",
      "They accept electrons as oxidizing agents and become reduced.",
      "They donate electrons as reducing agents and become oxidized.",
      "They accept terminal electrons and combine with oxygen gas."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Carrier Origins",
     "stem": "In a respiring cell supplied with glucose and oxygen, the electron transport chain receives a steady supply of NADH and FADH2. Which processes mainly produced these carriers?",
     "correct": "Glycolysis and the Krebs cycle.",
     "distractors": [
      "Krebs cycle and ATP synthase.",
      "Glycolysis and the fermentation pathway.",
      "Oxidative phosphorylation and the fermentation pathway."
     ],
     "why": "The video states NADH and FADH2 are made mainly by glycolysis and the Krebs cycle; the ETC consumes them. ATP synthase and oxidative phosphorylation use the carriers rather than produce them, and fermentation is not their main source.",
     "n": 16,
     "options": [
      "Krebs cycle and ATP synthase.",
      "Oxidative phosphorylation and the fermentation pathway.",
      "Glycolysis and the fermentation pathway.",
      "Glycolysis and the Krebs cycle."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Glycolysis Location",
     "stem": "A cell's mitochondria are poisoned, but in the cytosol one glucose still yields 2 pyruvate, 2 ATP, and 2 NADH without oxygen. Which phase of respiration is functioning?",
     "correct": "Glycolysis, which occurs outside the mitochondrion.",
     "distractors": [
      "Krebs cycle, occurring in the matrix.",
      "Electron transport chain, on inner membrane.",
      "Oxidative phosphorylation, occurring in the matrix."
     ],
     "why": "Glycolysis is the cytosol phase and needs no oxygen, yielding 2 pyruvate, 2 ATP, and 2 NADH per glucose. The wrong options name mitochondrial phases that would be blocked when mitochondria are poisoned.",
     "n": 17,
     "options": [
      "Glycolysis, which occurs outside the mitochondrion.",
      "Oxidative phosphorylation, occurring in the matrix.",
      "Electron transport chain, on inner membrane.",
      "Krebs cycle, occurring in the matrix."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Krebs Cycle Yield",
     "stem": "A student says the Krebs cycle is a poor ATP source because it makes only 2 ATP per glucose, but it also makes 6 NADH and 2 FADH2. Which response best uses these carrier yields?",
     "correct": "Those carriers drive the ETC, which makes most ATP.",
     "distractors": [
      "Those carriers act as terminal acceptors and form water.",
      "Those carriers are used in glycolysis to split glucose.",
      "Those carriers directly phosphorylate ADP into many ATP molecules."
     ],
     "why": "Krebs makes few ATP directly but supplies NADH and FADH2 to the ETC, where oxidative phosphorylation yields 30+ ATP per glucose. The distractors make carriers terminal acceptors, glycolysis reactants, or ATP synthase.",
     "n": 18,
     "options": [
      "Those carriers act as terminal acceptors and form water.",
      "Those carriers drive the ETC, which makes most ATP.",
      "Those carriers directly phosphorylate ADP into many ATP molecules.",
      "Those carriers are used in glycolysis to split glucose."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Pyruvate Entry",
     "stem": "Pyruvate is added to isolated mitochondria. The Krebs cycle begins only when oxygen is also supplied. Which statement best explains this observation?",
     "correct": "Pyruvate enters the Krebs cycle only when oxygen is present.",
     "distractors": [
      "Pyruvate is converted to ethanol in the matrix without oxygen.",
      "The Krebs cycle uses oxygen directly as its electron donor.",
      "Glycolysis requires oxygen before it can produce any pyruvate molecules."
     ],
     "why": "The video says pyruvate enters the Krebs cycle when oxygen is present; without oxygen the cycle does not run. Wrong options place ethanol in the matrix, make oxygen an electron donor, or make glycolysis oxygen-dependent.",
     "n": 19,
     "options": [
      "Glycolysis requires oxygen before it can produce any pyruvate molecules.",
      "The Krebs cycle uses oxygen directly as its electron donor.",
      "Pyruvate enters the Krebs cycle only when oxygen is present.",
      "Pyruvate is converted to ethanol in the matrix without oxygen."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Proton Pumping",
     "stem": "In a respiring mitochondrion, electrons move from NADH through proteins of the inner membrane, and protons accumulate in the intermembrane space. What directly provides energy for that proton movement?",
     "correct": "Energy released as electrons pass along the chain.",
     "distractors": [
      "ATP hydrolysis by ATP synthase in the membrane.",
      "Proton flow back through ATP synthase to matrix.",
      "Splitting of oxygen to form water in matrix."
     ],
     "why": "The ETC uses energy released by electron transfer to pump protons from the matrix into the intermembrane space. ATP hydrolysis and backflow through ATP synthase consume the gradient, and oxygen accepts electrons rather than powering the pumps.",
     "n": 20,
     "options": [
      "Splitting of oxygen to form water in matrix.",
      "ATP hydrolysis by ATP synthase in the membrane.",
      "Proton flow back through ATP synthase to matrix.",
      "Energy released as electrons pass along the chain."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "ATP Synthase Route",
     "stem": "After being pumped from the matrix, a proton is in the intermembrane space. To drive ATP synthesis, which route must it take next?",
     "correct": "Through ATP synthase back into the matrix.",
     "distractors": [
      "Through ATP synthase into the intermembrane space.",
      "Through an ETC protein back into the matrix.",
      "Through the outer membrane into the cytosol."
     ],
     "why": "Protons flow down their gradient through ATP synthase from the intermembrane space back into the matrix, driving ADP phosphorylation. The wrong routes reverse the direction, use an ETC protein, or exit through the outer membrane.",
     "n": 21,
     "options": [
      "Through ATP synthase back into the matrix.",
      "Through the outer membrane into the cytosol.",
      "Through ATP synthase into the intermembrane space.",
      "Through an ETC protein back into the matrix."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Oxidative Phosphorylation",
     "stem": "In a respiring mitochondrion, NADH is oxidized, electrons travel to O2, and ATP synthase uses the proton gradient to make ATP. Which term best names this ATP-producing process?",
     "correct": "Oxidative phosphorylation on the inner membrane.",
     "distractors": [
      "Glycolysis occurring in the cytosol fluid.",
      "Fermentation occurring in the cytosol fluid.",
      "Krebs cycle occurring in matrix fluid."
     ],
     "why": "ATP production driven by electron transport to O2 and the proton gradient is oxidative phosphorylation. Glycolysis and fermentation occur in the cytosol, and the Krebs cycle occurs in the matrix and makes little ATP directly.",
     "n": 22,
     "options": [
      "Glycolysis occurring in the cytosol fluid.",
      "Oxidative phosphorylation on the inner membrane.",
      "Fermentation occurring in the cytosol fluid.",
      "Krebs cycle occurring in matrix fluid."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A student argues that the electron transport chain must run in the mitochondrial matrix because NADH and FADH2 are delivered there. Which correction is best supported by the video?",
     "correct": "inner folded membrane of the mitochondrion",
     "distractors": [
      "fluid matrix inside the inner membrane",
      "smooth outer membrane covering the organelle",
      "space between the two mitochondrial membranes"
     ],
     "why": "ETC proteins sit on the highly folded inner membrane, while the matrix houses the Krebs cycle that supplies carriers; the matrix distractor confuses carrier production with electron transport.",
     "n": 23,
     "options": [
      "smooth outer membrane covering the organelle",
      "fluid matrix inside the inner membrane",
      "inner folded membrane of the mitochondrion",
      "space between the two mitochondrial membranes"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A respiring cell is suddenly deprived of oxygen. Which event most directly explains why the electron transport chain stops?",
     "correct": "O2 can no longer accept spent electrons, so carriers stay reduced",
     "distractors": [
      "O2 can no longer donate electrons, so the chain lacks input",
      "NADH becomes the terminal acceptor, so electrons stop arriving at proteins",
      "Protons stop moving into the matrix, so ATP synthase reverses direction"
     ],
     "why": "O2 is the terminal electron acceptor; without it electrons back up and NADH/FADH2 remain reduced. The distractors promote O2 as donor, NADH as acceptor, or reversed proton flow.",
     "n": 24,
     "options": [
      "Protons stop moving into the matrix, so ATP synthase reverses direction",
      "NADH becomes the terminal acceptor, so electrons stop arriving at proteins",
      "O2 can no longer donate electrons, so the chain lacks input",
      "O2 can no longer accept spent electrons, so carriers stay reduced"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A drug makes the inner mitochondrial membrane freely permeable to protons while electron transport continues. What is the most likely result?",
     "correct": "The proton gradient collapses and ATP synthesis falls.",
     "distractors": [
      "The proton gradient strengthens and ATP synthesis rises.",
      "Electron transport stops because protons cannot be pumped.",
      "Glycolysis stops because oxygen is no longer accepted."
     ],
     "why": "A proton leak dissipates the gradient ATP synthase depends on, lowering ATP synthesis; the strengthening distractor wrongly treats more proton movement as more ATP.",
     "n": 25,
     "options": [
      "The proton gradient collapses and ATP synthesis falls.",
      "Glycolysis stops because oxygen is no longer accepted.",
      "Electron transport stops because protons cannot be pumped.",
      "The proton gradient strengthens and ATP synthesis rises."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A small polar molecule crosses the smooth outer mitochondrial membrane. Before it crosses the inner membrane, in which compartment is it located?",
     "correct": "the intermembrane space between the two membranes",
     "distractors": [
      "the mitochondrial matrix inside the inner membrane",
      "the cytosol that lies outside the mitochondrion",
      "the outer membrane surface facing the cytosol"
     ],
     "why": "Crossing the smooth outer membrane places the molecule in the intermembrane space; the matrix lies inside the inner membrane, not just outside it.",
     "n": 26,
     "options": [
      "the mitochondrial matrix inside the inner membrane",
      "the intermembrane space between the two membranes",
      "the cytosol that lies outside the mitochondrion",
      "the outer membrane surface facing the cytosol"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "Bacteria in yogurt and kimchi and yeast in a sealed brewery both rely on fermentation. Which product pair is expected?",
     "correct": "lactate from the bacteria and ethanol from the yeast",
     "distractors": [
      "ethanol from the bacteria and lactate from the yeast",
      "lactate from both the bacteria and the yeast cells",
      "ethanol from both the bacteria and the yeast cells"
     ],
     "why": "Fermentation produces lactate in yogurt/kimchi bacteria and ethanol in yeast; the distractors swap or merge the products, reflecting a mistaken assumption that all fermentation yields the same compound.",
     "n": 27,
     "options": [
      "ethanol from the bacteria and lactate from the yeast",
      "ethanol from both the bacteria and the yeast cells",
      "lactate from the bacteria and ethanol from the yeast",
      "lactate from both the bacteria and the yeast cells"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "During electron transport in a respiring mitochondrion, which statement correctly applies oxidation and reduction to the main reactants?",
     "correct": "NADH is oxidized and O2 is reduced.",
     "distractors": [
      "NADH is reduced and O2 is oxidized.",
      "NADH is oxidized and O2 is oxidized.",
      "NADH is reduced and O2 is reduced."
     ],
     "why": "NADH loses electrons (oxidation) as it drops them at proteins, while O2 gains electrons and H+ to form water (reduction). The reversed option mistakes OIL RIG.",
     "n": 28,
     "options": [
      "NADH is reduced and O2 is oxidized.",
      "NADH is reduced and O2 is reduced.",
      "NADH is oxidized and O2 is oxidized.",
      "NADH is oxidized and O2 is reduced."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A student says cellular respiration is simply breathing in animals. Which statement best corrects this misconception?",
     "correct": "It is enzyme-mediated ATP synthesis from macromolecules in all life.",
     "distractors": [
      "It is oxygen uptake by lungs in animals and plants",
      "It is ATP synthesis inside the mitochondria of eukaryotes only",
      "It is fermentation making ethanol in microbes and yeast only"
     ],
     "why": "The video defines cellular respiration as enzyme-mediated ATP synthesis from macromolecules in all forms of life; the distractors restrict it to animals, mitochondria, or fermentation.",
     "n": 29,
     "options": [
      "It is enzyme-mediated ATP synthesis from macromolecules in all life.",
      "It is oxygen uptake by lungs in animals and plants",
      "It is fermentation making ethanol in microbes and yeast only",
      "It is ATP synthesis inside the mitochondria of eukaryotes only"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A student claims the electron transport chain releases CO2 because it consumes O2. Which statement correctly describes where CO2 and water arise?",
     "correct": "CO2 leaves the Krebs cycle; water forms in the ETC",
     "distractors": [
      "CO2 leaves the ETC; water forms in the Krebs cycle",
      "CO2 leaves glycolysis; water forms in the inner mitochondrial matrix",
      "CO2 leaves the ETC; water forms in the cell cytosol"
     ],
     "why": "CO2 is released by the Krebs cycle in the matrix, while O2 is reduced to water at the end of the electron transport chain; the distractors place CO2 release in the ETC or glycolysis.",
     "n": 30,
     "options": [
      "CO2 leaves the ETC; water forms in the cell cytosol",
      "CO2 leaves the Krebs cycle; water forms in the ETC",
      "CO2 leaves glycolysis; water forms in the inner mitochondrial matrix",
      "CO2 leaves the ETC; water forms in the Krebs cycle"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A drug stops electron flow through the ETC proteins after the Krebs cycle has already produced carriers. What is the most direct consequence?",
     "correct": "NADH and FADH2 accumulate because they cannot be oxidized",
     "distractors": [
      "Pyruvate and glucose accumulate because the Krebs cycle stalls",
      "O2 and water accumulate because the chain has stopped",
      "CO2 and ATP accumulate because rapid fermentation now begins"
     ],
     "why": "If electron flow is blocked, NADH and FADH2 cannot be oxidized at the chain, so they accumulate and the proton gradient falls; the Krebs-stall distractor misplaces the block.",
     "n": 31,
     "options": [
      "Pyruvate and glucose accumulate because the Krebs cycle stalls",
      "O2 and water accumulate because the chain has stopped",
      "NADH and FADH2 accumulate because they cannot be oxidized",
      "CO2 and ATP accumulate because rapid fermentation now begins"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "A student says ATP synthase creates the proton gradient used to make ATP. Which correction is best?",
     "correct": "The ETC builds the proton gradient; ATP synthase uses it.",
     "distractors": [
      "ATP synthase builds the proton gradient; the ETC uses it.",
      "Glycolysis builds the proton gradient; the Krebs cycle uses it.",
      "The Krebs cycle builds the proton gradient; glycolysis uses it."
     ],
     "why": "Electron transport pumps protons to build the gradient, and ATP synthase lets protons flow back to phosphorylate ADP; the first distractor reverses those roles.",
     "n": 32,
     "options": [
      "The Krebs cycle builds the proton gradient; glycolysis uses it.",
      "Glycolysis builds the proton gradient; the Krebs cycle uses it.",
      "ATP synthase builds the proton gradient; the ETC uses it.",
      "The ETC builds the proton gradient; ATP synthase uses it."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular Respiration",
     "stem": "Cells are sealed in a chamber with glucose and oxygen and carry out cellular respiration completely. Which gas change should be observed?",
     "correct": "O2 decreases while CO2 increases.",
     "distractors": [
      "CO2 decreases while O2 increases.",
      "O2 and CO2 both decrease.",
      "O2 and CO2 both increase."
     ],
     "why": "Complete respiration consumes O2 as the terminal electron acceptor and releases CO2 from the Krebs cycle; the reverse-pair distractor reverses which gas is consumed and which is released.",
     "n": 33,
     "options": [
      "O2 decreases while CO2 increases.",
      "CO2 decreases while O2 increases.",
      "O2 and CO2 both decrease.",
      "O2 and CO2 both increase."
     ],
     "answer": "A"
    }
   ]
  }
 ],
 "questions": [
  {
   "course": "AP Biology",
   "unit": "ATP yield by stage",
   "stem": "A cell respires one glucose molecule completely. ATP yield by stage: glycolysis 2; Krebs cycle 2; electron transport chain 32. Which conclusion is best supported by these data?",
   "correct": "The electron transport chain yields far more ATP than glycolysis alone.",
   "distractors": [
    "Glycolysis yields far more ATP than the Krebs cycle and chain combined.",
    "The Krebs cycle yields far more ATP than glycolysis and chain combined.",
    "The transport chain and glycolysis together yield less than Krebs alone."
   ],
   "why": "The data show 32 of the roughly 36 ATP coming from the electron transport chain, so oxidative phosphorylation dwarfs the 2 ATP from glycolysis; the distractors misassign the largest yield to glycolysis or the Krebs cycle or reverse the comparison.",
   "n": 1,
   "options": [
    "The electron transport chain yields far more ATP than glycolysis alone.",
    "The Krebs cycle yields far more ATP than glycolysis and chain combined.",
    "Glycolysis yields far more ATP than the Krebs cycle and chain combined.",
    "The transport chain and glycolysis together yield less than Krebs alone."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Krebs cycle location",
   "stem": "A cell is gently broken open and its components separated. CO2 release from added pyruvate occurs only in the fraction containing mitochondrial matrix; no CO2 is released by cytosol, inner membrane, or intermembrane space fractions. Which conclusion is best supported?",
   "correct": "Krebs cycle reactions occur in the mitochondrial matrix.",
   "distractors": [
    "Glycolysis reactions take place inside the cell's mitochondrial matrix.",
    "The electron transport chain reactions occur in the cytosol.",
    "The Krebs cycle reactions occur in the intermembrane space."
   ],
   "why": "CO2 release appears only with the matrix fraction, matching the Krebs cycle's location inside the inner membrane; the distractors place glycolysis or the chain in the matrix, put the chain in the cytosol, or put the Krebs cycle in the intermembrane space.",
   "n": 2,
   "options": [
    "The electron transport chain reactions occur in the cytosol.",
    "Krebs cycle reactions occur in the mitochondrial matrix.",
    "The Krebs cycle reactions occur in the intermembrane space.",
    "Glycolysis reactions take place inside the cell's mitochondrial matrix."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Anaerobic yeast",
   "stem": "Yeast in a sealed flask with glucose has no detectable O2, accumulates ethanol, releases CO2, and makes only 2 ATP per glucose. Which conclusion is best supported?",
   "correct": "Without oxygen, cells rely only on glycolysis and fermentation.",
   "distractors": [
    "Without oxygen, cells run the Krebs cycle to make ATP.",
    "Without oxygen, cells keep the electron transport chain running.",
    "Without oxygen, fermentation raises the yield to thirty ATP."
   ],
   "why": "No oxygen plus ethanol and only 2 ATP per glucose is the signature of fermentation, which lets glycolysis continue without oxygen; the distractors wrongly keep the Krebs cycle or chain running anaerobically or inflate the fermentation yield.",
   "n": 3,
   "options": [
    "Without oxygen, cells keep the electron transport chain running.",
    "Without oxygen, cells run the Krebs cycle to make ATP.",
    "Without oxygen, cells rely only on glycolysis and fermentation.",
    "Without oxygen, fermentation raises the yield to thirty ATP."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "ATP synthase block",
   "stem": "An isolated mitochondrion is supplied with NADH and O2 plus a drug that blocks ATP synthase. The pH of the intermembrane space drops sharply, ATP synthesis stops, and O2 consumption soon stops. Which conclusion fits these results?",
   "correct": "Blocking ATP synthase traps protons in the intermembrane space, halting ATP production.",
   "distractors": [
    "Blocking ATP synthase always traps protons in the matrix, halting ATP production.",
    "Blocking ATP synthase traps all electrons in the intermembrane space, halting ATP production.",
    "Blocking ATP synthase traps all oxygen in the matrix, halting ATP production."
   ],
   "why": "The pH drop means protons piled up in the intermembrane space because they cannot re-enter through blocked ATP synthase; the matrix distractor reverses the gradient, while oxygen and electrons are not the gradient's stored particles.",
   "n": 4,
   "options": [
    "Blocking ATP synthase traps all electrons in the intermembrane space, halting ATP production.",
    "Blocking ATP synthase traps all oxygen in the matrix, halting ATP production.",
    "Blocking ATP synthase always traps protons in the matrix, halting ATP production.",
    "Blocking ATP synthase traps protons in the intermembrane space, halting ATP production."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Prokaryote ETC location",
   "stem": "In an aerobic bacterium, electron transport and ATP synthase activity appear only in the plasma membrane fraction. In a eukaryote, the same activities appear only in the inner mitochondrial membrane fraction. Which conclusion is best supported?",
   "correct": "Aerobic prokaryotes carry out oxidative phosphorylation on their plasma membrane.",
   "distractors": [
    "Eukaryotes carry out oxidative phosphorylation on their own plasma membrane.",
    "Aerobic prokaryotes run the Krebs cycle on the plasma membrane.",
    "Aerobic prokaryotes lack electron transport chains and rely only on fermentation."
   ],
   "why": "Fractionation shows electron transport and ATP synthase activity at the bacterial plasma membrane, so oxidative phosphorylation is membrane-bound in prokaryotes too; the distractors move it to the eukaryotic surface, mislocate the Krebs cycle, or deny the bacterial chain.",
   "n": 5,
   "options": [
    "Aerobic prokaryotes carry out oxidative phosphorylation on their plasma membrane.",
    "Aerobic prokaryotes run the Krebs cycle on the plasma membrane.",
    "Eukaryotes carry out oxidative phosphorylation on their own plasma membrane.",
    "Aerobic prokaryotes lack electron transport chains and rely only on fermentation."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Oxygen as terminal acceptor",
   "stem": "A mitochondrion is given 18O-labeled O2 along with NADH and ADP. After the chain runs, most of the label appears in water, not in CO2 or ATP. Which conclusion is best supported?",
   "correct": "Oxygen accepts the spent electrons and protons at the chain's end, forming water.",
   "distractors": [
    "Oxygen donates the electrons that start the transport chain and later becomes water.",
    "Oxygen accepts the spent electrons and is converted into carbon dioxide and ATP.",
    "NADH accepts all the spent electrons and is converted into water inside the matrix."
   ],
   "why": "Labeled O2 ending up in water shows oxygen is the terminal electron acceptor that combines with spent electrons and H+; the distractors make oxygen an electron donor, send the label into CO2 and ATP, or cast NADH as the acceptor.",
   "n": 6,
   "options": [
    "Oxygen donates the electrons that start the transport chain and later becomes water.",
    "Oxygen accepts the spent electrons and protons at the chain's end, forming water.",
    "NADH accepts all the spent electrons and is converted into water inside the matrix.",
    "Oxygen accepts the spent electrons and is converted into carbon dioxide and ATP."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "CO2 source",
   "stem": "In an experiment, 14C-labeled glucose yields 14CO2 only after pyruvate enters the mitochondrial matrix; inhibiting Krebs cycle enzymes stops the release, and the electron transport chain alone releases none. Which conclusion is best supported?",
   "correct": "The Krebs cycle releases the carbon dioxide exhaled from the glucose.",
   "distractors": [
    "Electron transport chain reactions release all the carbon dioxide exhaled from glucose.",
    "Glycolysis in the cytosol releases the carbon dioxide exhaled from glucose.",
    "Fermentation without oxygen releases all the carbon dioxide exhaled from glucose."
   ],
   "why": "CO2 appears only after pyruvate enters the matrix and Krebs enzymes act, so the cycle releases the respired carbon; the distractors place CO2 release in the electron transport chain, glycolysis, or fermentation.",
   "n": 7,
   "options": [
    "Fermentation without oxygen releases all the carbon dioxide exhaled from glucose.",
    "Glycolysis in the cytosol releases the carbon dioxide exhaled from glucose.",
    "The Krebs cycle releases the carbon dioxide exhaled from the glucose.",
    "Electron transport chain reactions release all the carbon dioxide exhaled from glucose."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Cristae surface area",
   "stem": "Three muscle cell samples differ in inner mitochondrial membrane folding: low, moderate, and extensive. Their ETC ATP production rates are 10, 24, and 36 units. Which conclusion is best supported?",
   "correct": "Extensive inner membrane folding supports a higher rate of ATP synthesis.",
   "distractors": [
    "Extensive inner membrane folding greatly lowers the cell's rate of ATP synthesis.",
    "Extensive inner matrix folding supports a higher rate of ATP synthesis.",
    "Extensive outer membrane folding supports a higher rate of ATP synthesis."
   ],
   "why": "The data pair more inner membrane folding with a faster ATP production rate, consistent with cristae increasing the surface area holding electron transport proteins; the distractors reverse the trend or attribute it to the matrix or outer membrane.",
   "n": 8,
   "options": [
    "Extensive outer membrane folding supports a higher rate of ATP synthesis.",
    "Extensive inner matrix folding supports a higher rate of ATP synthesis.",
    "Extensive inner membrane folding greatly lowers the cell's rate of ATP synthesis.",
    "Extensive inner membrane folding supports a higher rate of ATP synthesis."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Lactate fermentation",
   "stem": "During a sprint, a muscle's O2 supply falls, lactate rises sharply, and ATP per glucose drops from 32 to 2. At rest, lactate is low and ATP per glucose is 32. Which conclusion is best supported?",
   "correct": "With too little oxygen, muscle relies on glycolysis and lactate formation.",
   "distractors": [
    "With too little oxygen, muscle runs the Krebs cycle and transport chain.",
    "With too little oxygen, muscle makes thirty ATP per glucose by fermentation.",
    "With too little oxygen, muscle stops making ATP and accumulates pyruvate only."
   ],
   "why": "Low oxygen, rising lactate, and a 2-ATP yield are the signature of lactate fermentation in muscle; the distractors wrongly keep the Krebs cycle and chain running without oxygen, inflate fermentation's yield, or deny ATP production entirely.",
   "n": 9,
   "options": [
    "With too little oxygen, muscle relies on glycolysis and lactate formation.",
    "With too little oxygen, muscle makes thirty ATP per glucose by fermentation.",
    "With too little oxygen, muscle runs the Krebs cycle and transport chain.",
    "With too little oxygen, muscle stops making ATP and accumulates pyruvate only."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Heat from ETC",
   "stem": "In brown fat of a hibernating mammal, oxygen consumption and heat output rise sharply during arousal, but ATP production rises very little; the tissue is packed with mitochondria. Which conclusion is best supported?",
   "correct": "The electron transport chain can release stored energy as heat instead of ATP.",
   "distractors": [
    "The electron transport chain can release stored energy only as ATP in mitochondria.",
    "Glycolysis in the cytosol can release stored energy as heat instead of ATP.",
    "The Krebs cycle can also release stored energy mainly as heat instead of ATP."
   ],
   "why": "High oxygen use with heat but little ATP points to the electron transport chain dissipating its gradient as heat, a known role in endotherms; the distractors deny heat release or attribute it to glycolysis or the Krebs cycle.",
   "n": 10,
   "options": [
    "The electron transport chain can release stored energy only as ATP in mitochondria.",
    "The electron transport chain can release stored energy as heat instead of ATP.",
    "The Krebs cycle can also release stored energy mainly as heat instead of ATP.",
    "Glycolysis in the cytosol can release stored energy as heat instead of ATP."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Electron carriers",
   "stem": "Isolated mitochondria are given O2 and ADP plus one of several additives. With NADH or FADH2, ATP is made and O2 is consumed. With neither carrier, O2 is still present but no ATP is made. Which conclusion is best supported?",
   "correct": "Electron carriers such as NADH and FADH2 are needed to feed the chain.",
   "distractors": [
    "Oxygen alone is enough to drive ATP synthesis through the entire electron transport chain.",
    "Electron carriers such as NADH and FADH2 are needed to accept oxygen's electrons.",
    "ATP synthase alone is enough to make ATP without any proton gradient present."
   ],
   "why": "ATP appears only when NADH or FADH2 is supplied, showing these carriers deliver the electrons that power proton pumping; the distractors make oxygen sufficient alone, reverse the carriers' role, or ignore the need for a proton gradient.",
   "n": 11,
   "options": [
    "Oxygen alone is enough to drive ATP synthesis through the entire electron transport chain.",
    "ATP synthase alone is enough to make ATP without any proton gradient present.",
    "Electron carriers such as NADH and FADH2 are needed to feed the chain.",
    "Electron carriers such as NADH and FADH2 are needed to accept oxygen's electrons."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Respiration Definition",
   "stem": "A newly discovered microbe has no mitochondria and lives without oxygen, yet it converts glucose into ATP using a series of enzyme-mediated reactions. Which conclusion about cellular respiration is best supported?",
   "correct": "It is cellular respiration in all life forms.",
   "distractors": [
    "It is not respiration when mitochondria are absent.",
    "It is only possible in oxygen-rich living environments.",
    "It is a form of photosynthesis using glucose."
   ],
   "why": "The video defines cellular respiration as enzyme-mediated ATP synthesis from macromolecules in all life; lacking mitochondria or O2 does not exclude it. The wrong options treat mitochondria or oxygen as universal requirements.",
   "n": 12,
   "options": [
    "It is only possible in oxygen-rich living environments.",
    "It is not respiration when mitochondria are absent.",
    "It is a form of photosynthesis using glucose.",
    "It is cellular respiration in all life forms."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Mitochondrial Origin",
   "stem": "A mitochondrion has a smooth outer membrane and a highly folded inner membrane. Which evolutionary origin for this organelle is consistent with the video's account?",
   "correct": "A free-living aerobic prokaryote swallowed by another cell.",
   "distractors": [
    "An infolding of the cell's Golgi membrane system.",
    "A chloroplast that lost pigments and photosynthetic role.",
    "A virus that entered the cell and became enclosed."
   ],
   "why": "The mitochondrion is described as a swallowed free-living aerobic prokaryote; its smooth outer membrane and folded inner membrane fit that origin. The wrong options invoke Golgi infolding, chloroplast loss, or viral enclosure, none in the account.",
   "n": 13,
   "options": [
    "A free-living aerobic prokaryote swallowed by another cell.",
    "A virus that entered the cell and became enclosed.",
    "A chloroplast that lost pigments and photosynthetic role.",
    "An infolding of the cell's Golgi membrane system."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Redox Vocabulary",
   "stem": "In a respiring cell, an enzyme transfers electrons from a glucose-derived intermediate to NAD+, forming NADH. Which statement correctly applies OIL RIG to this step?",
   "correct": "NAD+ was reduced because it gained an electron.",
   "distractors": [
    "NAD+ was oxidized because it gained an electron.",
    "NAD+ was reduced because it lost an electron.",
    "NAD+ was oxidized because it lost an electron."
   ],
   "why": "OIL RIG says reduction is gaining an electron, so NAD+ becoming NADH is reduction. The distractors swap reduction and oxidation or electron gain and loss, the common OIL RIG reversal error.",
   "n": 14,
   "options": [
    "NAD+ was reduced because it lost an electron.",
    "NAD+ was reduced because it gained an electron.",
    "NAD+ was oxidized because it lost an electron.",
    "NAD+ was oxidized because it gained an electron."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Electron Carriers",
   "stem": "NADH and FADH2 produced during glycolysis and the Krebs cycle arrive at the inner mitochondrial membrane. Which role do they play there?",
   "correct": "They donate electrons as reducing agents and become oxidized.",
   "distractors": [
    "They accept electrons as oxidizing agents and become reduced.",
    "They accept terminal electrons and combine with oxygen gas.",
    "They phosphorylate ADP directly by using their stored electrons."
   ],
   "why": "NADH and FADH2 are reducing agents: they donate electrons to inner-membrane proteins and are oxidized. The distractors confuse them with oxidizing agents, terminal oxygen, or ATP synthase.",
   "n": 15,
   "options": [
    "They phosphorylate ADP directly by using their stored electrons.",
    "They accept electrons as oxidizing agents and become reduced.",
    "They donate electrons as reducing agents and become oxidized.",
    "They accept terminal electrons and combine with oxygen gas."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Carrier Origins",
   "stem": "In a respiring cell supplied with glucose and oxygen, the electron transport chain receives a steady supply of NADH and FADH2. Which processes mainly produced these carriers?",
   "correct": "Glycolysis and the Krebs cycle.",
   "distractors": [
    "Krebs cycle and ATP synthase.",
    "Glycolysis and the fermentation pathway.",
    "Oxidative phosphorylation and the fermentation pathway."
   ],
   "why": "The video states NADH and FADH2 are made mainly by glycolysis and the Krebs cycle; the ETC consumes them. ATP synthase and oxidative phosphorylation use the carriers rather than produce them, and fermentation is not their main source.",
   "n": 16,
   "options": [
    "Krebs cycle and ATP synthase.",
    "Oxidative phosphorylation and the fermentation pathway.",
    "Glycolysis and the fermentation pathway.",
    "Glycolysis and the Krebs cycle."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Glycolysis Location",
   "stem": "A cell's mitochondria are poisoned, but in the cytosol one glucose still yields 2 pyruvate, 2 ATP, and 2 NADH without oxygen. Which phase of respiration is functioning?",
   "correct": "Glycolysis, which occurs outside the mitochondrion.",
   "distractors": [
    "Krebs cycle, occurring in the matrix.",
    "Electron transport chain, on inner membrane.",
    "Oxidative phosphorylation, occurring in the matrix."
   ],
   "why": "Glycolysis is the cytosol phase and needs no oxygen, yielding 2 pyruvate, 2 ATP, and 2 NADH per glucose. The wrong options name mitochondrial phases that would be blocked when mitochondria are poisoned.",
   "n": 17,
   "options": [
    "Glycolysis, which occurs outside the mitochondrion.",
    "Oxidative phosphorylation, occurring in the matrix.",
    "Electron transport chain, on inner membrane.",
    "Krebs cycle, occurring in the matrix."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Krebs Cycle Yield",
   "stem": "A student says the Krebs cycle is a poor ATP source because it makes only 2 ATP per glucose, but it also makes 6 NADH and 2 FADH2. Which response best uses these carrier yields?",
   "correct": "Those carriers drive the ETC, which makes most ATP.",
   "distractors": [
    "Those carriers act as terminal acceptors and form water.",
    "Those carriers are used in glycolysis to split glucose.",
    "Those carriers directly phosphorylate ADP into many ATP molecules."
   ],
   "why": "Krebs makes few ATP directly but supplies NADH and FADH2 to the ETC, where oxidative phosphorylation yields 30+ ATP per glucose. The distractors make carriers terminal acceptors, glycolysis reactants, or ATP synthase.",
   "n": 18,
   "options": [
    "Those carriers act as terminal acceptors and form water.",
    "Those carriers drive the ETC, which makes most ATP.",
    "Those carriers directly phosphorylate ADP into many ATP molecules.",
    "Those carriers are used in glycolysis to split glucose."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Pyruvate Entry",
   "stem": "Pyruvate is added to isolated mitochondria. The Krebs cycle begins only when oxygen is also supplied. Which statement best explains this observation?",
   "correct": "Pyruvate enters the Krebs cycle only when oxygen is present.",
   "distractors": [
    "Pyruvate is converted to ethanol in the matrix without oxygen.",
    "The Krebs cycle uses oxygen directly as its electron donor.",
    "Glycolysis requires oxygen before it can produce any pyruvate molecules."
   ],
   "why": "The video says pyruvate enters the Krebs cycle when oxygen is present; without oxygen the cycle does not run. Wrong options place ethanol in the matrix, make oxygen an electron donor, or make glycolysis oxygen-dependent.",
   "n": 19,
   "options": [
    "Glycolysis requires oxygen before it can produce any pyruvate molecules.",
    "The Krebs cycle uses oxygen directly as its electron donor.",
    "Pyruvate enters the Krebs cycle only when oxygen is present.",
    "Pyruvate is converted to ethanol in the matrix without oxygen."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Proton Pumping",
   "stem": "In a respiring mitochondrion, electrons move from NADH through proteins of the inner membrane, and protons accumulate in the intermembrane space. What directly provides energy for that proton movement?",
   "correct": "Energy released as electrons pass along the chain.",
   "distractors": [
    "ATP hydrolysis by ATP synthase in the membrane.",
    "Proton flow back through ATP synthase to matrix.",
    "Splitting of oxygen to form water in matrix."
   ],
   "why": "The ETC uses energy released by electron transfer to pump protons from the matrix into the intermembrane space. ATP hydrolysis and backflow through ATP synthase consume the gradient, and oxygen accepts electrons rather than powering the pumps.",
   "n": 20,
   "options": [
    "Splitting of oxygen to form water in matrix.",
    "ATP hydrolysis by ATP synthase in the membrane.",
    "Proton flow back through ATP synthase to matrix.",
    "Energy released as electrons pass along the chain."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "ATP Synthase Route",
   "stem": "After being pumped from the matrix, a proton is in the intermembrane space. To drive ATP synthesis, which route must it take next?",
   "correct": "Through ATP synthase back into the matrix.",
   "distractors": [
    "Through ATP synthase into the intermembrane space.",
    "Through an ETC protein back into the matrix.",
    "Through the outer membrane into the cytosol."
   ],
   "why": "Protons flow down their gradient through ATP synthase from the intermembrane space back into the matrix, driving ADP phosphorylation. The wrong routes reverse the direction, use an ETC protein, or exit through the outer membrane.",
   "n": 21,
   "options": [
    "Through ATP synthase back into the matrix.",
    "Through the outer membrane into the cytosol.",
    "Through ATP synthase into the intermembrane space.",
    "Through an ETC protein back into the matrix."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Oxidative Phosphorylation",
   "stem": "In a respiring mitochondrion, NADH is oxidized, electrons travel to O2, and ATP synthase uses the proton gradient to make ATP. Which term best names this ATP-producing process?",
   "correct": "Oxidative phosphorylation on the inner membrane.",
   "distractors": [
    "Glycolysis occurring in the cytosol fluid.",
    "Fermentation occurring in the cytosol fluid.",
    "Krebs cycle occurring in matrix fluid."
   ],
   "why": "ATP production driven by electron transport to O2 and the proton gradient is oxidative phosphorylation. Glycolysis and fermentation occur in the cytosol, and the Krebs cycle occurs in the matrix and makes little ATP directly.",
   "n": 22,
   "options": [
    "Glycolysis occurring in the cytosol fluid.",
    "Oxidative phosphorylation on the inner membrane.",
    "Fermentation occurring in the cytosol fluid.",
    "Krebs cycle occurring in matrix fluid."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A student argues that the electron transport chain must run in the mitochondrial matrix because NADH and FADH2 are delivered there. Which correction is best supported by the video?",
   "correct": "inner folded membrane of the mitochondrion",
   "distractors": [
    "fluid matrix inside the inner membrane",
    "smooth outer membrane covering the organelle",
    "space between the two mitochondrial membranes"
   ],
   "why": "ETC proteins sit on the highly folded inner membrane, while the matrix houses the Krebs cycle that supplies carriers; the matrix distractor confuses carrier production with electron transport.",
   "n": 23,
   "options": [
    "smooth outer membrane covering the organelle",
    "fluid matrix inside the inner membrane",
    "inner folded membrane of the mitochondrion",
    "space between the two mitochondrial membranes"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A respiring cell is suddenly deprived of oxygen. Which event most directly explains why the electron transport chain stops?",
   "correct": "O2 can no longer accept spent electrons, so carriers stay reduced",
   "distractors": [
    "O2 can no longer donate electrons, so the chain lacks input",
    "NADH becomes the terminal acceptor, so electrons stop arriving at proteins",
    "Protons stop moving into the matrix, so ATP synthase reverses direction"
   ],
   "why": "O2 is the terminal electron acceptor; without it electrons back up and NADH/FADH2 remain reduced. The distractors promote O2 as donor, NADH as acceptor, or reversed proton flow.",
   "n": 24,
   "options": [
    "Protons stop moving into the matrix, so ATP synthase reverses direction",
    "NADH becomes the terminal acceptor, so electrons stop arriving at proteins",
    "O2 can no longer donate electrons, so the chain lacks input",
    "O2 can no longer accept spent electrons, so carriers stay reduced"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A drug makes the inner mitochondrial membrane freely permeable to protons while electron transport continues. What is the most likely result?",
   "correct": "The proton gradient collapses and ATP synthesis falls.",
   "distractors": [
    "The proton gradient strengthens and ATP synthesis rises.",
    "Electron transport stops because protons cannot be pumped.",
    "Glycolysis stops because oxygen is no longer accepted."
   ],
   "why": "A proton leak dissipates the gradient ATP synthase depends on, lowering ATP synthesis; the strengthening distractor wrongly treats more proton movement as more ATP.",
   "n": 25,
   "options": [
    "The proton gradient collapses and ATP synthesis falls.",
    "Glycolysis stops because oxygen is no longer accepted.",
    "Electron transport stops because protons cannot be pumped.",
    "The proton gradient strengthens and ATP synthesis rises."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A small polar molecule crosses the smooth outer mitochondrial membrane. Before it crosses the inner membrane, in which compartment is it located?",
   "correct": "the intermembrane space between the two membranes",
   "distractors": [
    "the mitochondrial matrix inside the inner membrane",
    "the cytosol that lies outside the mitochondrion",
    "the outer membrane surface facing the cytosol"
   ],
   "why": "Crossing the smooth outer membrane places the molecule in the intermembrane space; the matrix lies inside the inner membrane, not just outside it.",
   "n": 26,
   "options": [
    "the mitochondrial matrix inside the inner membrane",
    "the intermembrane space between the two membranes",
    "the cytosol that lies outside the mitochondrion",
    "the outer membrane surface facing the cytosol"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "Bacteria in yogurt and kimchi and yeast in a sealed brewery both rely on fermentation. Which product pair is expected?",
   "correct": "lactate from the bacteria and ethanol from the yeast",
   "distractors": [
    "ethanol from the bacteria and lactate from the yeast",
    "lactate from both the bacteria and the yeast cells",
    "ethanol from both the bacteria and the yeast cells"
   ],
   "why": "Fermentation produces lactate in yogurt/kimchi bacteria and ethanol in yeast; the distractors swap or merge the products, reflecting a mistaken assumption that all fermentation yields the same compound.",
   "n": 27,
   "options": [
    "ethanol from the bacteria and lactate from the yeast",
    "ethanol from both the bacteria and the yeast cells",
    "lactate from the bacteria and ethanol from the yeast",
    "lactate from both the bacteria and the yeast cells"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "During electron transport in a respiring mitochondrion, which statement correctly applies oxidation and reduction to the main reactants?",
   "correct": "NADH is oxidized and O2 is reduced.",
   "distractors": [
    "NADH is reduced and O2 is oxidized.",
    "NADH is oxidized and O2 is oxidized.",
    "NADH is reduced and O2 is reduced."
   ],
   "why": "NADH loses electrons (oxidation) as it drops them at proteins, while O2 gains electrons and H+ to form water (reduction). The reversed option mistakes OIL RIG.",
   "n": 28,
   "options": [
    "NADH is reduced and O2 is oxidized.",
    "NADH is reduced and O2 is reduced.",
    "NADH is oxidized and O2 is oxidized.",
    "NADH is oxidized and O2 is reduced."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A student says cellular respiration is simply breathing in animals. Which statement best corrects this misconception?",
   "correct": "It is enzyme-mediated ATP synthesis from macromolecules in all life.",
   "distractors": [
    "It is oxygen uptake by lungs in animals and plants",
    "It is ATP synthesis inside the mitochondria of eukaryotes only",
    "It is fermentation making ethanol in microbes and yeast only"
   ],
   "why": "The video defines cellular respiration as enzyme-mediated ATP synthesis from macromolecules in all forms of life; the distractors restrict it to animals, mitochondria, or fermentation.",
   "n": 29,
   "options": [
    "It is enzyme-mediated ATP synthesis from macromolecules in all life.",
    "It is oxygen uptake by lungs in animals and plants",
    "It is fermentation making ethanol in microbes and yeast only",
    "It is ATP synthesis inside the mitochondria of eukaryotes only"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A student claims the electron transport chain releases CO2 because it consumes O2. Which statement correctly describes where CO2 and water arise?",
   "correct": "CO2 leaves the Krebs cycle; water forms in the ETC",
   "distractors": [
    "CO2 leaves the ETC; water forms in the Krebs cycle",
    "CO2 leaves glycolysis; water forms in the inner mitochondrial matrix",
    "CO2 leaves the ETC; water forms in the cell cytosol"
   ],
   "why": "CO2 is released by the Krebs cycle in the matrix, while O2 is reduced to water at the end of the electron transport chain; the distractors place CO2 release in the ETC or glycolysis.",
   "n": 30,
   "options": [
    "CO2 leaves the ETC; water forms in the cell cytosol",
    "CO2 leaves the Krebs cycle; water forms in the ETC",
    "CO2 leaves glycolysis; water forms in the inner mitochondrial matrix",
    "CO2 leaves the ETC; water forms in the Krebs cycle"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A drug stops electron flow through the ETC proteins after the Krebs cycle has already produced carriers. What is the most direct consequence?",
   "correct": "NADH and FADH2 accumulate because they cannot be oxidized",
   "distractors": [
    "Pyruvate and glucose accumulate because the Krebs cycle stalls",
    "O2 and water accumulate because the chain has stopped",
    "CO2 and ATP accumulate because rapid fermentation now begins"
   ],
   "why": "If electron flow is blocked, NADH and FADH2 cannot be oxidized at the chain, so they accumulate and the proton gradient falls; the Krebs-stall distractor misplaces the block.",
   "n": 31,
   "options": [
    "Pyruvate and glucose accumulate because the Krebs cycle stalls",
    "O2 and water accumulate because the chain has stopped",
    "NADH and FADH2 accumulate because they cannot be oxidized",
    "CO2 and ATP accumulate because rapid fermentation now begins"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "A student says ATP synthase creates the proton gradient used to make ATP. Which correction is best?",
   "correct": "The ETC builds the proton gradient; ATP synthase uses it.",
   "distractors": [
    "ATP synthase builds the proton gradient; the ETC uses it.",
    "Glycolysis builds the proton gradient; the Krebs cycle uses it.",
    "The Krebs cycle builds the proton gradient; glycolysis uses it."
   ],
   "why": "Electron transport pumps protons to build the gradient, and ATP synthase lets protons flow back to phosphorylate ADP; the first distractor reverses those roles.",
   "n": 32,
   "options": [
    "The Krebs cycle builds the proton gradient; glycolysis uses it.",
    "Glycolysis builds the proton gradient; the Krebs cycle uses it.",
    "ATP synthase builds the proton gradient; the ETC uses it.",
    "The ETC builds the proton gradient; ATP synthase uses it."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Cellular Respiration",
   "stem": "Cells are sealed in a chamber with glucose and oxygen and carry out cellular respiration completely. Which gas change should be observed?",
   "correct": "O2 decreases while CO2 increases.",
   "distractors": [
    "CO2 decreases while O2 increases.",
    "O2 and CO2 both decrease.",
    "O2 and CO2 both increase."
   ],
   "why": "Complete respiration consumes O2 as the terminal electron acceptor and releases CO2 from the Krebs cycle; the reverse-pair distractor reverses which gas is consumed and which is released.",
   "n": 33,
   "options": [
    "O2 decreases while CO2 increases.",
    "CO2 decreases while O2 increases.",
    "O2 and CO2 both decrease.",
    "O2 and CO2 both increase."
   ],
   "answer": "A"
  }
 ],
 "n_sets": 1
};
