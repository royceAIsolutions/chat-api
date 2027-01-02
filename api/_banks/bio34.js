// Offline fallback for the AP Bio 3.4 — Photosynthesis deck.
// Live set: https://royceai.com/tutor/drill/bio34.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "bio34",
 "title": "AP Bio 3.4 — Photosynthesis",
 "generated": "2027-01-01",
 "source": "PoseKnows Biology, '3.4 Photosynthesis' (updated 2025-2026), video id iuaUjv_ryJs, 23:26, captions transcribed 2026-12-31 -> state/carter-notes/apbio-3.4-photosynthesis-video.md; one set, 33 items, 3.4 scope only.",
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
     "unit": "Source of O2 (water splitting)",
     "stem": "Two flasks of illuminated chloroplasts are supplied with 18O-labeled water and unlabeled CO2 in Flask 1, and unlabeled water with 18O-labeled CO2 in Flask 2. After 10 minutes, gas is collected from each flask. Which result is expected?",
     "correct": "Flask 1 releases labeled O2; Flask 2 releases unlabeled O2.",
     "distractors": [
      "Both flasks release labeled O2 since CO2 is split apart.",
      "Flask 2 releases labeled O2; Flask 1 releases unlabeled O2.",
      "Neither flask releases labeled O2 since water is not split."
     ],
     "why": "Photosystem II replaces its lost electron by splitting water, so the oxygen gas released carries oxygen atoms from H2O, not from CO2; the swapped-flask option reflects the misconception that O2 comes from CO2.",
     "n": 1,
     "options": [
      "Flask 2 releases labeled O2; Flask 1 releases unlabeled O2.",
      "Both flasks release labeled O2 since CO2 is split apart.",
      "Neither flask releases labeled O2 since water is not split.",
      "Flask 1 releases labeled O2; Flask 2 releases unlabeled O2."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Ocean cyanobacteria and atmospheric O2",
     "stem": "A seawater sample is separated into three cultures, each illuminated for 24 hours, and oxygen released per liter is measured: cyanobacteria (single cells, no nucleus) 14 mL; green algae (single cells, nucleus) 6 mL; plant cells 4 mL. Which conclusion is best supported?",
     "correct": "Ocean cyanobacteria account for most of the oxygen released by these samples.",
     "distractors": [
      "Ocean green algae account for most of the oxygen that these samples released.",
      "Ocean plant cells account for most of the oxygen released by these samples.",
      "All three groups release equal amounts of oxygen gas in these samples."
     ],
     "why": "The culture with the highest oxygen output is the nucleus-free, single-celled cyanobacteria, supporting the idea that most atmospheric oxygen comes from ocean cyanobacteria; the other options misread which culture produced the most O2.",
     "n": 2,
     "options": [
      "Ocean plant cells account for most of the oxygen released by these samples.",
      "All three groups release equal amounts of oxygen gas in these samples.",
      "Ocean cyanobacteria account for most of the oxygen released by these samples.",
      "Ocean green algae account for most of the oxygen that these samples released."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Two linked stages (timing of products)",
     "stem": "Illuminated algae in a closed chamber are sampled after the light is switched on. ATP and NADPH measure high within 10 seconds; glucose is undetectable at 10 seconds but high at 20 minutes, while ATP and NADPH stay moderate. Which conclusion is best supported?",
     "correct": "ATP and NADPH appear before glucose, so light reactions feed carbon fixation.",
     "distractors": [
      "Glucose appears before ATP and NADPH, so carbon fixation feeds light reactions.",
      "CO2 is split into glucose directly, so ATP and NADPH are unnecessary.",
      "Glucose is made directly from light, so ATP and NADPH are not involved."
     ],
     "why": "The light reactions run first and generate ATP and NADPH, which the Calvin cycle then uses to fix CO2 into glucose, so glucose lagging behind is expected; the reversed option assumes carbon fixation powers the light reactions.",
     "n": 3,
     "options": [
      "Glucose is made directly from light, so ATP and NADPH are not involved.",
      "CO2 is split into glucose directly, so ATP and NADPH are unnecessary.",
      "Glucose appears before ATP and NADPH, so carbon fixation feeds light reactions.",
      "ATP and NADPH appear before glucose, so light reactions feed carbon fixation."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Calvin cycle does not require light",
     "stem": "Intact chloroplasts are supplied with CO2 in three flasks. Flask 1: light plus ADP and Pi. Flask 2: darkness plus ATP and NADPH. Flask 3: darkness only. After 20 minutes, glucose appears in Flasks 1 and 2 but not in Flask 3. Which conclusion is best supported?",
     "correct": "The Calvin cycle needs ATP and NADPH but does not need light.",
     "distractors": [
      "The Calvin cycle needs light but does not need ATP or NADPH.",
      "The light reactions need ATP and NADPH but do not need light.",
      "The Calvin cycle needs light so it stops whenever the chamber is dark."
     ],
     "why": "Flask 2 made glucose in darkness once ATP and NADPH were supplied, showing the Calvin cycle (dark reactions) requires only those products of the light reactions, not light itself; the light-requiring options repeat the classic misconception.",
     "n": 4,
     "options": [
      "The light reactions need ATP and NADPH but do not need light.",
      "The Calvin cycle needs ATP and NADPH but does not need light.",
      "The Calvin cycle needs light but does not need ATP or NADPH.",
      "The Calvin cycle needs light so it stops whenever the chamber is dark."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Location: thylakoid membrane vs stroma",
     "stem": "A chloroplast is broken open and separated into two fractions. Fraction 1: stacked disc membranes; when illuminated, it releases O2. Fraction 2: the fluid around the discs; it fixes CO2 only after ATP and NADPH are added. Which conclusion is best supported?",
     "correct": "The light reactions occur on the stacked discs; carbon fixation occurs in the fluid.",
     "distractors": [
      "The light reactions occur in the fluid; carbon fixation occurs on the stacked discs instead.",
      "The Calvin cycle occurs on the stacked discs and releases oxygen gas right there.",
      "Both the light reactions and the Calvin cycle happen on the same stacked discs."
     ],
     "why": "Fraction 1 is the thylakoid membranes stacked into grana, where water is split and O2 released; fraction 2 is the stroma, where the Calvin cycle fixes CO2, so the swapped options misplace the two stages.",
     "n": 5,
     "options": [
      "The Calvin cycle occurs on the stacked discs and releases oxygen gas right there.",
      "The light reactions occur in the fluid; carbon fixation occurs on the stacked discs instead.",
      "The light reactions occur on the stacked discs; carbon fixation occurs in the fluid.",
      "Both the light reactions and the Calvin cycle happen on the same stacked discs."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Chemiosmosis through ATP synthase",
     "stem": "Illuminated thylakoid membranes are treated with a substance that blocks ATP synthase. The H+ concentration inside the thylakoids rises sharply and ATP synthesis falls to zero, while NADPH is still made. When the block is removed, H+ rushes out and ATP synthesis resumes. Which conclusion fits?",
     "correct": "Protons flow out of the thylakoid through ATP synthase, which phosphorylates ADP.",
     "distractors": [
      "Protons flow into the thylakoid through ATP synthase, which phosphorylates ADP.",
      "Protons flow out of the thylakoid through ATP synthase, which produces NADPH.",
      "Protons are pumped into the thylakoid by ATP synthase, which makes the gradient."
     ],
     "why": "Blocking ATP synthase traps protons inside the thylakoid and stops ATP production, so the gradient must discharge through that enzyme to phosphorylate ADP; the distractors reverse proton flow or assign ATP synthase the wrong job or product.",
     "n": 6,
     "options": [
      "Protons flow out of the thylakoid through ATP synthase, which phosphorylates ADP.",
      "Protons flow out of the thylakoid through ATP synthase, which produces NADPH.",
      "Protons flow back into the thylakoid through ATP synthase, which phosphorylates ADP.",
      "Protons are pumped into the thylakoid by ATP synthase, building a gradient."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "NADPH as reducing agent vs ATP as energy currency",
     "stem": "Isolated chloroplast stroma is supplied with CO2 and plenty of ATP, but NADP+ is withheld so no NADPH forms; glucose output is near zero. When NADP+ is added, glucose output rises sharply even though the ATP supply is unchanged. Which conclusion is best supported?",
     "correct": "NADPH supplies electrons for fixing CO2; ATP alone cannot make glucose.",
     "distractors": [
      "ATP supplies electrons for carbon fixation, while NADPH supplies the energy.",
      "NADPH is the energy currency, so ATP contributes nothing to carbon fixation.",
      "Neither ATP nor NADPH is needed once CO2 reaches the stroma."
     ],
     "why": "With ATP present but NADPH unable to form, CO2 fixation stalls; adding NADP+ restores glucose, showing NADPH is the reducing agent donating electrons while ATP is the energy currency, so the options swapping or discarding those roles fail.",
     "n": 7,
     "options": [
      "NADPH supplies electrons for fixing CO2; ATP alone cannot make glucose.",
      "NADPH is the energy currency, so ATP contributes nothing to carbon fixation.",
      "Neither ATP nor NADPH is needed once CO2 reaches the stroma.",
      "ATP supplies electrons for carbon fixation, while NADPH supplies the energy."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Photophosphorylation and the high-energy bond",
     "stem": "Illuminated thylakoids are supplied with ADP and radioactive phosphate. The ATP produced carries the label, and when that ATP is later hydrolyzed the labeled phosphate is the group released. Where is the label?",
     "correct": "On the third phosphate, attached by the bond that stores energy.",
     "distractors": [
      "On the second phosphate, attached by the bond that stores chemical energy.",
      "On the third phosphate, attached to the ribose sugar molecule directly.",
      "On the adenine base, attached by the bond that stores energy."
     ],
     "why": "Photophosphorylation adds the terminal phosphate to ADP, creating ATP with its high-energy bond between the second and third phosphates, so the label sits on the third phosphate that is later released, not on the second phosphate, sugar, or base.",
     "n": 8,
     "options": [
      "On the second phosphate, attached by the bond that stores chemical energy.",
      "On the adenine base, attached by the bond that stores energy.",
      "On the third phosphate, attached by the bond that stores energy.",
      "On the third phosphate, attached to the ribose sugar molecule directly."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Green algae vs cyanobacteria",
     "stem": "Two single-celled cultures are tested. Culture X: has a nucleus, releases O2 in light, takes up CO2. Culture Y: no nucleus, releases O2 in light, takes up CO2. Which conclusion is best supported?",
     "correct": "Both photosynthesize, but only Culture X is a eukaryotic organism.",
     "distractors": [
      "Both photosynthesize, but only Culture Y is a single-celled eukaryotic organism.",
      "Only Culture X photosynthesizes, because Culture Y lacks a nucleus.",
      "Only Culture Y photosynthesizes, because Culture X has a nucleus."
     ],
     "why": "Both cultures release O2 and take up CO2, so both photosynthesize; the nucleus marks Culture X as a eukaryote (like green algae) while Culture Y is a prokaryote (like cyanobacteria), which the distractors confuse.",
     "n": 9,
     "options": [
      "Both photosynthesize, but only Culture X is a eukaryotic organism.",
      "Both photosynthesize, but only Culture Y is a single-celled eukaryotic organism.",
      "Only Culture X photosynthesizes, because Culture Y lacks a nucleus.",
      "Only Culture Y photosynthesizes, because Culture X has a nucleus."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Chloroplast origin from a photosynthetic prokaryote",
     "stem": "A student compares a chloroplast with a cyanobacterium: both have two membranes and carry out photosynthesis, but the cyanobacterium is a free-living prokaryote while the chloroplast sits inside a plant cell. Which conclusion is best supported?",
     "correct": "The chloroplast probably evolved from a photosynthetic prokaryote engulfed by another cell.",
     "distractors": [
      "The chloroplast probably evolved from a photosynthetic eukaryote engulfed by another larger cell.",
      "The chloroplast probably evolved from the nucleus of the cell that contains it.",
      "The chloroplast probably evolved from a free-living prokaryote never taken into a cell."
     ],
     "why": "The chloroplast shares its double membrane and photosynthetic machinery with prokaryotic cyanobacteria yet lives inside a eukaryotic plant cell, pointing to a photosynthetic prokaryote taken in by a larger cell; the distractors name a eukaryote, the nucleus, or a never-engulfed prokaryote.",
     "n": 10,
     "options": [
      "The chloroplast probably evolved from a photosynthetic eukaryote engulfed by another larger cell.",
      "The chloroplast probably evolved from the nucleus of the cell that contains it.",
      "The chloroplast probably evolved from a free-living prokaryote never taken into a cell.",
      "The chloroplast probably evolved from a photosynthetic prokaryote engulfed by another cell."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Carbon fixation and the source of carbon",
     "stem": "Illuminated plants in a closed chamber are measured before and after CO2 is removed from the air. With CO2: O2 release 100 units, glucose output 100 units. Without CO2: O2 release 35 units, glucose output 0 units. Which conclusion fits?",
     "correct": "CO2 supplies carbon for glucose, but O2 release can continue without it.",
     "distractors": [
      "CO2 supplies oxygen for O2 release, but glucose can form without it.",
      "Water supplies carbon for glucose, but O2 release can continue without CO2.",
      "CO2 supplies carbon for glucose, and without it O2 release must stop completely."
     ],
     "why": "With CO2 removed, glucose output drops to zero while O2 release continues at a reduced rate, showing the carbon in carbohydrate comes from CO2 by carbon fixation and O2 comes from water; the distractors swap these sources or deny that O2 release can continue.",
     "n": 11,
     "options": [
      "CO2 supplies carbon for glucose, and without it O2 release must stop completely.",
      "CO2 supplies carbon for glucose, but O2 release can continue without it.",
      "Water supplies carbon for glucose, but O2 release can continue without CO2.",
      "CO2 supplies oxygen for O2 release, but glucose can form without it."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Proton Gradient",
     "stem": "A membrane protein in an illuminated chloroplast moves H+ from the stroma into the thylakoid interior even though H+ is already more concentrated inside. What is this pump building?",
     "correct": "A proton gradient",
     "distractors": [
      "An electron gradient",
      "A phosphate gradient",
      "An oxygen gradient"
     ],
     "why": "The proton pump moves H+ against its gradient into the thylakoid, building a proton gradient; calling it an electron or phosphate gradient confuses the pumped particle with electron carriers or ATP chemistry.",
     "n": 12,
     "options": [
      "An oxygen gradient",
      "A phosphate gradient",
      "An electron gradient",
      "A proton gradient"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Photophosphorylation",
     "stem": "In an illuminated leaf cell, a phosphate group is added to ADP to form ATP using energy from light-driven electron flow. Which term names this ATP-forming reaction?",
     "correct": "Photophosphorylation",
     "distractors": [
      "Carbon fixation",
      "Water photolysis",
      "Electron transport"
     ],
     "why": "Light-driven addition of phosphate to ADP is photophosphorylation. Carbon fixation incorporates CO2, water photolysis splits water, and electron transport moves electrons rather than adding phosphate.",
     "n": 13,
     "options": [
      "Photophosphorylation",
      "Electron transport",
      "Water photolysis",
      "Carbon fixation"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Chloroplast Structure",
     "stem": "A micrograph of a chloroplast shows columns of coin-like sacs. A pointer marks one entire stack rather than a single sac. Which term should label the pointer?",
     "correct": "Granum",
     "distractors": [
      "Stroma",
      "Thylakoid",
      "Chlorophyll"
     ],
     "why": "A stack of thylakoids is a granum; a single disc is a thylakoid, stroma is the surrounding fluid, and chlorophyll is the light-absorbing pigment.",
     "n": 14,
     "options": [
      "Stroma",
      "Granum",
      "Chlorophyll",
      "Thylakoid"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Carbon Fixation",
     "stem": "A plant is given CO2 labeled with radioactive carbon. After 20 minutes in light, most of the label is in glucose. Which term names the step that moved the carbon from air into glucose?",
     "correct": "Carbon fixation",
     "distractors": [
      "Water photolysis",
      "Proton pumping",
      "Electron transport"
     ],
     "why": "Carbon fixation is incorporating atmospheric CO2 carbon into glucose. Photolysis, proton pumping, and electron transport belong to the light reactions and do not move carbon into glucose.",
     "n": 15,
     "options": [
      "Carbon fixation",
      "Proton pumping",
      "Water photolysis",
      "Electron transport"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Chlorophyll",
     "stem": "A plant is treated so its photosystem II complexes lack chlorophyll but are otherwise intact. What is the most likely immediate result when the plant is illuminated?",
     "correct": "No pigment absorbs photons, so electrons are not excited.",
     "distractors": [
      "Water is split faster, so more oxygen is released.",
      "Carbon dioxide is fixed much faster in the stroma.",
      "ATP synthase makes NADPH instead of ATP in light."
     ],
     "why": "Chlorophyll in photosystem II absorbs photons and excites electrons; without it, no excitation occurs. Faster water splitting or CO2 fixation reverses cause and effect, and ATP synthase does not make NADPH.",
     "n": 16,
     "options": [
      "ATP synthase makes NADPH instead of ATP in light.",
      "Carbon dioxide is fixed much faster in the stroma.",
      "No pigment absorbs photons, so electrons are not excited.",
      "Water is split faster, so more oxygen is released."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Photosystem I",
     "stem": "An excited electron leaves photosystem II and travels down an electron transport chain. It then reaches a protein-pigment complex that absorbs another photon and re-excites it. Which complex is this?",
     "correct": "Photosystem I",
     "distractors": [
      "Photosystem II",
      "ATP synthase",
      "NADP reductase"
     ],
     "why": "After the electron transport chain, photosystem I absorbs another photon and re-excites the electron. Photosystem II is the earlier water-splitting complex, ATP synthase makes ATP, and NADP reductase makes NADPH.",
     "n": 17,
     "options": [
      "Photosystem II",
      "Photosystem I",
      "NADP reductase",
      "ATP synthase"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "NADP Reductase",
     "stem": "In an illuminated chloroplast, electrons reach the end of the light reactions. An enzyme transfers them, along with H+, to NADP+. Which enzyme catalyzes this step?",
     "correct": "NADP reductase",
     "distractors": [
      "ATP synthase",
      "Photosystem II",
      "Chlorophyll molecule"
     ],
     "why": "NADP reductase adds electrons and H+ to NADP+ to form NADPH. ATP synthase makes ATP, photosystem II splits water, and chlorophyll is the light-absorbing pigment.",
     "n": 18,
     "options": [
      "NADP reductase",
      "Photosystem II",
      "ATP synthase",
      "Chlorophyll molecule"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Light-Reaction Carriers",
     "stem": "The Calvin cycle receives two carriers from the light reactions. One supplies electrons and hydrogen; the other supplies a phosphate group. Which ordered pair matches those roles?",
     "correct": "NADPH, then ATP",
     "distractors": [
      "ATP, then NADPH",
      "NADP+, then ADP",
      "ADP, then NADP+"
     ],
     "why": "NADPH is the electron and H+ carrier, while ATP supplies the phosphate group to the Calvin cycle. Reversing them or using oxidized NADP+ and ADP confuses the loaded carriers with their low-energy forms.",
     "n": 19,
     "options": [
      "NADPH, then ATP",
      "ADP, then NADP+",
      "ATP, then NADPH",
      "NADP+, then ADP"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Storage",
     "stem": "A leaf in light makes glucose from CO2 and water. Which statement best describes the role of the light energy in this process?",
     "correct": "It becomes chemical energy stored in carbohydrate bonds.",
     "distractors": [
      "It is released as oxygen gas during splitting.",
      "It is used to split carbon dioxide apart.",
      "It is converted into carbon dioxide and water."
     ],
     "why": "Light energy is used to make the bonds of carbohydrate, storing energy in glucose. Oxygen comes from splitting water, not CO2, and light is not converted into CO2 and water.",
     "n": 20,
     "options": [
      "It is used to split carbon dioxide apart.",
      "It is converted into carbon dioxide and water.",
      "It is released as oxygen gas during splitting.",
      "It becomes chemical energy stored in carbohydrate bonds."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Electron Transport Chain",
     "stem": "In a thylakoid membrane, excited electrons pass from photosystem II through a series of proteins to photosystem I. What is this series called?",
     "correct": "Electron transport chain",
     "distractors": [
      "Calvin cycle enzymes",
      "ATP synthase complex",
      "Photosystem I complex"
     ],
     "why": "The proteins that carry excited electrons from photosystem II to photosystem I form the electron transport chain. Calvin cycle enzymes work in the stroma, ATP synthase makes ATP, and photosystem I is the destination complex.",
     "n": 21,
     "options": [
      "Calvin cycle enzymes",
      "ATP synthase complex",
      "Photosystem I complex",
      "Electron transport chain"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Photosystem II",
     "stem": "A thylakoid membrane complex splits water into electrons, H+, and O2 when it absorbs light. Which complex performs this?",
     "correct": "Photosystem II",
     "distractors": [
      "Photosystem I",
      "ATP synthase",
      "NADP reductase"
     ],
     "why": "Photosystem II is the complex that splits water, releasing O2 and supplying replacement electrons. Photosystem I re-excites electrons later, ATP synthase makes ATP, and NADP reductase forms NADPH.",
     "n": 22,
     "options": [
      "Photosystem II",
      "Photosystem I",
      "ATP synthase",
      "NADP reductase"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Origins of Photosynthesis",
     "stem": "A geologist finds that substantial oxygen first appeared in Earth's oceans and atmosphere around 2.4 billion years ago. Based on the video, which group's evolution best explains this change?",
     "correct": "Cyanobacteria, which are single-celled prokaryotes",
     "distractors": [
      "Green algae, which are single-celled eukaryotes",
      "Land plants, which are multicellular eukaryotes",
      "Ocean plants, which are multicellular eukaryotes"
     ],
     "why": "Cyanobacteria were the first photosynthetic organisms and were single-celled prokaryotes; green algae are eukaryotes that evolved later.",
     "n": 23,
     "options": [
      "Ocean plants, which are multicellular eukaryotes",
      "Cyanobacteria, which are single-celled prokaryotes",
      "Green algae, which are single-celled eukaryotes",
      "Land plants, which are multicellular eukaryotes"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Oxygen Sources",
     "stem": "A science reporter is ranking the main sources of Earth's atmospheric oxygen. According to the video, which source should be ranked highest?",
     "correct": "Most atmospheric oxygen is released by ocean cyanobacteria.",
     "distractors": [
      "Most atmospheric oxygen is released by land plants.",
      "Most atmospheric oxygen is released by green algae.",
      "Most atmospheric oxygen is released by freshwater protists."
     ],
     "why": "Most atmospheric oxygen comes from ocean cyanobacteria, not land plants or other photosynthetic groups.",
     "n": 24,
     "options": [
      "Most atmospheric oxygen is released by freshwater protists.",
      "Most atmospheric oxygen is released by green algae.",
      "Most atmospheric oxygen is released by land plants.",
      "Most atmospheric oxygen is released by ocean cyanobacteria."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Atmospheric Oxygen",
     "stem": "A sealed chamber is filled with modern air, then a sample is analyzed. Nitrogen makes up about 78% of the sample. According to the video, which percentage should the oxygen reading most closely match?",
     "correct": "About 21 percent",
     "distractors": [
      "About 1 percent",
      "About 50 percent",
      "About 78 percent"
     ],
     "why": "The atmosphere is about 21% oxygen; 78% is mostly nitrogen, and the 1% figure is a common confusion with trace gases.",
     "n": 25,
     "options": [
      "About 1 percent",
      "About 50 percent",
      "About 21 percent",
      "About 78 percent"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Overall Equation",
     "stem": "A diagram draws one arrow from CO2 and H2O to glucose and O2. Which interpretation of that diagram best matches the video?",
     "correct": "It summarizes a series of reactions, not one direct step.",
     "distractors": [
      "It shows one reaction where CO2 directly joins water molecules.",
      "It shows one reaction where light splits CO2 into oxygen.",
      "It shows one reaction where water turns directly into glucose."
     ],
     "why": "The equation is shorthand for a series of reactions, not one direct step; the one-step view is the misconception.",
     "n": 26,
     "options": [
      "It shows one reaction where CO2 directly joins water molecules.",
      "It shows one reaction where water turns directly into glucose.",
      "It summarizes a series of reactions, not one direct step.",
      "It shows one reaction where light splits CO2 into oxygen."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "ATP Structure",
     "stem": "A student builds a simple ATP model with adenine, ribose, and three phosphate groups. Which feature correctly identifies where the high-energy bond is stored, according to the video?",
     "correct": "Between the second and third phosphate groups",
     "distractors": [
      "Between the first and second phosphate groups",
      "Between the adenine and ribose sugar molecules",
      "Between the ribose and first phosphate group"
     ],
     "why": "The high-energy bond in ATP lies between the second and third phosphates; the first-to-second link is a common wrong model.",
     "n": 27,
     "options": [
      "Between the ribose and first phosphate group",
      "Between the second and third phosphate groups",
      "Between the adenine and ribose sugar molecules",
      "Between the first and second phosphate groups"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Enzyme Roles",
     "stem": "In a diagram, a pointer marks the membrane protein that H+ flows through. The label reads 'NADPH-producing enzyme.' Which correction should replace that label?",
     "correct": "ATP synthase makes ATP; NADP reductase adds electrons to NADP+.",
     "distractors": [
      "ATP synthase makes NADPH; NADP reductase adds phosphate to ADP.",
      "ATP synthase splits water; NADP reductase makes ATP from ADP.",
      "ATP synthase adds electrons to NADP+; NADP reductase makes ATP."
     ],
     "why": "ATP synthase uses proton flow to make ATP, while NADP reductase adds electrons and H+ to NADP+; the swapped label is the misconception.",
     "n": 28,
     "options": [
      "ATP synthase splits water; NADP reductase makes ATP from ADP.",
      "ATP synthase makes ATP; NADP reductase adds electrons to NADP+.",
      "ATP synthase makes NADPH; NADP reductase adds phosphate to ADP.",
      "ATP synthase adds electrons to NADP+; NADP reductase makes ATP."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Water and Electron Flow",
     "stem": "An illuminated chloroplast is suddenly deprived of water. Light still strikes photosystem II, but electron flow through the chain soon stops. What is the best explanation?",
     "correct": "Water normally supplies replacement electrons to photosystem II complex.",
     "distractors": [
      "Water normally supplies carbon for the Calvin cycle reactions.",
      "Water normally supplies the ATP used by photosystem II.",
      "Water normally supplies photons that excite photosystem II electrons."
     ],
     "why": "Water splitting supplies replacement electrons to photosystem II, so without water the excited electrons cannot be replaced; water is not an ATP or carbon source here.",
     "n": 29,
     "options": [
      "Water normally supplies replacement electrons to photosystem II complex.",
      "Water normally supplies the ATP used by photosystem II.",
      "Water normally supplies carbon for the Calvin cycle reactions.",
      "Water normally supplies photons that excite photosystem II electrons."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "NADPH Destination",
     "stem": "In an illuminated chloroplast, an electron is transferred with H+ to NADP+, forming NADPH. Where does that electron's reducing power go next?",
     "correct": "Into the stroma to help fix CO2 into glucose.",
     "distractors": [
      "Back to the photosystem II to replace lost electrons.",
      "Through ATP synthase to add a phosphate to ADP.",
      "Into the thylakoid interior to build a proton gradient."
     ],
     "why": "NADPH carries reducing power to the Calvin cycle in the stroma, where CO2 is fixed into glucose; it is not recycled to photosystem II.",
     "n": 30,
     "options": [
      "Into the thylakoid interior to build a proton gradient.",
      "Back to the photosystem II to replace lost electrons.",
      "Through ATP synthase to add a phosphate to ADP.",
      "Into the stroma to help fix CO2 into glucose."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Photosystem II Excitation",
     "stem": "A chlorophyll molecule in photosystem II absorbs a photon. Which event happens immediately next in the light reactions?",
     "correct": "An electron is excited to a high-energy state.",
     "distractors": [
      "Water is split to release oxygen gas directly.",
      "ADP is phosphorylated by the ATP synthase directly.",
      "NADP+ is reduced to NADPH by NADP reductase."
     ],
     "why": "A photon excites a chlorophyll electron to a high-energy state first; water splitting, ATP synthesis, and NADPH formation come later.",
     "n": 31,
     "options": [
      "NADP+ is reduced to NADPH by NADP reductase.",
      "Water is split to release oxygen gas directly.",
      "An electron is excited to a high-energy state.",
      "ADP is phosphorylated by the ATP synthase directly."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Carrier Roles",
     "stem": "A quiz asks you to label two carriers: one as the energy currency and one as the reducing agent. Which pairing is correct?",
     "correct": "ATP is the energy currency; NADPH is a reducing agent.",
     "distractors": [
      "ATP is a reducing agent; NADPH is the energy currency.",
      "ATP is the electron carrier; NADPH is the energy currency.",
      "ATP is the reducing agent; NADPH is an electron carrier."
     ],
     "why": "ATP is the energy currency, while NADPH is the reducing agent and electron carrier; swapping those roles is the common misconception.",
     "n": 32,
     "options": [
      "ATP is a reducing agent; NADPH is the energy currency.",
      "ATP is the reducing agent; NADPH is an electron carrier.",
      "ATP is the energy currency; NADPH is a reducing agent.",
      "ATP is the electron carrier; NADPH is the energy currency."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Dark Reactions Name",
     "stem": "An exam question calls the Calvin cycle the dark reactions. Which explanation of that name best matches the video?",
     "correct": "It is called dark reactions because light is not required, only ATP and NADPH.",
     "distractors": [
      "It is called dark reactions because it occurs only in darkness, using ATP and NADPH.",
      "It is called dark reactions because it uses CO2 in darkness, not ATP and NADPH.",
      "It is called dark reactions because it happens in the stroma without ATP or NADPH."
     ],
     "why": "The Calvin cycle is called the dark reactions because it does not require light, but it still requires ATP and NADPH from the light reactions.",
     "n": 33,
     "options": [
      "It is called dark reactions because it happens in the stroma without ATP or NADPH.",
      "It is called dark reactions because light is not required, only ATP and NADPH.",
      "It is called dark reactions because it uses CO2 in darkness, not ATP and NADPH.",
      "It is called dark reactions because it occurs only in darkness, using ATP and NADPH."
     ],
     "answer": "B"
    }
   ]
  },
  {
   "set": 2,
   "generated": "2027-01-01",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "Photosynthetic organisms",
     "stem": "A microscope slide shows a single-celled organism with a nucleus and chloroplasts; in light it releases O2 and takes up CO2. Which identification matches the video's examples?",
     "correct": "green alga, a eukaryotic protist",
     "distractors": [
      "cyanobacterium, a prokaryotic single cell",
      "plant, a multicellular photosynthetic eukaryote",
      "fungus, a heterotrophic eukaryotic decomposer"
     ],
     "why": "The cell has a nucleus and chloroplasts, matching the video's single-celled eukaryotic green alga; cyanobacteria lack a nucleus, plants are multicellular, and fungi do not photosynthesize.",
     "n": 1,
     "options": [
      "plant, a multicellular photosynthetic eukaryote",
      "cyanobacterium, a prokaryotic single cell",
      "fungus, a heterotrophic eukaryotic decomposer",
      "green alga, a eukaryotic protist"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Chemiosmosis",
     "stem": "In an illuminated chloroplast, H+ flows from high to low concentration through ATP synthase, and that flow drives ADP phosphorylation. Which single term names the flow-driven mechanism?",
     "correct": "chemiosmosis",
     "distractors": [
      "photophosphorylation",
      "phosphorylation",
      "photolysis"
     ],
     "why": "Chemiosmosis is using H+ flow from high to low concentration to do work, here ATP synthesis; photophosphorylation names the phosphate addition itself, and photolysis is water splitting.",
     "n": 2,
     "options": [
      "phosphorylation",
      "chemiosmosis",
      "photophosphorylation",
      "photolysis"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Thylakoid structure",
     "stem": "In a chloroplast diagram, a pointer marks one flattened, disc-shaped sac rather than the whole stack. Which label-and-function pair belongs at that pointer?",
     "correct": "thylakoid; light reactions on its membrane",
     "distractors": [
      "granum; light reactions on its membrane",
      "stroma; Calvin cycle in its fluid",
      "thylakoid; Calvin cycle in its fluid"
     ],
     "why": "A single disc-shaped sac is a thylakoid, and light reactions occur on its membrane; a granum is a stack and the stroma is the fluid where the Calvin cycle runs.",
     "n": 3,
     "options": [
      "granum; light reactions on its membrane",
      "stroma; Calvin cycle in its fluid",
      "thylakoid; Calvin cycle in its fluid",
      "thylakoid; light reactions on its membrane"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Photosynthesis summary equation",
     "stem": "A student writes the video's summary equation using six molecules of each input. After the overall process, which products should be listed, and what supplied the energy?",
     "correct": "one glucose and six oxygen; light energy",
     "distractors": [
      "six glucose and one oxygen; light energy",
      "one glucose and six oxygen; ATP only",
      "six glucose and six oxygen; light energy"
     ],
     "why": "The summary equation is 6 CO2 + 6 H2O -> glucose + 6 O2 driven by light, so six of each input gives one glucose and six oxygen; ATP is an internal carrier, not the original energy input.",
     "n": 4,
     "options": [
      "one glucose and six oxygen; ATP only",
      "six glucose and one oxygen; light energy",
      "six glucose and six oxygen; light energy",
      "one glucose and six oxygen; light energy"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Calvin cycle gist",
     "stem": "A study group starts drawing every intermediate of the Calvin cycle. The teacher says the video requires only the gist. Which summary should replace their detailed chart?",
     "correct": "ATP and NADPH drive CO2 fixation into glucose",
     "distractors": [
      "light and water split CO2 directly into glucose",
      "chlorophyll absorbs photons and fixes CO2 in stroma",
      "photosystem II uses ATP splitting water into O2"
     ],
     "why": "The video's gist is that ATP and NADPH from the light reactions drive CO2 fixation into glucose; detailed intermediates need not be memorized. Other options make CO2 split directly or misuse ATP/chlorophyll.",
     "n": 5,
     "options": [
      "photosystem II uses ATP splitting water into O2",
      "chlorophyll absorbs photons and fixes CO2 in stroma",
      "ATP and NADPH drive CO2 fixation into glucose",
      "light and water split CO2 directly into glucose"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Water splitting",
     "stem": "In an illuminated thylakoid, water is split into electrons, H+, and O2. Which outcome correctly accounts for what happens to these three products?",
     "correct": "electrons replace lost photosystem II electrons; H+ join the gradient; O2 leaves as byproduct",
     "distractors": [
      "electrons join the gradient; H+ replace lost photosystem II electrons; O2 leaves as byproduct",
      "electrons replace lost photosystem II electrons; H+ leave as byproduct; O2 join the gradient",
      "electrons directly form ATP; H+ join the gradient; O2 replaces lost photosystem II electrons"
     ],
     "why": "Water splitting supplies electrons to replace those lost from photosystem II, releases H+ that add to the proton gradient, and gives O2 as a byproduct; distractors swap these three roles.",
     "n": 6,
     "options": [
      "electrons replace lost photosystem II electrons; H+ leave as byproduct; O2 join the gradient",
      "electrons replace lost photosystem II electrons; H+ join the gradient; O2 leaves as byproduct",
      "electrons join the gradient; H+ replace lost photosystem II electrons; O2 leaves as byproduct",
      "electrons directly form ATP; H+ join the gradient; O2 replaces lost photosystem II electrons"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Proton gradient",
     "stem": "A pH-sensitive dye shows the thylakoid interior becoming more acidic during illumination while the stroma becomes less acidic. Which transport event best explains this observation?",
     "correct": "H+ pumped from stroma into thylakoid",
     "distractors": [
      "H+ pumped from thylakoid into stroma",
      "O2 pumped from stroma into thylakoid",
      "electrons pumped from stroma into thylakoid"
     ],
     "why": "The proton pump moves H+ from the stroma into the thylakoid against its gradient, so the interior becomes more acidic; a reversed pump or a wrong particle would not produce this pH pattern.",
     "n": 7,
     "options": [
      "O2 pumped from stroma into thylakoid",
      "electrons pumped from stroma into thylakoid",
      "H+ pumped from stroma into thylakoid",
      "H+ pumped from thylakoid into stroma"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Chloroplast compartments",
     "stem": "A chloroplast is cut so thylakoid membranes are separated from stroma but remain sealed and illuminated. ATP and NADPH appear, yet no glucose forms. What is missing?",
     "correct": "stroma enzymes for the Calvin cycle",
     "distractors": [
      "thylakoid chlorophyll needed for light absorption",
      "water molecules needed for oxygen release",
      "ADP molecules needed for ATP formation"
     ],
     "why": "Isolated thylakoids can make ATP and NADPH, but the Calvin cycle enzymes that fix CO2 into glucose sit in the stroma, so their absence blocks glucose formation.",
     "n": 8,
     "options": [
      "water molecules needed for oxygen release",
      "stroma enzymes for the Calvin cycle",
      "ADP molecules needed for ATP formation",
      "thylakoid chlorophyll needed for light absorption"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Electron transport path",
     "stem": "An electron starts in water and ends in NADPH during the light reactions. Which ordered path matches the video's sequence?",
     "correct": "water -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
     "distractors": [
      "water -> photosystem I -> electron transport chain -> photosystem II -> NADP+",
      "CO2 -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
      "water -> photosystem II -> photosystem I -> electron transport chain -> NADP+"
     ],
     "why": "Water donates electrons to photosystem II; the electron goes through the transport chain to photosystem I, then to NADP+ to form NADPH. Other paths reverse the photosystems, skip the chain, or wrongly use CO2.",
     "n": 9,
     "options": [
      "water -> photosystem II -> photosystem I -> electron transport chain -> NADP+",
      "water -> photosystem I -> electron transport chain -> photosystem II -> NADP+",
      "water -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
      "CO2 -> photosystem II -> electron transport chain -> photosystem I -> NADP+"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Carbon source for growth",
     "stem": "A seedling in a sealed chamber gains dry mass over ten days; carbon dioxide is the only added carbon source. Which explanation matches the video?",
     "correct": "light energy builds carbon-containing carbohydrate molecules from CO2",
     "distractors": [
      "water supplies the carbon that becomes carbohydrate molecules",
      "oxygen supplies the carbon that becomes carbohydrate molecules",
      "light energy splits CO2 directly into carbohydrate molecules"
     ],
     "why": "Carbon in new carbohydrate comes from CO2 fixed using energy from light, so dry mass increases as carbon-containing molecules are built; water and oxygen do not supply carbon, and CO2 is not split directly.",
     "n": 10,
     "options": [
      "light energy builds carbon-containing carbohydrate molecules from CO2",
      "light energy splits CO2 directly into carbohydrate molecules",
      "water supplies the carbon that becomes carbohydrate molecules",
      "oxygen supplies the carbon that becomes carbohydrate molecules"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Light vs dark stages",
     "stem": "A plant is sealed in complete darkness for two hours with ample CO2 and water. Which outcome should be expected from the two-stage model?",
     "correct": "Calvin cycle stops after ATP and NADPH are depleted",
     "distractors": [
      "light reactions stop, but ATP and NADPH never deplete",
      "Calvin cycle continues by using CO2 and water directly",
      "light reactions continue using CO2 as the electron source"
     ],
     "why": "Without light, the light reactions stop and the Calvin cycle can run only until ATP and NADPH are used up; other options let carriers persist, let Calvin use CO2 directly, or use CO2 as electron donor.",
     "n": 11,
     "options": [
      "light reactions stop, but ATP and NADPH never deplete",
      "Calvin cycle continues by using CO2 and water directly",
      "light reactions continue using CO2 as the electron source",
      "Calvin cycle stops after ATP and NADPH are depleted"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Photosystem I",
     "stem": "A drug prevents photosystem I from absorbing photons, but photosystem II and the electron transport chain that feeds it still operate initially. Which immediate outcome is most likely?",
     "correct": "NADPH formation stops while ATP synthesis continues briefly.",
     "distractors": [
      "Water splitting stops while ATP synthesis continues normally.",
      "Oxygen release stops while NADPH synthesis continues normally.",
      "Proton pumping stops while NADPH synthesis continues normally."
     ],
     "why": "Photosystem I re-excites electrons headed to NADP reductase, so NADPH falls; the upstream electron transport chain and proton pump can still drive some ATP synthesis. Blaming photosystem II for water splitting is the common mix-up.",
     "n": 12,
     "options": [
      "Water splitting stops while ATP synthesis continues normally.",
      "Oxygen release stops while NADPH synthesis continues normally.",
      "Proton pumping stops while NADPH synthesis continues normally.",
      "NADPH formation stops while ATP synthesis continues briefly."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Proton pumping",
     "stem": "In an illuminated chloroplast, a drug blocks the proton pump in the electron transport chain without blocking electron passage to photosystem I. Which outcome best fits the model?",
     "correct": "The proton gradient fails and ATP synthesis falls, but NADPH can form.",
     "distractors": [
      "The proton gradient fails and NADPH synthesis falls, but ATP can form.",
      "Water splitting fails and ATP synthesis falls, but NADPH can still form.",
      "Proton pumping fails and NADPH synthesis falls, but ATP can form later."
     ],
     "why": "The proton pump builds the H+ gradient that ATP synthase uses, so blocking it collapses ATP production; electrons can still reach photosystem I and NADP reductase to make NADPH. Students often confuse this with blocking ATP synthase itself.",
     "n": 13,
     "options": [
      "The proton gradient fails and NADPH synthesis falls, but ATP can form.",
      "The proton gradient fails and ATP synthesis falls, but NADPH can form.",
      "Water splitting fails and ATP synthesis falls, but NADPH can still form.",
      "Proton pumping fails and NADPH synthesis falls, but ATP can form later."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Oxygen as byproduct",
     "stem": "A sealed illuminated chamber contains a green plant, CO2, water, and mineral nutrients but no oxygen gas. After several hours, which result should be expected?",
     "correct": "Oxygen appears and glucose is made because oxygen is a byproduct.",
     "distractors": [
      "Oxygen stays absent because photosynthesis requires oxygen gas as an input.",
      "Oxygen appears but glucose still cannot form because oxygen is required.",
      "Oxygen stays absent but glucose forms because water supplies all oxygen."
     ],
     "why": "Oxygen gas is released when water is split in the light reactions; it is a byproduct, not an input, so an oxygen-free chamber still allows both O2 release and glucose synthesis. The distractors treat O2 as a Calvin-cycle reactant.",
     "n": 14,
     "options": [
      "Oxygen appears and glucose is made because oxygen is a byproduct.",
      "Oxygen appears but glucose still cannot form because oxygen is required.",
      "Oxygen stays absent because photosynthesis requires oxygen gas as an input.",
      "Oxygen stays absent but glucose forms because water supplies all oxygen."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "ATP synthase direction",
     "stem": "A student diagram shows H+ moving from the stroma into the thylakoid through ATP synthase to power ATP production. Which correction best matches the video?",
     "correct": "H+ should flow from the thylakoid back to the stroma through ATP synthase.",
     "distractors": [
      "H+ should flow from the stroma to the thylakoid through an NADP reductase enzyme.",
      "H+ should flow from the thylakoid to the stroma through NADP reductase enzyme.",
      "ATP synthase should sit in the stroma and pump H+ against its gradient."
     ],
     "why": "The electron transport chain pumps H+ into the thylakoid, creating a gradient; ATP synthase lets H+ flow back into the stroma, and that flow drives ADP phosphorylation. Reversing this direction mistakes the pump for ATP synthase.",
     "n": 15,
     "options": [
      "H+ should flow from the thylakoid to the stroma through NADP reductase enzyme.",
      "H+ should flow from the stroma to the thylakoid through an NADP reductase enzyme.",
      "H+ should flow from the thylakoid back to the stroma through ATP synthase.",
      "ATP synthase should sit in the stroma and pump H+ against its gradient."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Energy for proton pump",
     "stem": "In the light reactions, a proton pump moves H+ from the stroma into the thylakoid against its gradient. What directly provides the energy for this pumping?",
     "correct": "Excited electrons passing along the electron transport chain.",
     "distractors": [
      "ATP hydrolysis by the membrane enzyme ATP synthase.",
      "Protons flowing back through ATP synthase toward the stroma.",
      "Photons striking NADP reductase at the chain's end."
     ],
     "why": "Energy from light-excited electrons moving through the transport chain powers the H+ pump; proton flow through ATP synthase comes afterward and makes ATP. Confusing ATP with the pump's energy source reverses cause and effect.",
     "n": 16,
     "options": [
      "Photons striking NADP reductase at the chain's end.",
      "ATP hydrolysis by the membrane enzyme ATP synthase.",
      "Protons flowing back through ATP synthase toward the stroma.",
      "Excited electrons passing along the electron transport chain."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Sources for glucose",
     "stem": "A plant makes glucose during photosynthesis. Which option correctly identifies the main source of carbon, electrons with hydrogen, and usable energy for building that glucose?",
     "correct": "Carbon from CO2, electrons and hydrogen from NADPH, energy from ATP.",
     "distractors": [
      "Carbon from O2, electrons and hydrogen from ATP, energy from NADPH.",
      "Carbon from water, electrons and hydrogen from NADPH, energy from CO2.",
      "Carbon from CO2, electrons and hydrogen from ATP, energy from NADPH."
     ],
     "why": "Calvin-cycle carbon fixation puts CO2 carbon into glucose; NADPH is the reducing agent that supplies electrons and hydrogen, and ATP is the energy currency. Swapping NADPH and ATP is the common error.",
     "n": 17,
     "options": [
      "Carbon from CO2, electrons and hydrogen from NADPH, energy from ATP.",
      "Carbon from water, electrons and hydrogen from NADPH, energy from CO2.",
      "Carbon from CO2, electrons and hydrogen from ATP, energy from NADPH.",
      "Carbon from O2, electrons and hydrogen from ATP, energy from NADPH."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "NADP reduction",
     "stem": "A student writes the final light-reaction step as NADP+ + phosphate -> NADPH. Which correction best matches the video's account?",
     "correct": "An electron and H+ are added to NADP+, while phosphate is added to ADP.",
     "distractors": [
      "An electron and H+ are added to ADP, while phosphate is added to NADP+.",
      "Two electrons are added to NADP+, while phosphate is added to the ATP synthase.",
      "An electron and H+ are added to phosphate, while ADP is converted into NADPH."
     ],
     "why": "NADP reductase adds an electron and H+ to NADP+ to make NADPH; photophosphorylation separately adds phosphate to ADP to make ATP. Treating NADPH formation as phosphorylation is the misconception.",
     "n": 18,
     "options": [
      "An electron and H+ are added to ADP, while phosphate is added to NADP+.",
      "An electron and H+ are added to NADP+, while phosphate is added to ADP.",
      "An electron and H+ are added to phosphate, while ADP is converted into NADPH.",
      "Two electrons are added to NADP+, while phosphate is added to the ATP synthase."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "ADP availability",
     "stem": "Illuminated thylakoid membranes are supplied with water, NADP+, and Pi, but ADP is withheld. Which outcome should be expected?",
     "correct": "ATP synthesis stops, the proton gradient builds, and NADPH can still form.",
     "distractors": [
      "NADPH synthesis stops, the proton gradient builds, and ATP can still form.",
      "ATP synthesis stops, the proton gradient collapses, and NADPH then cannot form.",
      "ATP synthesis continues, the proton gradient collapses, and NADPH then cannot form."
     ],
     "why": "Without ADP, ATP synthase cannot phosphorylate ADP into ATP, so H+ backs up and the gradient grows; light-driven electrons can still reduce NADP+ to NADPH. Assuming ATP synthase also makes NADPH is the error.",
     "n": 19,
     "options": [
      "ATP synthesis stops, the proton gradient builds, and NADPH can still form.",
      "ATP synthesis stops, the proton gradient collapses, and NADPH then cannot form.",
      "ATP synthesis continues, the proton gradient collapses, and NADPH then cannot form.",
      "NADPH synthesis stops, the proton gradient builds, and ATP can still form."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Light requirement",
     "stem": "Isolated thylakoid membranes are kept in complete darkness with water, ADP, Pi, and NADP+. Which set of products should be detected?",
     "correct": "No oxygen, ATP, or NADPH should be detected.",
     "distractors": [
      "Oxygen and ATP, but not NADPH, should be detected.",
      "ATP and NADPH, but not oxygen, should be detected.",
      "Oxygen and NADPH, but not ATP, should be detected."
     ],
     "why": "The light reactions require photon absorption by chlorophyll to excite electrons and split water, so darkness yields no O2, ATP, or NADPH. The distractors assume individual steps can run without light energy.",
     "n": 20,
     "options": [
      "ATP and NADPH, but not oxygen, should be detected.",
      "Oxygen and NADPH, but not ATP, should be detected.",
      "Oxygen and ATP, but not NADPH, should be detected.",
      "No oxygen, ATP, or NADPH should be detected."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Chloroplast compartments",
     "stem": "A diagram labels the fluid stroma as the site of the light reactions and the thylakoid sacs as the site of the Calvin cycle. Which correction should be made?",
     "correct": "Light reactions belong on thylakoid membranes; the Calvin cycle belongs in the stroma.",
     "distractors": [
      "Light reactions belong in the stroma; the Calvin cycle belongs on thylakoid membranes.",
      "Light reactions belong in the stroma; the Calvin cycle belongs inside the thylakoid sacs.",
      "Light reactions belong on thylakoid membranes; the Calvin cycle belongs inside the thylakoid sacs."
     ],
     "why": "Thylakoid membranes house the photosystems and ATP synthase that run the light reactions, while the Calvin cycle enzymes fix CO2 in the fluid stroma. Swapping these compartments is the common location error.",
     "n": 21,
     "options": [
      "Light reactions belong on thylakoid membranes; the Calvin cycle belongs in the stroma.",
      "Light reactions belong in the stroma; the Calvin cycle belongs inside the thylakoid sacs.",
      "Light reactions belong on thylakoid membranes; the Calvin cycle belongs inside the thylakoid sacs.",
      "Light reactions belong in the stroma; the Calvin cycle belongs on thylakoid membranes."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Carrier depletion",
     "stem": "An illuminated chloroplast is making glucose steadily. The light is suddenly switched off while CO2, ADP, Pi, and NADP+ remain plentiful. Which immediate outcome best fits the two-stage model?",
     "correct": "Calvin-cycle glucose output continues briefly using stored ATP and NADPH.",
     "distractors": [
      "Calvin-cycle glucose output stops instantly because photons directly drive it.",
      "Light reactions keep making ATP and NADPH by splitting stored water.",
      "Calvin-cycle glucose output stops because ATP synthase suddenly reverses direction."
     ],
     "why": "The Calvin cycle does not use photons directly; it keeps fixing CO2 as long as ATP and NADPH remain, then slows when those carriers run out. The misconception is that light must strike the Calvin cycle for it to run.",
     "n": 22,
     "options": [
      "Calvin-cycle glucose output continues briefly using stored ATP and NADPH.",
      "Calvin-cycle glucose output stops because ATP synthase suddenly reverses direction.",
      "Light reactions keep making ATP and NADPH by splitting stored water.",
      "Calvin-cycle glucose output stops instantly because photons directly drive it."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Light-reaction order",
     "stem": "Isolated thylakoids receive a brief light flash, and sensors record first appearance: O2 at 0.2 ms, a H+ rise inside the thylakoid at 0.5 ms, ATP at 1.0 ms, and NADPH at 1.5 ms. Which sequence is best supported by these timings?",
     "correct": "O2 release → H+ gradient → ATP → NADPH",
     "distractors": [
      "H+ gradient → O2 release → ATP → NADPH",
      "ATP → H+ gradient → O2 release → NADPH",
      "NADPH → ATP → H+ gradient → O2 release"
     ],
     "why": "Water splitting releases O2 before electron transport builds the H+ gradient that drives ATP synthesis; NADPH forms when electrons reach NADP+. Placing ATP before the gradient reverses chemiosmosis.",
     "n": 23,
     "options": [
      "NADPH → ATP → H+ gradient → O2 release",
      "ATP → H+ gradient → O2 release → NADPH",
      "H+ gradient → O2 release → ATP → NADPH",
      "O2 release → H+ gradient → ATP → NADPH"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Chemiosmosis evidence",
     "stem": "Illuminated thylakoids with ADP, Pi, and NADP+ are tested. Control: H+ high inside, ATP 100, NADPH 100, O2 100. Adding a H+ leak: H+ low inside, ATP 5, NADPH 100, O2 100. Which conclusion fits best?",
     "correct": "H+ flow through ATP synthase drives ATP synthesis; NADPH and O2 form.",
     "distractors": [
      "NADPH synthesis requires the H+ gradient, so NADPH should also fall too.",
      "The H+ leak blocks water splitting, so O2 release should fall too.",
      "ATP synthesis occurs before the H+ gradient, so the leak is irrelevant."
     ],
     "why": "A H+ leak collapses the gradient and cuts ATP while NADPH and O2 remain high; this shows ATP synthesis depends on H+ flow through ATP synthase, not on NADPH formation.",
     "n": 24,
     "options": [
      "The H+ leak blocks water splitting, so O2 release should fall too.",
      "ATP synthesis occurs before the H+ gradient, so the leak is irrelevant.",
      "H+ flow through ATP synthase drives ATP synthesis; NADPH and O2 form.",
      "NADPH synthesis requires the H+ gradient, so NADPH should also fall too."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Chloroplast fractions",
     "stem": "Four CO2 tubes are measured after 30 min. Tube 1: thylakoids + stroma + light + ADP, Pi, NADP+ → O2 high, glucose high. Tube 2: thylakoids only + same → O2 high, glucose zero. Tube 3: stroma only + ATP + NADPH, dark → O2 zero, glucose high. Tube 4: stroma only + ATP + NADPH, light → O2 zero, glucose high. Which conclusion fits?",
     "correct": "Thylakoids release O2 and make carriers; stroma fixes CO2 without light.",
     "distractors": [
      "Stroma releases O2 in light but cannot make any glucose alone.",
      "Calvin cycle requires both light and thylakoid membranes to make glucose.",
      "Thylakoids also make glucose readily whenever ATP and NADPH are supplied."
     ],
     "why": "Tube 2 shows O2 release needs thylakoids, while Tubes 3–4 show glucose formation needs stroma plus ATP/NADPH and not light. This separates the two stages and refutes the idea that the Calvin cycle needs light directly.",
     "n": 25,
     "options": [
      "Calvin cycle requires both light and thylakoid membranes to make glucose.",
      "Thylakoids release O2 and make carriers; stroma fixes CO2 without light.",
      "Thylakoids also make glucose readily whenever ATP and NADPH are supplied.",
      "Stroma releases O2 in light but cannot make any glucose alone."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "CO2 dependence",
     "stem": "Illuminated chloroplasts are given water, ADP, Pi, and NADP+. CO2 is varied. At 0% CO2: O2 release 100, glucose 0. At 0.5% CO2: O2 release 100, glucose 60. At 2% CO2: O2 release 100, glucose 100. Which conclusion fits these data?",
     "correct": "CO2 is needed for glucose formation, not for O2 release by light reactions.",
     "distractors": [
      "CO2 is the source of the O2 gas released during the light reactions.",
      "O2 release always increases steadily with CO2 concentration while glucose output stays constant.",
      "Glucose forms readily with no CO2 whenever the light intensity is high enough."
     ],
     "why": "O2 stays at 100 as CO2 rises while glucose rises from 0 to 100; O2 comes from water splitting in the light reactions, while CO2 supplies carbon for glucose in the Calvin cycle.",
     "n": 26,
     "options": [
      "Glucose forms readily with no CO2 whenever the light intensity is high enough.",
      "CO2 is the source of the O2 gas released during the light reactions.",
      "CO2 is needed for glucose formation, not for O2 release by light reactions.",
      "O2 release always increases steadily with CO2 concentration while glucose output stays constant."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Carrier requirements",
     "stem": "Stroma is supplied with CO2 and tested in darkness. After 1 h, glucose is: ATP + NADPH, 100; ATP only, 0; NADPH only, 0; neither, 0. A tube with light but neither carrier also gives 0. Which conclusion is best supported?",
     "correct": "Calvin cycle needs both ATP and NADPH; light alone cannot replace either.",
     "distractors": [
      "ATP alone can fix CO2 when light is also present in stroma.",
      "NADPH alone supplies both the electrons and phosphate needed for making glucose.",
      "The Calvin cycle requires light and makes its own ATP and NADPH."
     ],
     "why": "Only the tube with both carriers makes glucose, even in darkness, so the Calvin cycle depends on ATP and NADPH rather than light itself; each carrier supplies a different requirement.",
     "n": 27,
     "options": [
      "Calvin cycle needs both ATP and NADPH; light alone cannot replace either.",
      "The Calvin cycle requires light and makes its own ATP and NADPH.",
      "ATP alone can fix CO2 when light is also present in stroma.",
      "NADPH alone supplies both the electrons and phosphate needed for making glucose."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Proton-pump energy",
     "stem": "In illuminated thylakoids, electron flow, H+ inside, and ATP are measured. Control: electron flow 100, H+ inside high, ATP 100. A drug blocks electron transfer just before the proton pump: electron flow 5, H+ inside low, ATP 5. Which conclusion fits?",
     "correct": "Electron transport powers H+ pumping, and the gradient then drives ATP synthesis.",
     "distractors": [
      "The proton pump uses ATP hydrolysis to move H+ against its gradient.",
      "Light directly pumps H+ without any electron transport through the protein chain.",
      "ATP synthesis powers the electron transport chain that builds the H+ gradient."
     ],
     "why": "Blocking electron transfer before the pump lowers H+ inside and ATP together, supporting the chain as the pump's energy source; ATP hydrolysis is a misconception about the pump.",
     "n": 28,
     "options": [
      "Electron transport powers H+ pumping, and the gradient then drives ATP synthesis.",
      "The proton pump uses ATP hydrolysis to move H+ against its gradient.",
      "ATP synthesis powers the electron transport chain that builds the H+ gradient.",
      "Light directly pumps H+ without any electron transport through the protein chain."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Photosystem I role",
     "stem": "Thylakoids with water, ADP, Pi, and NADP+ are illuminated. With light exciting photosystem II only: O2 100, NADPH 0. With light exciting both photosystems: O2 100, NADPH 100. Which conclusion fits?",
     "correct": "Photosystem I must absorb light to re-excite electrons for NADPH formation.",
     "distractors": [
      "Photosystem II alone can reduce NADP+ to NADPH by splitting water.",
      "Water splitting requires photosystem I, so O2 release should also stop.",
      "ATP and NADPH are made by photosystem II during water splitting."
     ],
     "why": "O2 stays high when only PSII is excited, but NADPH appears only when PSI absorbs light and re-excites the electron toward NADP+; PSII alone does not reduce NADP+.",
     "n": 29,
     "options": [
      "ATP and NADPH are made by photosystem II during water splitting.",
      "Photosystem II alone can reduce NADP+ to NADPH by splitting water.",
      "Photosystem I must absorb light to re-excite electrons for NADPH formation.",
      "Water splitting requires photosystem I, so O2 release should also stop."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Carrier consumption",
     "stem": "Illuminated chloroplasts are given CO2, ADP, Pi, and NADP+. Before CO2 is added: ATP 100, NADPH 100, glucose 0. Five minutes after CO2 is added: ATP 20, NADPH 20, glucose 80. Which conclusion best fits?",
     "correct": "Calvin cycle consumes ATP and NADPH while fixing CO2 into glucose.",
     "distractors": [
      "Light reactions halt with CO2, so both ATP and NADPH fall.",
      "NADPH is the energy currency, so it is consumed before ATP.",
      "Glucose forms first, and ATP and NADPH then make new CO2."
     ],
     "why": "Adding CO2 lets the Calvin cycle run, so both carriers drop as glucose rises; ATP and NADPH are consumed by carbon fixation, not produced by it. Calling NADPH the energy currency confuses its reducing role with ATP.",
     "n": 30,
     "options": [
      "Glucose forms first, and ATP and NADPH then make new CO2.",
      "Calvin cycle consumes ATP and NADPH while fixing CO2 into glucose.",
      "Light reactions halt with CO2, so both ATP and NADPH fall.",
      "NADPH is the energy currency, so it is consumed before ATP."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "NADP+ acceptor",
     "stem": "Illuminated thylakoids with water and ADP/Pi are tested. With NADP+: O2 100, ATP 100, NADPH 100. Without NADP+: O2 10, ATP 10, NADPH 0. Which conclusion best fits these data?",
     "correct": "NADP+ is the final electron acceptor; without it electron flow and ATP fall.",
     "distractors": [
      "NADP+ is needed to split water, so O2 release depends directly on it.",
      "ATP synthesis requires NADP+ as a phosphate donor, not as an electron acceptor.",
      "NADPH forms without NADP+ when water directly supplies electrons to the ATP synthase."
     ],
     "why": "NADP+ is reduced to NADPH at the end of the chain; without it electron flow backs up, lowering O2 release and ATP, so NADP+ acts as the electron acceptor.",
     "n": 31,
     "options": [
      "ATP synthesis requires NADP+ as a phosphate donor, not as an electron acceptor.",
      "NADP+ is the final electron acceptor; without it electron flow and ATP fall.",
      "NADPH forms without NADP+ when water directly supplies electrons to the ATP synthase.",
      "NADP+ is needed to split water, so O2 release depends directly on it."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Proton direction",
     "stem": "In illuminated thylakoids, pH is measured inside and outside. In darkness: inside pH 7, outside pH 7. In light: inside pH 5, outside pH 8, ATP high. With ATP synthase blocked in light: inside pH 5, outside pH 8, ATP zero. Which conclusion fits?",
     "correct": "Light moves H+ from outside to inside; H+ flow through ATP synthase makes ATP.",
     "distractors": [
      "Light moves H+ from inside to outside; ATP synthase then pumps H+ back inside.",
      "ATP synthase builds the H+ gradient, and light then drives H+ back through it.",
      "Blocking ATP synthase stops the H+ gradient, so the inside pH returns to 7."
     ],
     "why": "Light lowers inside pH and raises outside pH, showing H+ pumped inward; blocking ATP synthase leaves the gradient intact but stops ATP, so flow through that enzyme makes ATP.",
     "n": 32,
     "options": [
      "Light moves H+ from outside to inside; H+ flow through ATP synthase makes ATP.",
      "Blocking ATP synthase stops the H+ gradient, so the inside pH returns to 7.",
      "ATP synthase builds the H+ gradient, and light then drives H+ back through it.",
      "Light moves H+ from inside to outside; ATP synthase then pumps H+ back inside."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Oxygen source ranking",
     "stem": "A global survey estimates yearly oxygen release: open-ocean cyanobacteria 55%, land plants 40%, coastal green algae 5%. Which conclusion best matches the video's account of atmospheric oxygen?",
     "correct": "Ocean cyanobacteria are the largest source of atmospheric oxygen.",
     "distractors": [
      "Land plants are the largest source of atmospheric oxygen.",
      "Green algae are the largest source of atmospheric oxygen.",
      "Atmospheric oxygen comes mainly from carbon dioxide, not water."
     ],
     "why": "The table ranks open-ocean cyanobacteria highest, matching the video's point that most atmospheric oxygen comes from ocean cyanobacteria; land plants and green algae are smaller contributors.",
     "n": 33,
     "options": [
      "Atmospheric oxygen comes mainly from carbon dioxide, not water.",
      "Green algae are the largest source of atmospheric oxygen.",
      "Ocean cyanobacteria are the largest source of atmospheric oxygen.",
      "Land plants are the largest source of atmospheric oxygen."
     ],
     "answer": "C"
    }
   ]
  }
 ],
 "questions": [
  {
   "course": "AP Biology",
   "unit": "Photosynthetic organisms",
   "stem": "A microscope slide shows a single-celled organism with a nucleus and chloroplasts; in light it releases O2 and takes up CO2. Which identification matches the video's examples?",
   "correct": "green alga, a eukaryotic protist",
   "distractors": [
    "cyanobacterium, a prokaryotic single cell",
    "plant, a multicellular photosynthetic eukaryote",
    "fungus, a heterotrophic eukaryotic decomposer"
   ],
   "why": "The cell has a nucleus and chloroplasts, matching the video's single-celled eukaryotic green alga; cyanobacteria lack a nucleus, plants are multicellular, and fungi do not photosynthesize.",
   "n": 1,
   "options": [
    "plant, a multicellular photosynthetic eukaryote",
    "cyanobacterium, a prokaryotic single cell",
    "fungus, a heterotrophic eukaryotic decomposer",
    "green alga, a eukaryotic protist"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Chemiosmosis",
   "stem": "In an illuminated chloroplast, H+ flows from high to low concentration through ATP synthase, and that flow drives ADP phosphorylation. Which single term names the flow-driven mechanism?",
   "correct": "chemiosmosis",
   "distractors": [
    "photophosphorylation",
    "phosphorylation",
    "photolysis"
   ],
   "why": "Chemiosmosis is using H+ flow from high to low concentration to do work, here ATP synthesis; photophosphorylation names the phosphate addition itself, and photolysis is water splitting.",
   "n": 2,
   "options": [
    "phosphorylation",
    "chemiosmosis",
    "photophosphorylation",
    "photolysis"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Thylakoid structure",
   "stem": "In a chloroplast diagram, a pointer marks one flattened, disc-shaped sac rather than the whole stack. Which label-and-function pair belongs at that pointer?",
   "correct": "thylakoid; light reactions on its membrane",
   "distractors": [
    "granum; light reactions on its membrane",
    "stroma; Calvin cycle in its fluid",
    "thylakoid; Calvin cycle in its fluid"
   ],
   "why": "A single disc-shaped sac is a thylakoid, and light reactions occur on its membrane; a granum is a stack and the stroma is the fluid where the Calvin cycle runs.",
   "n": 3,
   "options": [
    "granum; light reactions on its membrane",
    "stroma; Calvin cycle in its fluid",
    "thylakoid; Calvin cycle in its fluid",
    "thylakoid; light reactions on its membrane"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Photosynthesis summary equation",
   "stem": "A student writes the video's summary equation using six molecules of each input. After the overall process, which products should be listed, and what supplied the energy?",
   "correct": "one glucose and six oxygen; light energy",
   "distractors": [
    "six glucose and one oxygen; light energy",
    "one glucose and six oxygen; ATP only",
    "six glucose and six oxygen; light energy"
   ],
   "why": "The summary equation is 6 CO2 + 6 H2O -> glucose + 6 O2 driven by light, so six of each input gives one glucose and six oxygen; ATP is an internal carrier, not the original energy input.",
   "n": 4,
   "options": [
    "one glucose and six oxygen; ATP only",
    "six glucose and one oxygen; light energy",
    "six glucose and six oxygen; light energy",
    "one glucose and six oxygen; light energy"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Calvin cycle gist",
   "stem": "A study group starts drawing every intermediate of the Calvin cycle. The teacher says the video requires only the gist. Which summary should replace their detailed chart?",
   "correct": "ATP and NADPH drive CO2 fixation into glucose",
   "distractors": [
    "light and water split CO2 directly into glucose",
    "chlorophyll absorbs photons and fixes CO2 in stroma",
    "photosystem II uses ATP splitting water into O2"
   ],
   "why": "The video's gist is that ATP and NADPH from the light reactions drive CO2 fixation into glucose; detailed intermediates need not be memorized. Other options make CO2 split directly or misuse ATP/chlorophyll.",
   "n": 5,
   "options": [
    "photosystem II uses ATP splitting water into O2",
    "chlorophyll absorbs photons and fixes CO2 in stroma",
    "ATP and NADPH drive CO2 fixation into glucose",
    "light and water split CO2 directly into glucose"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Water splitting",
   "stem": "In an illuminated thylakoid, water is split into electrons, H+, and O2. Which outcome correctly accounts for what happens to these three products?",
   "correct": "electrons replace lost photosystem II electrons; H+ join the gradient; O2 leaves as byproduct",
   "distractors": [
    "electrons join the gradient; H+ replace lost photosystem II electrons; O2 leaves as byproduct",
    "electrons replace lost photosystem II electrons; H+ leave as byproduct; O2 join the gradient",
    "electrons directly form ATP; H+ join the gradient; O2 replaces lost photosystem II electrons"
   ],
   "why": "Water splitting supplies electrons to replace those lost from photosystem II, releases H+ that add to the proton gradient, and gives O2 as a byproduct; distractors swap these three roles.",
   "n": 6,
   "options": [
    "electrons replace lost photosystem II electrons; H+ leave as byproduct; O2 join the gradient",
    "electrons replace lost photosystem II electrons; H+ join the gradient; O2 leaves as byproduct",
    "electrons join the gradient; H+ replace lost photosystem II electrons; O2 leaves as byproduct",
    "electrons directly form ATP; H+ join the gradient; O2 replaces lost photosystem II electrons"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Proton gradient",
   "stem": "A pH-sensitive dye shows the thylakoid interior becoming more acidic during illumination while the stroma becomes less acidic. Which transport event best explains this observation?",
   "correct": "H+ pumped from stroma into thylakoid",
   "distractors": [
    "H+ pumped from thylakoid into stroma",
    "O2 pumped from stroma into thylakoid",
    "electrons pumped from stroma into thylakoid"
   ],
   "why": "The proton pump moves H+ from the stroma into the thylakoid against its gradient, so the interior becomes more acidic; a reversed pump or a wrong particle would not produce this pH pattern.",
   "n": 7,
   "options": [
    "O2 pumped from stroma into thylakoid",
    "electrons pumped from stroma into thylakoid",
    "H+ pumped from stroma into thylakoid",
    "H+ pumped from thylakoid into stroma"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Chloroplast compartments",
   "stem": "A chloroplast is cut so thylakoid membranes are separated from stroma but remain sealed and illuminated. ATP and NADPH appear, yet no glucose forms. What is missing?",
   "correct": "stroma enzymes for the Calvin cycle",
   "distractors": [
    "thylakoid chlorophyll needed for light absorption",
    "water molecules needed for oxygen release",
    "ADP molecules needed for ATP formation"
   ],
   "why": "Isolated thylakoids can make ATP and NADPH, but the Calvin cycle enzymes that fix CO2 into glucose sit in the stroma, so their absence blocks glucose formation.",
   "n": 8,
   "options": [
    "water molecules needed for oxygen release",
    "stroma enzymes for the Calvin cycle",
    "ADP molecules needed for ATP formation",
    "thylakoid chlorophyll needed for light absorption"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Electron transport path",
   "stem": "An electron starts in water and ends in NADPH during the light reactions. Which ordered path matches the video's sequence?",
   "correct": "water -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
   "distractors": [
    "water -> photosystem I -> electron transport chain -> photosystem II -> NADP+",
    "CO2 -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
    "water -> photosystem II -> photosystem I -> electron transport chain -> NADP+"
   ],
   "why": "Water donates electrons to photosystem II; the electron goes through the transport chain to photosystem I, then to NADP+ to form NADPH. Other paths reverse the photosystems, skip the chain, or wrongly use CO2.",
   "n": 9,
   "options": [
    "water -> photosystem II -> photosystem I -> electron transport chain -> NADP+",
    "water -> photosystem I -> electron transport chain -> photosystem II -> NADP+",
    "water -> photosystem II -> electron transport chain -> photosystem I -> NADP+",
    "CO2 -> photosystem II -> electron transport chain -> photosystem I -> NADP+"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Carbon source for growth",
   "stem": "A seedling in a sealed chamber gains dry mass over ten days; carbon dioxide is the only added carbon source. Which explanation matches the video?",
   "correct": "light energy builds carbon-containing carbohydrate molecules from CO2",
   "distractors": [
    "water supplies the carbon that becomes carbohydrate molecules",
    "oxygen supplies the carbon that becomes carbohydrate molecules",
    "light energy splits CO2 directly into carbohydrate molecules"
   ],
   "why": "Carbon in new carbohydrate comes from CO2 fixed using energy from light, so dry mass increases as carbon-containing molecules are built; water and oxygen do not supply carbon, and CO2 is not split directly.",
   "n": 10,
   "options": [
    "light energy builds carbon-containing carbohydrate molecules from CO2",
    "light energy splits CO2 directly into carbohydrate molecules",
    "water supplies the carbon that becomes carbohydrate molecules",
    "oxygen supplies the carbon that becomes carbohydrate molecules"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Light vs dark stages",
   "stem": "A plant is sealed in complete darkness for two hours with ample CO2 and water. Which outcome should be expected from the two-stage model?",
   "correct": "Calvin cycle stops after ATP and NADPH are depleted",
   "distractors": [
    "light reactions stop, but ATP and NADPH never deplete",
    "Calvin cycle continues by using CO2 and water directly",
    "light reactions continue using CO2 as the electron source"
   ],
   "why": "Without light, the light reactions stop and the Calvin cycle can run only until ATP and NADPH are used up; other options let carriers persist, let Calvin use CO2 directly, or use CO2 as electron donor.",
   "n": 11,
   "options": [
    "light reactions stop, but ATP and NADPH never deplete",
    "Calvin cycle continues by using CO2 and water directly",
    "light reactions continue using CO2 as the electron source",
    "Calvin cycle stops after ATP and NADPH are depleted"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Photosystem I",
   "stem": "A drug prevents photosystem I from absorbing photons, but photosystem II and the electron transport chain that feeds it still operate initially. Which immediate outcome is most likely?",
   "correct": "NADPH formation stops while ATP synthesis continues briefly.",
   "distractors": [
    "Water splitting stops while ATP synthesis continues normally.",
    "Oxygen release stops while NADPH synthesis continues normally.",
    "Proton pumping stops while NADPH synthesis continues normally."
   ],
   "why": "Photosystem I re-excites electrons headed to NADP reductase, so NADPH falls; the upstream electron transport chain and proton pump can still drive some ATP synthesis. Blaming photosystem II for water splitting is the common mix-up.",
   "n": 12,
   "options": [
    "Water splitting stops while ATP synthesis continues normally.",
    "Oxygen release stops while NADPH synthesis continues normally.",
    "Proton pumping stops while NADPH synthesis continues normally.",
    "NADPH formation stops while ATP synthesis continues briefly."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Proton pumping",
   "stem": "In an illuminated chloroplast, a drug blocks the proton pump in the electron transport chain without blocking electron passage to photosystem I. Which outcome best fits the model?",
   "correct": "The proton gradient fails and ATP synthesis falls, but NADPH can form.",
   "distractors": [
    "The proton gradient fails and NADPH synthesis falls, but ATP can form.",
    "Water splitting fails and ATP synthesis falls, but NADPH can still form.",
    "Proton pumping fails and NADPH synthesis falls, but ATP can form later."
   ],
   "why": "The proton pump builds the H+ gradient that ATP synthase uses, so blocking it collapses ATP production; electrons can still reach photosystem I and NADP reductase to make NADPH. Students often confuse this with blocking ATP synthase itself.",
   "n": 13,
   "options": [
    "The proton gradient fails and NADPH synthesis falls, but ATP can form.",
    "The proton gradient fails and ATP synthesis falls, but NADPH can form.",
    "Water splitting fails and ATP synthesis falls, but NADPH can still form.",
    "Proton pumping fails and NADPH synthesis falls, but ATP can form later."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Oxygen as byproduct",
   "stem": "A sealed illuminated chamber contains a green plant, CO2, water, and mineral nutrients but no oxygen gas. After several hours, which result should be expected?",
   "correct": "Oxygen appears and glucose is made because oxygen is a byproduct.",
   "distractors": [
    "Oxygen stays absent because photosynthesis requires oxygen gas as an input.",
    "Oxygen appears but glucose still cannot form because oxygen is required.",
    "Oxygen stays absent but glucose forms because water supplies all oxygen."
   ],
   "why": "Oxygen gas is released when water is split in the light reactions; it is a byproduct, not an input, so an oxygen-free chamber still allows both O2 release and glucose synthesis. The distractors treat O2 as a Calvin-cycle reactant.",
   "n": 14,
   "options": [
    "Oxygen appears and glucose is made because oxygen is a byproduct.",
    "Oxygen appears but glucose still cannot form because oxygen is required.",
    "Oxygen stays absent because photosynthesis requires oxygen gas as an input.",
    "Oxygen stays absent but glucose forms because water supplies all oxygen."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "ATP synthase direction",
   "stem": "A student diagram shows H+ moving from the stroma into the thylakoid through ATP synthase to power ATP production. Which correction best matches the video?",
   "correct": "H+ should flow from the thylakoid back to the stroma through ATP synthase.",
   "distractors": [
    "H+ should flow from the stroma to the thylakoid through an NADP reductase enzyme.",
    "H+ should flow from the thylakoid to the stroma through NADP reductase enzyme.",
    "ATP synthase should sit in the stroma and pump H+ against its gradient."
   ],
   "why": "The electron transport chain pumps H+ into the thylakoid, creating a gradient; ATP synthase lets H+ flow back into the stroma, and that flow drives ADP phosphorylation. Reversing this direction mistakes the pump for ATP synthase.",
   "n": 15,
   "options": [
    "H+ should flow from the thylakoid to the stroma through NADP reductase enzyme.",
    "H+ should flow from the stroma to the thylakoid through an NADP reductase enzyme.",
    "H+ should flow from the thylakoid back to the stroma through ATP synthase.",
    "ATP synthase should sit in the stroma and pump H+ against its gradient."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Energy for proton pump",
   "stem": "In the light reactions, a proton pump moves H+ from the stroma into the thylakoid against its gradient. What directly provides the energy for this pumping?",
   "correct": "Excited electrons passing along the electron transport chain.",
   "distractors": [
    "ATP hydrolysis by the membrane enzyme ATP synthase.",
    "Protons flowing back through ATP synthase toward the stroma.",
    "Photons striking NADP reductase at the chain's end."
   ],
   "why": "Energy from light-excited electrons moving through the transport chain powers the H+ pump; proton flow through ATP synthase comes afterward and makes ATP. Confusing ATP with the pump's energy source reverses cause and effect.",
   "n": 16,
   "options": [
    "Photons striking NADP reductase at the chain's end.",
    "ATP hydrolysis by the membrane enzyme ATP synthase.",
    "Protons flowing back through ATP synthase toward the stroma.",
    "Excited electrons passing along the electron transport chain."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Sources for glucose",
   "stem": "A plant makes glucose during photosynthesis. Which option correctly identifies the main source of carbon, electrons with hydrogen, and usable energy for building that glucose?",
   "correct": "Carbon from CO2, electrons and hydrogen from NADPH, energy from ATP.",
   "distractors": [
    "Carbon from O2, electrons and hydrogen from ATP, energy from NADPH.",
    "Carbon from water, electrons and hydrogen from NADPH, energy from CO2.",
    "Carbon from CO2, electrons and hydrogen from ATP, energy from NADPH."
   ],
   "why": "Calvin-cycle carbon fixation puts CO2 carbon into glucose; NADPH is the reducing agent that supplies electrons and hydrogen, and ATP is the energy currency. Swapping NADPH and ATP is the common error.",
   "n": 17,
   "options": [
    "Carbon from CO2, electrons and hydrogen from NADPH, energy from ATP.",
    "Carbon from water, electrons and hydrogen from NADPH, energy from CO2.",
    "Carbon from CO2, electrons and hydrogen from ATP, energy from NADPH.",
    "Carbon from O2, electrons and hydrogen from ATP, energy from NADPH."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "NADP reduction",
   "stem": "A student writes the final light-reaction step as NADP+ + phosphate -> NADPH. Which correction best matches the video's account?",
   "correct": "An electron and H+ are added to NADP+, while phosphate is added to ADP.",
   "distractors": [
    "An electron and H+ are added to ADP, while phosphate is added to NADP+.",
    "Two electrons are added to NADP+, while phosphate is added to the ATP synthase.",
    "An electron and H+ are added to phosphate, while ADP is converted into NADPH."
   ],
   "why": "NADP reductase adds an electron and H+ to NADP+ to make NADPH; photophosphorylation separately adds phosphate to ADP to make ATP. Treating NADPH formation as phosphorylation is the misconception.",
   "n": 18,
   "options": [
    "An electron and H+ are added to ADP, while phosphate is added to NADP+.",
    "An electron and H+ are added to NADP+, while phosphate is added to ADP.",
    "An electron and H+ are added to phosphate, while ADP is converted into NADPH.",
    "Two electrons are added to NADP+, while phosphate is added to the ATP synthase."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "ADP availability",
   "stem": "Illuminated thylakoid membranes are supplied with water, NADP+, and Pi, but ADP is withheld. Which outcome should be expected?",
   "correct": "ATP synthesis stops, the proton gradient builds, and NADPH can still form.",
   "distractors": [
    "NADPH synthesis stops, the proton gradient builds, and ATP can still form.",
    "ATP synthesis stops, the proton gradient collapses, and NADPH then cannot form.",
    "ATP synthesis continues, the proton gradient collapses, and NADPH then cannot form."
   ],
   "why": "Without ADP, ATP synthase cannot phosphorylate ADP into ATP, so H+ backs up and the gradient grows; light-driven electrons can still reduce NADP+ to NADPH. Assuming ATP synthase also makes NADPH is the error.",
   "n": 19,
   "options": [
    "ATP synthesis stops, the proton gradient builds, and NADPH can still form.",
    "ATP synthesis stops, the proton gradient collapses, and NADPH then cannot form.",
    "ATP synthesis continues, the proton gradient collapses, and NADPH then cannot form.",
    "NADPH synthesis stops, the proton gradient builds, and ATP can still form."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Light requirement",
   "stem": "Isolated thylakoid membranes are kept in complete darkness with water, ADP, Pi, and NADP+. Which set of products should be detected?",
   "correct": "No oxygen, ATP, or NADPH should be detected.",
   "distractors": [
    "Oxygen and ATP, but not NADPH, should be detected.",
    "ATP and NADPH, but not oxygen, should be detected.",
    "Oxygen and NADPH, but not ATP, should be detected."
   ],
   "why": "The light reactions require photon absorption by chlorophyll to excite electrons and split water, so darkness yields no O2, ATP, or NADPH. The distractors assume individual steps can run without light energy.",
   "n": 20,
   "options": [
    "ATP and NADPH, but not oxygen, should be detected.",
    "Oxygen and NADPH, but not ATP, should be detected.",
    "Oxygen and ATP, but not NADPH, should be detected.",
    "No oxygen, ATP, or NADPH should be detected."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Chloroplast compartments",
   "stem": "A diagram labels the fluid stroma as the site of the light reactions and the thylakoid sacs as the site of the Calvin cycle. Which correction should be made?",
   "correct": "Light reactions belong on thylakoid membranes; the Calvin cycle belongs in the stroma.",
   "distractors": [
    "Light reactions belong in the stroma; the Calvin cycle belongs on thylakoid membranes.",
    "Light reactions belong in the stroma; the Calvin cycle belongs inside the thylakoid sacs.",
    "Light reactions belong on thylakoid membranes; the Calvin cycle belongs inside the thylakoid sacs."
   ],
   "why": "Thylakoid membranes house the photosystems and ATP synthase that run the light reactions, while the Calvin cycle enzymes fix CO2 in the fluid stroma. Swapping these compartments is the common location error.",
   "n": 21,
   "options": [
    "Light reactions belong on thylakoid membranes; the Calvin cycle belongs in the stroma.",
    "Light reactions belong in the stroma; the Calvin cycle belongs inside the thylakoid sacs.",
    "Light reactions belong on thylakoid membranes; the Calvin cycle belongs inside the thylakoid sacs.",
    "Light reactions belong in the stroma; the Calvin cycle belongs on thylakoid membranes."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Carrier depletion",
   "stem": "An illuminated chloroplast is making glucose steadily. The light is suddenly switched off while CO2, ADP, Pi, and NADP+ remain plentiful. Which immediate outcome best fits the two-stage model?",
   "correct": "Calvin-cycle glucose output continues briefly using stored ATP and NADPH.",
   "distractors": [
    "Calvin-cycle glucose output stops instantly because photons directly drive it.",
    "Light reactions keep making ATP and NADPH by splitting stored water.",
    "Calvin-cycle glucose output stops because ATP synthase suddenly reverses direction."
   ],
   "why": "The Calvin cycle does not use photons directly; it keeps fixing CO2 as long as ATP and NADPH remain, then slows when those carriers run out. The misconception is that light must strike the Calvin cycle for it to run.",
   "n": 22,
   "options": [
    "Calvin-cycle glucose output continues briefly using stored ATP and NADPH.",
    "Calvin-cycle glucose output stops because ATP synthase suddenly reverses direction.",
    "Light reactions keep making ATP and NADPH by splitting stored water.",
    "Calvin-cycle glucose output stops instantly because photons directly drive it."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Light-reaction order",
   "stem": "Isolated thylakoids receive a brief light flash, and sensors record first appearance: O2 at 0.2 ms, a H+ rise inside the thylakoid at 0.5 ms, ATP at 1.0 ms, and NADPH at 1.5 ms. Which sequence is best supported by these timings?",
   "correct": "O2 release → H+ gradient → ATP → NADPH",
   "distractors": [
    "H+ gradient → O2 release → ATP → NADPH",
    "ATP → H+ gradient → O2 release → NADPH",
    "NADPH → ATP → H+ gradient → O2 release"
   ],
   "why": "Water splitting releases O2 before electron transport builds the H+ gradient that drives ATP synthesis; NADPH forms when electrons reach NADP+. Placing ATP before the gradient reverses chemiosmosis.",
   "n": 23,
   "options": [
    "NADPH → ATP → H+ gradient → O2 release",
    "ATP → H+ gradient → O2 release → NADPH",
    "H+ gradient → O2 release → ATP → NADPH",
    "O2 release → H+ gradient → ATP → NADPH"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Chemiosmosis evidence",
   "stem": "Illuminated thylakoids with ADP, Pi, and NADP+ are tested. Control: H+ high inside, ATP 100, NADPH 100, O2 100. Adding a H+ leak: H+ low inside, ATP 5, NADPH 100, O2 100. Which conclusion fits best?",
   "correct": "H+ flow through ATP synthase drives ATP synthesis; NADPH and O2 form.",
   "distractors": [
    "NADPH synthesis requires the H+ gradient, so NADPH should also fall too.",
    "The H+ leak blocks water splitting, so O2 release should fall too.",
    "ATP synthesis occurs before the H+ gradient, so the leak is irrelevant."
   ],
   "why": "A H+ leak collapses the gradient and cuts ATP while NADPH and O2 remain high; this shows ATP synthesis depends on H+ flow through ATP synthase, not on NADPH formation.",
   "n": 24,
   "options": [
    "The H+ leak blocks water splitting, so O2 release should fall too.",
    "ATP synthesis occurs before the H+ gradient, so the leak is irrelevant.",
    "H+ flow through ATP synthase drives ATP synthesis; NADPH and O2 form.",
    "NADPH synthesis requires the H+ gradient, so NADPH should also fall too."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Chloroplast fractions",
   "stem": "Four CO2 tubes are measured after 30 min. Tube 1: thylakoids + stroma + light + ADP, Pi, NADP+ → O2 high, glucose high. Tube 2: thylakoids only + same → O2 high, glucose zero. Tube 3: stroma only + ATP + NADPH, dark → O2 zero, glucose high. Tube 4: stroma only + ATP + NADPH, light → O2 zero, glucose high. Which conclusion fits?",
   "correct": "Thylakoids release O2 and make carriers; stroma fixes CO2 without light.",
   "distractors": [
    "Stroma releases O2 in light but cannot make any glucose alone.",
    "Calvin cycle requires both light and thylakoid membranes to make glucose.",
    "Thylakoids also make glucose readily whenever ATP and NADPH are supplied."
   ],
   "why": "Tube 2 shows O2 release needs thylakoids, while Tubes 3–4 show glucose formation needs stroma plus ATP/NADPH and not light. This separates the two stages and refutes the idea that the Calvin cycle needs light directly.",
   "n": 25,
   "options": [
    "Calvin cycle requires both light and thylakoid membranes to make glucose.",
    "Thylakoids release O2 and make carriers; stroma fixes CO2 without light.",
    "Thylakoids also make glucose readily whenever ATP and NADPH are supplied.",
    "Stroma releases O2 in light but cannot make any glucose alone."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "CO2 dependence",
   "stem": "Illuminated chloroplasts are given water, ADP, Pi, and NADP+. CO2 is varied. At 0% CO2: O2 release 100, glucose 0. At 0.5% CO2: O2 release 100, glucose 60. At 2% CO2: O2 release 100, glucose 100. Which conclusion fits these data?",
   "correct": "CO2 is needed for glucose formation, not for O2 release by light reactions.",
   "distractors": [
    "CO2 is the source of the O2 gas released during the light reactions.",
    "O2 release always increases steadily with CO2 concentration while glucose output stays constant.",
    "Glucose forms readily with no CO2 whenever the light intensity is high enough."
   ],
   "why": "O2 stays at 100 as CO2 rises while glucose rises from 0 to 100; O2 comes from water splitting in the light reactions, while CO2 supplies carbon for glucose in the Calvin cycle.",
   "n": 26,
   "options": [
    "Glucose forms readily with no CO2 whenever the light intensity is high enough.",
    "CO2 is the source of the O2 gas released during the light reactions.",
    "CO2 is needed for glucose formation, not for O2 release by light reactions.",
    "O2 release always increases steadily with CO2 concentration while glucose output stays constant."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Carrier requirements",
   "stem": "Stroma is supplied with CO2 and tested in darkness. After 1 h, glucose is: ATP + NADPH, 100; ATP only, 0; NADPH only, 0; neither, 0. A tube with light but neither carrier also gives 0. Which conclusion is best supported?",
   "correct": "Calvin cycle needs both ATP and NADPH; light alone cannot replace either.",
   "distractors": [
    "ATP alone can fix CO2 when light is also present in stroma.",
    "NADPH alone supplies both the electrons and phosphate needed for making glucose.",
    "The Calvin cycle requires light and makes its own ATP and NADPH."
   ],
   "why": "Only the tube with both carriers makes glucose, even in darkness, so the Calvin cycle depends on ATP and NADPH rather than light itself; each carrier supplies a different requirement.",
   "n": 27,
   "options": [
    "Calvin cycle needs both ATP and NADPH; light alone cannot replace either.",
    "The Calvin cycle requires light and makes its own ATP and NADPH.",
    "ATP alone can fix CO2 when light is also present in stroma.",
    "NADPH alone supplies both the electrons and phosphate needed for making glucose."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Proton-pump energy",
   "stem": "In illuminated thylakoids, electron flow, H+ inside, and ATP are measured. Control: electron flow 100, H+ inside high, ATP 100. A drug blocks electron transfer just before the proton pump: electron flow 5, H+ inside low, ATP 5. Which conclusion fits?",
   "correct": "Electron transport powers H+ pumping, and the gradient then drives ATP synthesis.",
   "distractors": [
    "The proton pump uses ATP hydrolysis to move H+ against its gradient.",
    "Light directly pumps H+ without any electron transport through the protein chain.",
    "ATP synthesis powers the electron transport chain that builds the H+ gradient."
   ],
   "why": "Blocking electron transfer before the pump lowers H+ inside and ATP together, supporting the chain as the pump's energy source; ATP hydrolysis is a misconception about the pump.",
   "n": 28,
   "options": [
    "Electron transport powers H+ pumping, and the gradient then drives ATP synthesis.",
    "The proton pump uses ATP hydrolysis to move H+ against its gradient.",
    "ATP synthesis powers the electron transport chain that builds the H+ gradient.",
    "Light directly pumps H+ without any electron transport through the protein chain."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Photosystem I role",
   "stem": "Thylakoids with water, ADP, Pi, and NADP+ are illuminated. With light exciting photosystem II only: O2 100, NADPH 0. With light exciting both photosystems: O2 100, NADPH 100. Which conclusion fits?",
   "correct": "Photosystem I must absorb light to re-excite electrons for NADPH formation.",
   "distractors": [
    "Photosystem II alone can reduce NADP+ to NADPH by splitting water.",
    "Water splitting requires photosystem I, so O2 release should also stop.",
    "ATP and NADPH are made by photosystem II during water splitting."
   ],
   "why": "O2 stays high when only PSII is excited, but NADPH appears only when PSI absorbs light and re-excites the electron toward NADP+; PSII alone does not reduce NADP+.",
   "n": 29,
   "options": [
    "ATP and NADPH are made by photosystem II during water splitting.",
    "Photosystem II alone can reduce NADP+ to NADPH by splitting water.",
    "Photosystem I must absorb light to re-excite electrons for NADPH formation.",
    "Water splitting requires photosystem I, so O2 release should also stop."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Carrier consumption",
   "stem": "Illuminated chloroplasts are given CO2, ADP, Pi, and NADP+. Before CO2 is added: ATP 100, NADPH 100, glucose 0. Five minutes after CO2 is added: ATP 20, NADPH 20, glucose 80. Which conclusion best fits?",
   "correct": "Calvin cycle consumes ATP and NADPH while fixing CO2 into glucose.",
   "distractors": [
    "Light reactions halt with CO2, so both ATP and NADPH fall.",
    "NADPH is the energy currency, so it is consumed before ATP.",
    "Glucose forms first, and ATP and NADPH then make new CO2."
   ],
   "why": "Adding CO2 lets the Calvin cycle run, so both carriers drop as glucose rises; ATP and NADPH are consumed by carbon fixation, not produced by it. Calling NADPH the energy currency confuses its reducing role with ATP.",
   "n": 30,
   "options": [
    "Glucose forms first, and ATP and NADPH then make new CO2.",
    "Calvin cycle consumes ATP and NADPH while fixing CO2 into glucose.",
    "Light reactions halt with CO2, so both ATP and NADPH fall.",
    "NADPH is the energy currency, so it is consumed before ATP."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "NADP+ acceptor",
   "stem": "Illuminated thylakoids with water and ADP/Pi are tested. With NADP+: O2 100, ATP 100, NADPH 100. Without NADP+: O2 10, ATP 10, NADPH 0. Which conclusion best fits these data?",
   "correct": "NADP+ is the final electron acceptor; without it electron flow and ATP fall.",
   "distractors": [
    "NADP+ is needed to split water, so O2 release depends directly on it.",
    "ATP synthesis requires NADP+ as a phosphate donor, not as an electron acceptor.",
    "NADPH forms without NADP+ when water directly supplies electrons to the ATP synthase."
   ],
   "why": "NADP+ is reduced to NADPH at the end of the chain; without it electron flow backs up, lowering O2 release and ATP, so NADP+ acts as the electron acceptor.",
   "n": 31,
   "options": [
    "ATP synthesis requires NADP+ as a phosphate donor, not as an electron acceptor.",
    "NADP+ is the final electron acceptor; without it electron flow and ATP fall.",
    "NADPH forms without NADP+ when water directly supplies electrons to the ATP synthase.",
    "NADP+ is needed to split water, so O2 release depends directly on it."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Proton direction",
   "stem": "In illuminated thylakoids, pH is measured inside and outside. In darkness: inside pH 7, outside pH 7. In light: inside pH 5, outside pH 8, ATP high. With ATP synthase blocked in light: inside pH 5, outside pH 8, ATP zero. Which conclusion fits?",
   "correct": "Light moves H+ from outside to inside; H+ flow through ATP synthase makes ATP.",
   "distractors": [
    "Light moves H+ from inside to outside; ATP synthase then pumps H+ back inside.",
    "ATP synthase builds the H+ gradient, and light then drives H+ back through it.",
    "Blocking ATP synthase stops the H+ gradient, so the inside pH returns to 7."
   ],
   "why": "Light lowers inside pH and raises outside pH, showing H+ pumped inward; blocking ATP synthase leaves the gradient intact but stops ATP, so flow through that enzyme makes ATP.",
   "n": 32,
   "options": [
    "Light moves H+ from outside to inside; H+ flow through ATP synthase makes ATP.",
    "Blocking ATP synthase stops the H+ gradient, so the inside pH returns to 7.",
    "ATP synthase builds the H+ gradient, and light then drives H+ back through it.",
    "Light moves H+ from inside to outside; ATP synthase then pumps H+ back inside."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Oxygen source ranking",
   "stem": "A global survey estimates yearly oxygen release: open-ocean cyanobacteria 55%, land plants 40%, coastal green algae 5%. Which conclusion best matches the video's account of atmospheric oxygen?",
   "correct": "Ocean cyanobacteria are the largest source of atmospheric oxygen.",
   "distractors": [
    "Land plants are the largest source of atmospheric oxygen.",
    "Green algae are the largest source of atmospheric oxygen.",
    "Atmospheric oxygen comes mainly from carbon dioxide, not water."
   ],
   "why": "The table ranks open-ocean cyanobacteria highest, matching the video's point that most atmospheric oxygen comes from ocean cyanobacteria; land plants and green algae are smaller contributors.",
   "n": 33,
   "options": [
    "Atmospheric oxygen comes mainly from carbon dioxide, not water.",
    "Green algae are the largest source of atmospheric oxygen.",
    "Ocean cyanobacteria are the largest source of atmospheric oxygen.",
    "Land plants are the largest source of atmospheric oxygen."
   ],
   "answer": "C"
  }
 ],
 "n_sets": 1
};
