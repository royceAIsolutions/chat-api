// Offline fallback for the AP Bio 3.4 — Photosynthesis deck.
// Live set: https://royceai.com/tutor/drill/bio34.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "bio34",
 "title": "AP Bio 3.4 — Photosynthesis",
 "generated": "2026-12-31",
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
      "Flask 1 releases labeled O2; Flask 2 releases unlabeled O2.",
      "Both flasks release labeled O2 since CO2 is split apart.",
      "Flask 2 releases labeled O2; Flask 1 releases unlabeled O2.",
      "Neither flask releases labeled O2 since water is not split."
     ],
     "answer": "A"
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
      "All three groups release equal amounts of oxygen gas in these samples.",
      "Ocean cyanobacteria account for most of the oxygen released by these samples.",
      "Ocean plant cells account for most of the oxygen released by these samples.",
      "Ocean green algae account for most of the oxygen that these samples released."
     ],
     "answer": "B"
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
      "Glucose appears before ATP and NADPH, so carbon fixation feeds light reactions.",
      "CO2 is split into glucose directly, so ATP and NADPH are unnecessary.",
      "ATP and NADPH appear before glucose, so light reactions feed carbon fixation.",
      "Glucose is made directly from light, so ATP and NADPH are not involved."
     ],
     "answer": "C"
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
      "The Calvin cycle needs light so it stops whenever the chamber is dark.",
      "The Calvin cycle needs light but does not need ATP or NADPH.",
      "The Calvin cycle needs ATP and NADPH but does not need light."
     ],
     "answer": "D"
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
      "The light reactions occur on the stacked discs; carbon fixation occurs in the fluid.",
      "The Calvin cycle occurs on the stacked discs and releases oxygen gas right there.",
      "Both the light reactions and the Calvin cycle happen on the same stacked discs.",
      "The light reactions occur in the fluid; carbon fixation occurs on the stacked discs instead."
     ],
     "answer": "A"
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
      "Protons flow out of the thylakoid through ATP synthase, which produces NADPH.",
      "Protons flow out of the thylakoid through ATP synthase, which phosphorylates ADP.",
      "Protons are pumped into the thylakoid by ATP synthase, building a gradient.",
      "Protons flow back into the thylakoid through ATP synthase, which phosphorylates ADP."
     ],
     "answer": "B"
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
      "Neither ATP nor NADPH is needed once CO2 reaches the stroma.",
      "NADPH is the energy currency, so ATP contributes nothing to carbon fixation.",
      "NADPH supplies electrons for fixing CO2; ATP alone cannot make glucose.",
      "ATP supplies electrons for carbon fixation, while NADPH supplies the energy."
     ],
     "answer": "C"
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
      "On the third phosphate, attached to the ribose sugar molecule directly.",
      "On the second phosphate, attached by the bond that stores chemical energy.",
      "On the adenine base, attached by the bond that stores energy.",
      "On the third phosphate, attached by the bond that stores energy."
     ],
     "answer": "D"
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
      "The chloroplast probably evolved from the nucleus of the cell that contains it.",
      "The chloroplast probably evolved from a photosynthetic prokaryote engulfed by another cell.",
      "The chloroplast probably evolved from a photosynthetic eukaryote engulfed by another larger cell.",
      "The chloroplast probably evolved from a free-living prokaryote never taken into a cell."
     ],
     "answer": "B"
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
      "Water supplies carbon for glucose, but O2 release can continue without CO2.",
      "CO2 supplies oxygen for O2 release, but glucose can form without it.",
      "CO2 supplies carbon for glucose, but O2 release can continue without it.",
      "CO2 supplies carbon for glucose, and without it O2 release must stop completely."
     ],
     "answer": "C"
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
      "A phosphate gradient",
      "An electron gradient",
      "An oxygen gradient",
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
      "Carbon fixation",
      "Water photolysis"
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
      "Water photolysis",
      "Proton pumping",
      "Carbon fixation",
      "Electron transport"
     ],
     "answer": "C"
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
      "Carbon dioxide is fixed much faster in the stroma.",
      "ATP synthase makes NADPH instead of ATP in light.",
      "Water is split faster, so more oxygen is released.",
      "No pigment absorbs photons, so electrons are not excited."
     ],
     "answer": "D"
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
      "Photosystem I",
      "Photosystem II",
      "ATP synthase",
      "NADP reductase"
     ],
     "answer": "A"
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
      "ATP synthase",
      "NADP reductase",
      "Photosystem II",
      "Chlorophyll molecule"
     ],
     "answer": "B"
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
      "ATP, then NADPH",
      "ADP, then NADP+",
      "NADPH, then ATP",
      "NADP+, then ADP"
     ],
     "answer": "C"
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
      "It is converted into carbon dioxide and water.",
      "It is used to split carbon dioxide apart.",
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
      "Electron transport chain",
      "Calvin cycle enzymes",
      "Photosystem I complex",
      "ATP synthase complex"
     ],
     "answer": "A"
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
      "Photosystem I",
      "Photosystem II",
      "ATP synthase",
      "NADP reductase"
     ],
     "answer": "B"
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
      "Land plants, which are multicellular eukaryotes",
      "Green algae, which are single-celled eukaryotes",
      "Cyanobacteria, which are single-celled prokaryotes",
      "Ocean plants, which are multicellular eukaryotes"
     ],
     "answer": "C"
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
      "Most atmospheric oxygen is released by land plants.",
      "Most atmospheric oxygen is released by green algae.",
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
      "About 21 percent",
      "About 1 percent",
      "About 78 percent",
      "About 50 percent"
     ],
     "answer": "A"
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
      "It shows one reaction where light splits CO2 into oxygen.",
      "It summarizes a series of reactions, not one direct step.",
      "It shows one reaction where water turns directly into glucose.",
      "It shows one reaction where CO2 directly joins water molecules."
     ],
     "answer": "B"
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
      "Between the first and second phosphate groups",
      "Between the adenine and ribose sugar molecules",
      "Between the second and third phosphate groups",
      "Between the ribose and first phosphate group"
     ],
     "answer": "C"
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
      "ATP synthase makes NADPH; NADP reductase adds phosphate to ADP.",
      "ATP synthase adds electrons to NADP+; NADP reductase makes ATP.",
      "ATP synthase makes ATP; NADP reductase adds electrons to NADP+."
     ],
     "answer": "D"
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
      "Water normally supplies carbon for the Calvin cycle reactions.",
      "Water normally supplies photons that excite photosystem II electrons.",
      "Water normally supplies the ATP used by photosystem II."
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
      "Through ATP synthase to add a phosphate to ADP.",
      "Into the stroma to help fix CO2 into glucose.",
      "Into the thylakoid interior to build a proton gradient.",
      "Back to the photosystem II to replace lost electrons."
     ],
     "answer": "B"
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
      "ADP is phosphorylated by the ATP synthase directly.",
      "Water is split to release oxygen gas directly.",
      "An electron is excited to a high-energy state.",
      "NADP+ is reduced to NADPH by NADP reductase."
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
      "ATP is the electron carrier; NADPH is the energy currency.",
      "ATP is a reducing agent; NADPH is the energy currency.",
      "ATP is the reducing agent; NADPH is an electron carrier.",
      "ATP is the energy currency; NADPH is a reducing agent."
     ],
     "answer": "D"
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
      "It is called dark reactions because light is not required, only ATP and NADPH.",
      "It is called dark reactions because it occurs only in darkness, using ATP and NADPH.",
      "It is called dark reactions because it happens in the stroma without ATP or NADPH.",
      "It is called dark reactions because it uses CO2 in darkness, not ATP and NADPH."
     ],
     "answer": "A"
    }
   ]
  }
 ],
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
    "Flask 1 releases labeled O2; Flask 2 releases unlabeled O2.",
    "Both flasks release labeled O2 since CO2 is split apart.",
    "Flask 2 releases labeled O2; Flask 1 releases unlabeled O2.",
    "Neither flask releases labeled O2 since water is not split."
   ],
   "answer": "A"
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
    "All three groups release equal amounts of oxygen gas in these samples.",
    "Ocean cyanobacteria account for most of the oxygen released by these samples.",
    "Ocean plant cells account for most of the oxygen released by these samples.",
    "Ocean green algae account for most of the oxygen that these samples released."
   ],
   "answer": "B"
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
    "Glucose appears before ATP and NADPH, so carbon fixation feeds light reactions.",
    "CO2 is split into glucose directly, so ATP and NADPH are unnecessary.",
    "ATP and NADPH appear before glucose, so light reactions feed carbon fixation.",
    "Glucose is made directly from light, so ATP and NADPH are not involved."
   ],
   "answer": "C"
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
    "The Calvin cycle needs light so it stops whenever the chamber is dark.",
    "The Calvin cycle needs light but does not need ATP or NADPH.",
    "The Calvin cycle needs ATP and NADPH but does not need light."
   ],
   "answer": "D"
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
    "The light reactions occur on the stacked discs; carbon fixation occurs in the fluid.",
    "The Calvin cycle occurs on the stacked discs and releases oxygen gas right there.",
    "Both the light reactions and the Calvin cycle happen on the same stacked discs.",
    "The light reactions occur in the fluid; carbon fixation occurs on the stacked discs instead."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Chemiosmosis through ATP synthase",
   "stem": "Illuminated thylakoid membranes are treated with a substance that blocks ATP synthase. The H+ concentration inside the thylakoids rises sharply and ATP synthesis falls to zero, while NADPH is still made. When the block is removed, H+ rushes out and ATP synthesis resumes. Which conclusion fits?",
   "correct": "Protons flow out of the thylakoid through ATP synthase, which phosphorylates ADP.",
   "distractors": [
    "Protons flow back into the thylakoid through ATP synthase, which phosphorylates ADP.",
    "Protons flow out of the thylakoid through ATP synthase, which produces NADPH.",
    "Protons are pumped into the thylakoid by ATP synthase, building a gradient."
   ],
   "why": "Blocking ATP synthase traps protons inside the thylakoid and stops ATP production, so the gradient must discharge through that enzyme to phosphorylate ADP; the distractors reverse proton flow or assign ATP synthase the wrong job or product.",
   "n": 6,
   "options": [
    "Protons flow out of the thylakoid through ATP synthase, which produces NADPH.",
    "Protons flow out of the thylakoid through ATP synthase, which phosphorylates ADP.",
    "Protons are pumped into the thylakoid by ATP synthase, building a gradient.",
    "Protons flow back into the thylakoid through ATP synthase, which phosphorylates ADP."
   ],
   "answer": "B"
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
    "Neither ATP nor NADPH is needed once CO2 reaches the stroma.",
    "NADPH is the energy currency, so ATP contributes nothing to carbon fixation.",
    "NADPH supplies electrons for fixing CO2; ATP alone cannot make glucose.",
    "ATP supplies electrons for carbon fixation, while NADPH supplies the energy."
   ],
   "answer": "C"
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
    "On the third phosphate, attached to the ribose sugar molecule directly.",
    "On the second phosphate, attached by the bond that stores chemical energy.",
    "On the adenine base, attached by the bond that stores energy.",
    "On the third phosphate, attached by the bond that stores energy."
   ],
   "answer": "D"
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
    "The chloroplast probably evolved from the nucleus of the cell that contains it.",
    "The chloroplast probably evolved from a photosynthetic prokaryote engulfed by another cell.",
    "The chloroplast probably evolved from a photosynthetic eukaryote engulfed by another larger cell.",
    "The chloroplast probably evolved from a free-living prokaryote never taken into a cell."
   ],
   "answer": "B"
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
    "Water supplies carbon for glucose, but O2 release can continue without CO2.",
    "CO2 supplies oxygen for O2 release, but glucose can form without it.",
    "CO2 supplies carbon for glucose, but O2 release can continue without it.",
    "CO2 supplies carbon for glucose, and without it O2 release must stop completely."
   ],
   "answer": "C"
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
    "A phosphate gradient",
    "An electron gradient",
    "An oxygen gradient",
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
    "Carbon fixation",
    "Water photolysis"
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
    "Water photolysis",
    "Proton pumping",
    "Carbon fixation",
    "Electron transport"
   ],
   "answer": "C"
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
    "Carbon dioxide is fixed much faster in the stroma.",
    "ATP synthase makes NADPH instead of ATP in light.",
    "Water is split faster, so more oxygen is released.",
    "No pigment absorbs photons, so electrons are not excited."
   ],
   "answer": "D"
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
    "Photosystem I",
    "Photosystem II",
    "ATP synthase",
    "NADP reductase"
   ],
   "answer": "A"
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
    "ATP synthase",
    "NADP reductase",
    "Photosystem II",
    "Chlorophyll molecule"
   ],
   "answer": "B"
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
    "ATP, then NADPH",
    "ADP, then NADP+",
    "NADPH, then ATP",
    "NADP+, then ADP"
   ],
   "answer": "C"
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
    "It is converted into carbon dioxide and water.",
    "It is used to split carbon dioxide apart.",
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
    "Electron transport chain",
    "Calvin cycle enzymes",
    "Photosystem I complex",
    "ATP synthase complex"
   ],
   "answer": "A"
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
    "Photosystem I",
    "Photosystem II",
    "ATP synthase",
    "NADP reductase"
   ],
   "answer": "B"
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
    "Land plants, which are multicellular eukaryotes",
    "Green algae, which are single-celled eukaryotes",
    "Cyanobacteria, which are single-celled prokaryotes",
    "Ocean plants, which are multicellular eukaryotes"
   ],
   "answer": "C"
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
    "Most atmospheric oxygen is released by land plants.",
    "Most atmospheric oxygen is released by green algae.",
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
    "About 21 percent",
    "About 1 percent",
    "About 78 percent",
    "About 50 percent"
   ],
   "answer": "A"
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
    "It shows one reaction where light splits CO2 into oxygen.",
    "It summarizes a series of reactions, not one direct step.",
    "It shows one reaction where water turns directly into glucose.",
    "It shows one reaction where CO2 directly joins water molecules."
   ],
   "answer": "B"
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
    "Between the first and second phosphate groups",
    "Between the adenine and ribose sugar molecules",
    "Between the second and third phosphate groups",
    "Between the ribose and first phosphate group"
   ],
   "answer": "C"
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
    "ATP synthase makes NADPH; NADP reductase adds phosphate to ADP.",
    "ATP synthase adds electrons to NADP+; NADP reductase makes ATP.",
    "ATP synthase makes ATP; NADP reductase adds electrons to NADP+."
   ],
   "answer": "D"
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
    "Water normally supplies carbon for the Calvin cycle reactions.",
    "Water normally supplies photons that excite photosystem II electrons.",
    "Water normally supplies the ATP used by photosystem II."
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
    "Through ATP synthase to add a phosphate to ADP.",
    "Into the stroma to help fix CO2 into glucose.",
    "Into the thylakoid interior to build a proton gradient.",
    "Back to the photosystem II to replace lost electrons."
   ],
   "answer": "B"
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
    "ADP is phosphorylated by the ATP synthase directly.",
    "Water is split to release oxygen gas directly.",
    "An electron is excited to a high-energy state.",
    "NADP+ is reduced to NADPH by NADP reductase."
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
    "ATP is the electron carrier; NADPH is the energy currency.",
    "ATP is a reducing agent; NADPH is the energy currency.",
    "ATP is the reducing agent; NADPH is an electron carrier.",
    "ATP is the energy currency; NADPH is a reducing agent."
   ],
   "answer": "D"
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
    "It is called dark reactions because light is not required, only ATP and NADPH.",
    "It is called dark reactions because it occurs only in darkness, using ATP and NADPH.",
    "It is called dark reactions because it happens in the stroma without ATP or NADPH.",
    "It is called dark reactions because it uses CO2 in darkness, not ATP and NADPH."
   ],
   "answer": "A"
  }
 ],
 "n_sets": 1
};
