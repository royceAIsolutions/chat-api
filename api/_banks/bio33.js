// Offline fallback for the AP Bio 3.3 — Cellular Energy deck.
// Live set: https://royceai.com/tutor/drill/bio33.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "bio33",
 "title": "AP Bio 3.3 — Cellular Energy",
 "generated": "2027-01-01",
 "source": "PoseKnows Biology, '3.3 Cellular Energy' (updated 2025-2026), video id qtcGnXxebss, 11:33, captions transcribed 2026-12-31 -> state/carter-notes/apbio-3.3-cellular-energy-video.md; one set, 33 items, 3.3 scope only.",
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
     "unit": "Energy budgets",
     "stem": "Energy budgets for four organisms over one day (kJ): P takes in 500 and releases 200 as heat plus 150 in waste; Q takes in 400 and releases 180 plus 120; R takes in 300 and releases 200 plus 150; S takes in 600 and releases 250 plus 200. Which conclusion is best supported?",
     "correct": "Organism R will run out of energy because its output exceeds input.",
     "distractors": [
      "Organism Q is healthiest because the least energy leaves it as heat.",
      "Organism P violates the first law because it releases heat to its surroundings.",
      "Organism S grows because it creates the energy its cells use daily."
     ],
     "why": "R releases 200 + 150 = 350 kJ but takes in only 300 kJ, so it is drawing down reserves; the other three take in more than they release. Heat release is expected, and organisms cannot create energy.",
     "n": 1,
     "options": [
      "Organism P violates the first law because it releases heat to its surroundings.",
      "Organism S grows because it creates the energy its cells use daily.",
      "Organism R will run out of energy because its output exceeds input.",
      "Organism Q is healthiest because the least energy leaves it as heat."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Thermodynamics",
     "stem": "A plant receives 1000 kJ of light energy. Chemical energy stored in its sugars increases by 150 kJ, and 850 kJ leaves the plant as heat. Which conclusion do these measurements best support?",
     "correct": "Energy was conserved, and the unused share left as heat, raising entropy.",
     "distractors": [
      "The plant destroyed 850 kJ, so it broke the first law of thermodynamics.",
      "The plant created 150 kJ of new energy to build its sugars.",
      "The plant stored most of the light energy it absorbed as chemical bonds."
     ],
     "why": "1000 kJ in equals 150 kJ stored plus 850 kJ lost as heat, so energy is conserved; heat loss is expected because no transformation is perfectly efficient. Destroying or creating energy would violate the first law.",
     "n": 2,
     "options": [
      "The plant destroyed 850 kJ, so it broke the first law of thermodynamics.",
      "The plant stored most of the light energy it absorbed as chemical bonds.",
      "The plant created 150 kJ of new energy to build its sugars.",
      "Energy was conserved, and the unused share left as heat, raising entropy."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathways",
     "stem": "In a cell, substance A is converted to B, then B to C, each step run by a different enzyme. When the enzyme for the second step is blocked, B accumulates and C disappears. What does this best show?",
     "correct": "B is the product of one step and the reactant of the next.",
     "distractors": [
      "The blocked enzyme destroyed the energy that would have made the C molecule.",
      "Blocking one enzyme stops all the steps of that same pathway in cells.",
      "Substance B is the reactant of the first step and its product is C."
     ],
     "why": "Step one makes B and step two consumes it, so blocking step two piles up B and depletes C. Enzymes do not destroy energy, and blocking one step does not halt the others in the pathway.",
     "n": 3,
     "options": [
      "B is the product of one step and the reactant of the next.",
      "Substance B is the reactant of the first step and its product is C.",
      "The blocked enzyme destroyed the energy that would have made the C molecule.",
      "Blocking one enzyme stops all the steps of that same pathway in cells."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Common ancestry",
     "stem": "Researchers recorded whether glycolysis and oxidative phosphorylation occur, in the same order, in four organisms: E. coli (Bacteria), Sulfolobus (Archaea), yeast (Eukarya), and human (Eukarya). All four have both pathways in the same order. Which conclusion is best supported?",
     "correct": "The same shared pathways in all three domains point to common ancestry.",
     "distractors": [
      "Each domain evolved these pathways independently, so the sharing is just coincidence.",
      "Bacteria invented these pathways first and then passed them to the others.",
      "The presence of the same pathways shows these organisms share the same habitat."
     ],
     "why": "Identical pathways in the same order across Bacteria, Archaea, and Eukarya are best explained by inheritance from a common ancestor; independent evolution or shared habitat would not guarantee the same order.",
     "n": 4,
     "options": [
      "The presence of the same pathways shows these organisms share the same habitat.",
      "Each domain evolved these pathways independently, so the sharing is just coincidence.",
      "The same shared pathways in all three domains point to common ancestry.",
      "Bacteria invented these pathways first and then passed them to the others."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "In a test tube, reaction 1 on its own releases energy as heat. Reaction 2 on its own does not proceed. When both are present together with a shared set of enzymes, reaction 2 proceeds. What does this best demonstrate?",
     "correct": "Energy released by reaction 1 was used to drive reaction 2.",
     "distractors": [
      "Reaction 2 began releasing its own energy once reaction 1 started.",
      "Reaction 1 and reaction 2 are catalysed by one single identical enzyme.",
      "Reaction 2 supplied the energy that reaction 1 released as heat."
     ],
     "why": "Coupling pairs an exergonic reaction, which releases energy, with an endergonic one that needs it; reaction 2 proceeds only because reaction 1's release powers it. The two reactions still use separate enzymes.",
     "n": 5,
     "options": [
      "Energy released by reaction 1 was used to drive reaction 2.",
      "Reaction 2 began releasing its own energy once reaction 1 started.",
      "Reaction 1 and reaction 2 are catalysed by one single identical enzyme.",
      "Reaction 2 supplied the energy that reaction 1 released as heat."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Thermodynamics",
     "stem": "A growing culture takes in 1000 kJ of energy. It stores 200 kJ in new cell material, releases 700 kJ as heat, and excretes 100 kJ in waste. A student claims growth created energy. Which response is best supported?",
     "correct": "No new energy was created; the intake equals stored plus released energy.",
     "distractors": [
      "Growth did create energy, because the stored energy came out of nothing.",
      "The first law is broken, since 700 kJ of energy disappeared as heat.",
      "The cell violated conservation, because heat release destroyed the energy taken in."
     ],
     "why": "Intake of 1000 kJ equals 200 stored + 700 heat + 100 waste, so energy is conserved; growth stores chemical energy rather than creating it, and heat is transferred energy, not destroyed energy.",
     "n": 6,
     "options": [
      "No new energy was created; the intake equals stored plus released energy.",
      "The first law is broken, since 700 kJ of energy disappeared as heat.",
      "Growth did create energy, because the stored energy came out of nothing.",
      "The cell violated conservation, because heat release destroyed the energy taken in."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathways",
     "stem": "Converting A directly to C in one step releases 90 kJ as heat. In a cell, the same conversion runs as A to B to C, releasing only 30 kJ as heat while capturing 60 kJ in carrier molecules. What does this best illustrate?",
     "correct": "Sequenced steps capture energy that a single step would lose as heat.",
     "distractors": [
      "Sequencing the steps created 60 kJ of new energy for the cell.",
      "The two-step route broke the first law by releasing only 30 kJ.",
      "The direct route was more efficient because it released all its energy faster."
     ],
     "why": "Both routes release 90 kJ in total, but the sequenced pathway traps 60 kJ in carriers and dissipates only 30 kJ as heat, conserving more energy; no energy is created and the first law holds.",
     "n": 7,
     "options": [
      "The two-step route broke the first law by releasing only 30 kJ.",
      "The direct route was more efficient because it released all its energy faster.",
      "Sequenced steps capture energy that a single step would lose as heat.",
      "Sequencing the steps created 60 kJ of new energy for the cell."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Requirements of life",
     "stem": "Cells are grown in a sealed flask with nutrients. Growth slows as waste accumulates. When waste is removed and nutrients are replaced, growth resumes; when nutrients are removed, growth stops. Which conclusion is best supported?",
     "correct": "Living cells need nutrients supplied and wastes removed to keep growing.",
     "distractors": [
      "Cells can grow indefinitely if only waste is removed from the flask.",
      "Cells create their own nutrients from waste and no outside supply.",
      "Waste accumulation shows the cells violated the first law of thermodynamics."
     ],
     "why": "Growth resumes only when waste is removed and nutrients are replaced, showing cells must take in matter and get rid of waste; waste buildup is not an energy-conservation violation.",
     "n": 8,
     "options": [
      "Cells create their own nutrients from waste and no outside supply.",
      "Cells can grow indefinitely if only waste is removed from the flask.",
      "Living cells need nutrients supplied and wastes removed to keep growing.",
      "Waste accumulation shows the cells violated the first law of thermodynamics."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Homeostasis",
     "stem": "Three cell samples are kept at 37 °C. Sample 1 holds internal pH 7.2 and its enzymes work normally. Sample 2's internal pH drifts to 4.0 and its enzymes stop working. Sample 3 is heated to 70 °C and its enzymes also stop working. Which conclusion is best supported?",
     "correct": "Enzymes work best only within a narrow range of pH and temperature.",
     "distractors": [
      "Enzymes work at any pH as long as the temperature stays constant.",
      "Sample 2 stopped because its enzymes created energy at the wrong pH.",
      "Sample 3 stopped because the heat destroyed all of the cell's stored energy."
     ],
     "why": "Enzymes function only near their proper pH and temperature, so sample 2's pH shift and sample 3's heating both halt them; enzymes do not create energy, and heat does not destroy it.",
     "n": 9,
     "options": [
      "Enzymes work best only within a narrow range of pH and temperature.",
      "Sample 2 stopped because its enzymes created energy at the wrong pH.",
      "Sample 3 stopped because the heat destroyed all of the cell's stored energy.",
      "Enzymes work at any pH as long as the temperature stays constant."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy",
     "stem": "A cell builds a long, ordered molecule from small disordered pieces. In the process, it releases 40 kJ of heat into its surroundings. If you measure the cell together with its surroundings, total disorder rises. Which conclusion is best supported?",
     "correct": "Order rose inside the cell, yet total disorder in the system increased.",
     "distractors": [
      "The cell violated the second law by building a highly ordered, complex molecule.",
      "Total disorder fell because the cell organised its pieces into one molecule.",
      "The heat released destroyed energy, and that made the surroundings more disordered."
     ],
     "why": "Local order can increase only if the energy used releases heat, raising disorder elsewhere; the second law concerns the total system. Heat carries energy away; it does not destroy it.",
     "n": 10,
     "options": [
      "Order rose inside the cell, yet total disorder in the system increased.",
      "The cell violated the second law by building a highly ordered, complex molecule.",
      "Total disorder fell because the cell organised its pieces into one molecule.",
      "The heat released destroyed energy, and that made the surroundings more disordered."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Homeostasis",
     "stem": "Cells are placed in a solution containing a small nutrient and a large dye. The nutrient enters, the dye stays outside, and the cells remain healthy. When the membrane is damaged, dye enters and the cells die. Which conclusion is best supported?",
     "correct": "An intact membrane controls entry, keeping the large dye outside the cell.",
     "distractors": [
      "The membrane lets any molecule pass through, regardless of its size.",
      "The dye entered because the cell created extra energy to pull it inside.",
      "The membrane is unnecessary for homeostasis once the needed nutrients are inside."
     ],
     "why": "The intact membrane let the small nutrient in while excluding the dye; damage let dye in and killed the cells, showing the membrane's selective control. Cells do not create energy.",
     "n": 11,
     "options": [
      "The dye entered because the cell created energy to pull it inside.",
      "The membrane lets any molecule pass through regardless of its own size.",
      "The membrane is unnecessary for homeostasis once the needed nutrients are inside.",
      "An intact membrane controls entry, keeping the large dye outside the cell."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy",
     "stem": "A sprinting cheetah converts chemical energy in muscle into motion. Its body and the surrounding air warm slightly, and ordered molecules in its food become scattered carbon dioxide and water. Which statement correctly applies entropy here?",
     "correct": "Entropy rose, since useful energy dispersed as heat and disorder.",
     "distractors": [
      "Entropy fell, since the cheetah converted food into ordered motion.",
      "Entropy remained constant, since the first law forbids disorder increases.",
      "Entropy rose only because the cheetah destroyed energy during motion."
     ],
     "why": "The second law says entropy rises as useful energy disperses as heat; the first law forbids destroying energy, not disorder.",
     "n": 12,
     "options": [
      "Entropy fell, since the cheetah converted food into ordered motion.",
      "Entropy rose only because the cheetah destroyed energy during motion.",
      "Entropy rose, since useful energy dispersed as heat and disorder.",
      "Entropy remained constant, since the first law forbids disorder increases."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "First Law",
     "stem": "During a chemical reaction in a cell, 60 kJ of energy is released and warms the cytoplasm. A student says this proves the first law of thermodynamics fails in cells because energy disappeared. Which reply is best?",
     "correct": "The heat is transferred, not destroyed, so the first law still holds.",
     "distractors": [
      "The reaction destroyed the energy, showing cells can break the first law.",
      "Heat lost to the surroundings means the cell's total energy was created.",
      "The first law applies only to machines, so cells ignore it entirely."
     ],
     "why": "Heat is energy transferred to the surroundings; the first law says energy is conserved, not destroyed, and cells cannot create it.",
     "n": 13,
     "options": [
      "The reaction destroyed the energy, showing cells can break the first law.",
      "The heat is transferred, not destroyed, so the first law still holds.",
      "The first law applies only to machines, so cells ignore it entirely.",
      "Heat lost to the surroundings means the cell's total energy was created."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cell Requirements",
     "stem": "A researcher finds a microscopic object that takes in nutrients and releases waste, but every test shows it has no cells. Based on the requirements of living things covered, which conclusion is most defensible?",
     "correct": "It is not living; living things must be made of cells.",
     "distractors": [
      "It is living, because nutrient intake and waste release are sufficient.",
      "It is living, because movement and metabolism are the only requirements.",
      "It is not living, because noncellular objects cannot carry out metabolism."
     ],
     "why": "Living things must be made of cells; nutrient and waste exchange and metabolism alone do not establish cellular organization.",
     "n": 14,
     "options": [
      "It is not living; living things must be made of cells.",
      "It is living, because nutrient intake and waste release are sufficient.",
      "It is living, because movement and metabolism are the only requirements.",
      "It is not living, because noncellular objects cannot carry out metabolism."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Balance",
     "stem": "Over several hours, a cell's energy expenditure exceeds its energy intake from nutrients. Which outcome is most consistent with the energy requirements of living things?",
     "correct": "It will run out of energy and die, because output exceeded input.",
     "distractors": [
      "It will create new energy to cover the deficit, because cells conserve energy.",
      "It will stay healthy, because input and output need not balance in cells.",
      "It will store more energy, because output exceeding input always raises entropy."
     ],
     "why": "Energy input must exceed output; when output exceeds input the organism runs out of energy and dies, and entropy cannot generate energy.",
     "n": 15,
     "options": [
      "It will create new energy to cover the deficit, because cells conserve energy.",
      "It will run out of energy and die, because output exceeded input.",
      "It will stay healthy, because input and output need not balance in cells.",
      "It will store more energy, because output exceeding input always raises entropy."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolism",
     "stem": "A liver cell is simultaneously breaking down stored glycogen to release glucose and building new proteins from amino acids. Which statement uses the term metabolism correctly?",
     "correct": "Metabolism includes both the breakdown and building reactions occurring in the cell.",
     "distractors": [
      "Metabolism refers only to the building reactions that store energy in the cell.",
      "Metabolism refers only to the breakdown reactions that release energy in the cell.",
      "Metabolism is the single reaction that converts glucose directly into new protein."
     ],
     "why": "Metabolism is all the reactions in a living thing, including both breakdown and building; it is not a single reaction or only one type.",
     "n": 16,
     "options": [
      "Metabolism is the single reaction that converts glucose directly into new protein.",
      "Metabolism refers only to the building reactions that store energy in the cell.",
      "Metabolism refers only to the breakdown reactions that release energy in the cell.",
      "Metabolism includes both the breakdown and building reactions occurring in the cell."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Exergonic and Endergonic",
     "stem": "In a cell, the hydrolysis of ATP releases usable energy, while the assembly of a protein requires an input of energy. Which pair of terms correctly labels these two reactions?",
     "correct": "ATP hydrolysis is exergonic; protein assembly is endergonic.",
     "distractors": [
      "ATP hydrolysis is endergonic; protein assembly is exergonic.",
      "Both ATP hydrolysis and protein assembly are exergonic reactions.",
      "Both ATP hydrolysis and protein assembly are endergonic reactions."
     ],
     "why": "Exergonic reactions release energy while endergonic reactions require energy input; the distractors swap them or treat both as one type.",
     "n": 17,
     "options": [
      "Both ATP hydrolysis and protein assembly are endergonic reactions.",
      "ATP hydrolysis is exergonic; protein assembly is endergonic.",
      "Both ATP hydrolysis and protein assembly are exergonic reactions.",
      "ATP hydrolysis is endergonic; protein assembly is exergonic."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Efficiency",
     "stem": "A muscle cell converts 100 kJ of chemical energy into 25 kJ of mechanical work and releases the remaining 75 kJ as heat. Which statement best explains the missing energy?",
     "correct": "Some energy always dissipates as heat, so no transformation is perfectly efficient.",
     "distractors": [
      "The missing energy was destroyed, proving the first law fails inside cells.",
      "The missing energy was converted into extra order, always increasing cellular efficiency.",
      "The missing energy is stored in the cell, making the process efficient."
     ],
     "why": "No transformation is 100% efficient; the second law means some energy dissipates as heat, not that it is destroyed or stored as order.",
     "n": 18,
     "options": [
      "Some energy always dissipates as heat, so no transformation is perfectly efficient.",
      "The missing energy was destroyed, proving the first law fails inside cells.",
      "The missing energy is stored in the cell, making the process efficient.",
      "The missing energy was converted into extra order, always increasing cellular efficiency."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Borrowing",
     "stem": "A hibernating bear lives for months on fat stored from summer food. A student says the bear's stored energy is energy the bear created and now borrows. Which correction best reflects the energy principles?",
     "correct": "The fat is transformed food energy; the bear never created energy.",
     "distractors": [
      "The bear created chemical energy from fat, then borrowed heat from surroundings.",
      "The bear's stored fat breaks the first law, since stored energy increases.",
      "The bear borrows energy from cold air, which supplies heat each night."
     ],
     "why": "Energy is conserved and transformed from food; borrowed means organisms do not create energy, and stored fat does not break the first law.",
     "n": 19,
     "options": [
      "The bear's stored fat breaks the first law, since stored energy increases.",
      "The fat is transformed food energy; the bear never created energy.",
      "The bear created chemical energy from fat, then borrowed heat from surroundings.",
      "The bear borrows energy from cold air, which supplies heat each night."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Homeostasis",
     "stem": "A cell normally at 37 °C is shifted to 50 °C. Its enzymes stop working and the cell cannot maintain its internal chemistry. Which term best describes what the cell has failed to do?",
     "correct": "Maintain homeostasis, keeping the temperature suitable for its enzymes.",
     "distractors": [
      "Maintain homeostasis, keeping its membrane impermeable to every molecule.",
      "Conserve energy, because enzymes cannot work when heat is lost.",
      "Perform metabolism, because metabolism only occurs outside the cell membrane."
     ],
     "why": "Homeostasis includes keeping temperature suitable for enzymes; the membrane is not impermeable, and metabolism occurs inside cells.",
     "n": 20,
     "options": [
      "Maintain homeostasis, keeping its membrane impermeable to every molecule.",
      "Maintain homeostasis, keeping the temperature suitable for its enzymes.",
      "Perform metabolism, because metabolism only occurs outside the cell membrane.",
      "Conserve energy, because enzymes cannot work when heat is lost."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Input",
     "stem": "Even a resting cell continually consumes ATP and releases heat. Which statement best explains why it still must take in nutrients?",
     "correct": "It must replace energy lost as heat, so input must exceed output.",
     "distractors": [
      "It must replace energy destroyed by metabolism, because heat is not energy.",
      "It must create new energy to replace heat, since resting cells make energy.",
      "It must store extra energy, because heat release increases its internal order."
     ],
     "why": "Because energy is lost as heat, input must exceed output; heat is transferred energy, not destroyed, and cells cannot create energy.",
     "n": 21,
     "options": [
      "It must store extra energy, because heat release increases its internal order.",
      "It must create new energy to replace heat, since resting cells make energy.",
      "It must replace energy lost as heat, so input must exceed output.",
      "It must replace energy destroyed by metabolism, because heat is not energy."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane Control",
     "stem": "A cell living in salty pond water keeps its internal sodium low by moving sodium out through membrane proteins, while nutrients enter. When those proteins are blocked, sodium floods in and the cell's enzymes fail. Which function of the plasma membrane is best illustrated?",
     "correct": "Controlling what enters and leaves to maintain stable internal conditions.",
     "distractors": [
      "Creating energy by moving sodium ions across the cell membrane.",
      "Producing enzymes that repair the cell membrane after sodium damage.",
      "Keeping all substances out so the internal chemistry never changes."
     ],
     "why": "The plasma membrane controls what enters and leaves to maintain stable internal conditions; it does not create energy and is not impermeable.",
     "n": 22,
     "options": [
      "Producing enzymes that repair the cell membrane after sodium damage.",
      "Keeping all substances out so the internal chemistry never changes.",
      "Creating energy by moving sodium ions across the cell membrane.",
      "Controlling what enters and leaves to maintain stable internal conditions."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Thermodynamics",
     "stem": "A student proposes a cell that captures every joule from nutrient breakdown as useful work and releases no heat, so it would never need new nutrients. Which principle best explains why this proposal is impossible?",
     "correct": "Every energy transformation increases disorder, so some energy must dissipate as heat.",
     "distractors": [
      "Energy cannot be transformed from nutrients into useful work inside living cells.",
      "Living cells create additional energy whenever they perform work, replacing the lost heat.",
      "A cell avoids heat loss when its output exceeds its nutrient input."
     ],
     "why": "The second law says energy use raises disorder, and heat dissipation is unavoidable, so a cell cannot achieve perfect efficiency and must keep taking in energy. The wrong options treat heat as energy destruction or as avoidable by exceeding input.",
     "n": 23,
     "options": [
      "A cell avoids heat loss when its output exceeds its nutrient input.",
      "Living cells create additional energy whenever they perform work, replacing the lost heat.",
      "Energy cannot be transformed from nutrients into useful work inside living cells.",
      "Every energy transformation increases disorder, so some energy must dissipate as heat."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Coupling",
     "stem": "In a cell, reaction X releases energy and reaction Y requires energy. When X and Y are coupled, Y proceeds. A student says this proves one enzyme catalyzes both reactions. Which explanation is more accurate?",
     "correct": "X's released energy drives Y, and the two reactions may use different enzymes.",
     "distractors": [
      "X and Y form one reaction with a single enzyme releasing and storing energy.",
      "Coupling means X and Y both release energy, so neither reaction needs an enzyme.",
      "Coupling lets Y create the energy that X releases, giving the cell extra energy."
     ],
     "why": "Coupling pairs an energy-releasing reaction with an energy-requiring one so the released energy powers the second; it does not require one shared enzyme. The shared-enzyme option mistakes coupling for a single catalyzed reaction.",
     "n": 24,
     "options": [
      "X and Y form one reaction with a single enzyme releasing and storing energy.",
      "X's released energy drives Y, and the two reactions may use different enzymes.",
      "Coupling lets Y create the energy that X releases, giving the cell extra energy.",
      "Coupling means X and Y both release energy, so neither reaction needs an enzyme."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Budgets",
     "stem": "During a 10-second sprint, a runner's muscles do more work than the energy she absorbed from food during those 10 seconds. Why does this not violate the rule that energy input must exceed output?",
     "correct": "She spends stored energy from earlier meals; over the long term, input must exceed output.",
     "distractors": [
      "Muscles create extra energy while sprinting, so output can briefly exceed input without the stored fuel.",
      "Heat released by muscles is destroyed, which makes the runner's output appear larger than input.",
      "The first law allows output to exceed input whenever useful work is done very quickly."
     ],
     "why": "A short burst can draw on reserves stored from earlier food, but all energy is borrowed from past input; if output permanently exceeded input, reserves would run out. The wrong options invoke energy creation, heat destruction, or a misreading of the first law.",
     "n": 25,
     "options": [
      "Muscles create extra energy while sprinting, so output can briefly exceed input without the stored fuel.",
      "The first law allows output to exceed input whenever useful work is done very quickly.",
      "Heat released by muscles is destroyed, which makes the runner's output appear larger than input.",
      "She spends stored energy from earlier meals; over the long term, input must exceed output."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Budgets",
     "stem": "Over a week, an organism's total energy intake equals its total energy output. A student calls this perfectly balanced and healthy. Why is this a problem for the organism?",
     "correct": "Some input becomes heat, so equal intake and output cannot cover the organism's useful work.",
     "distractors": [
      "Intake and output must always be unequal because the first law forbids balanced energy budgets.",
      "Equal intake and output means the organism is creating no energy and will begin to grow.",
      "Output can exceed intake safely, so balance is unnecessary as long as waste is removed."
     ],
     "why": "Because every transformation loses some energy as heat, input must exceed output to leave energy for work and maintenance; equal totals cannot sustain the organism. The distractors treat balance as ideal or claim output may safely exceed input.",
     "n": 26,
     "options": [
      "Output can exceed intake safely, so balance is unnecessary as long as waste is removed.",
      "Equal intake and output means the organism is creating no energy and will begin to grow.",
      "Some input becomes heat, so equal intake and output cannot cover the organism's useful work.",
      "Intake and output must always be unequal because the first law forbids balanced energy budgets."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic Pathways",
     "stem": "A cell's metabolic map shows P → Q → R, and also Q → S. The enzyme for P → Q is destroyed. Which prediction best follows from how metabolic pathways are organized?",
     "correct": "R and S decrease because Q is the product needed as reactant for both branches.",
     "distractors": [
      "R and S increase because Q cannot be consumed and instead piles up for other reactions.",
      "R remains unchanged while S decreases because each branch uses a separate copy of Q.",
      "Neither R nor S changes because pathway products are recycled independently of the earlier steps."
     ],
     "why": "In a pathway the product of one reaction is a reactant for the next, and Q is the shared intermediate feeding both branches; blocking Q's production lowers both R and S. The wrong options treat Q as accumulating or branches as independent.",
     "n": 27,
     "options": [
      "R remains unchanged while S decreases because each branch uses a separate copy of Q.",
      "R and S decrease because Q is the product needed as reactant for both branches.",
      "R and S increase because Q cannot be consumed and instead piles up for other reactions.",
      "Neither R nor S changes because pathway products are recycled independently of the earlier steps."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Thermodynamics",
     "stem": "A cell breaks down food and uses the energy to contract a muscle protein, while its surroundings warm slightly. A student says some energy has become 'life force' that is no longer energy. Which correction is best?",
     "correct": "Chemical energy was transformed into motion and heat; the total energy remains conserved.",
     "distractors": [
      "Life force is a new energy form so cells can increase total energy.",
      "The heat released proves that some of the energy was destroyed during contraction.",
      "The cell created the energy for contraction because muscle motion cannot come from food."
     ],
     "why": "The first law requires energy to be conserved: food's chemical energy is transformed into motion and heat, not into a non-energy 'life force.' The distractors invoke energy creation or destruction.",
     "n": 28,
     "options": [
      "The cell created the energy for contraction because muscle motion cannot come from food.",
      "The heat released proves that some of the energy was destroyed during contraction.",
      "Life force is a new energy form so cells can increase total energy.",
      "Chemical energy was transformed into motion and heat; the total energy remains conserved."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Coupling",
     "stem": "Normally, reaction E's released energy powers reaction N. A mutation prevents the two from being coupled, though both enzymes still work. What is the most likely immediate result?",
     "correct": "More of E's energy escapes as heat and N proceeds poorly or stops.",
     "distractors": [
      "E stops releasing energy because its released energy must be stored by N.",
      "N begins releasing energy and can now drive E in the opposite direction.",
      "The two reactions fuse into a single enzyme that releases no heat at all."
     ],
     "why": "Coupling normally uses energy from an exergonic reaction to drive an endergonic one; without coupling, more energy escapes as heat and the energy-requiring reaction stalls. The wrong options assume energy must be stored or that coupling fuses enzymes.",
     "n": 29,
     "options": [
      "The two reactions fuse into a single enzyme that releases no heat at all.",
      "More of E's energy escapes as heat and N proceeds poorly or stops.",
      "N begins releasing energy and can now drive E in the opposite direction.",
      "E stops releasing energy because its released energy must be stored by N."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Conservation of Pathways",
     "stem": "Glycolysis and oxidative phosphorylation occur in the same order in Archaea, Bacteria, and Eukarya. A student concludes these must be the most efficient possible pathways. Which response best fits the evidence?",
     "correct": "Their conservation across domains suggests common ancestry, not proof of maximum efficiency.",
     "distractors": [
      "Their presence in all domains proves no other metabolic pathway can exist.",
      "Their order is similar because all three domains live in identical environments.",
      "Their similarity means the domains are actually one species with different cell shapes."
     ],
     "why": "The same pathways in the same order across all three domains are evidence of common ancestry, not proof of optimal efficiency or identical environments. The wrong options overread similarity as proof, environmental forcing, or one species.",
     "n": 30,
     "options": [
      "Their conservation across domains suggests common ancestry, not proof of maximum efficiency.",
      "Their presence in all domains proves no other metabolic pathway can exist.",
      "Their order is similar because all three domains live in identical environments.",
      "Their similarity means the domains are actually one species with different cell shapes."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Homeostasis",
     "stem": "A cell's internal pH is kept near 7.2 even though the pond outside is pH 5. A pump that exports protons fails, pH drops, and enzymes stop. Which requirement is most directly shown to depend on the membrane?",
     "correct": "Maintaining a stable internal environment for enzymes by controlling what crosses the membrane.",
     "distractors": [
      "Obtaining more energy than the cell uses by importing protons from the pond.",
      "Being made of cells since a membrane is the only structure all cells share.",
      "Getting rid of all waste because protons are the cell's only waste product."
     ],
     "why": "The plasma membrane controls what enters and leaves, helping keep internal pH at a level where enzymes work; losing that control disrupts homeostasis. The wrong options confuse pH regulation with energy gain, cell composition, or waste removal.",
     "n": 31,
     "options": [
      "Obtaining more energy than the cell uses by importing protons from the pond.",
      "Being made of cells since a membrane is the only structure all cells share.",
      "Maintaining a stable internal environment for enzymes by controlling what crosses the membrane.",
      "Getting rid of all waste because protons are the cell's only waste product."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane Transport",
     "stem": "A cell's membrane normally lets glucose enter and lets a waste molecule leave. When both transport proteins are removed, glucose stays outside and waste builds inside, so the cell stops working. Which requirements does the membrane directly serve here?",
     "correct": "Taking in needed nutrients and getting rid of waste molecules.",
     "distractors": [
      "Being made of cells and maintaining a stable internal temperature.",
      "Obtaining more energy than used and conserving ancient metabolic pathways.",
      "Creating energy and destroying waste before it can leave the cell."
     ],
     "why": "The membrane controls what enters and leaves, so blocking glucose uptake and trapping waste disrupts nutrient acquisition and waste removal. The distractors confuse transport with cell composition, energy creation, or ancestry.",
     "n": 32,
     "options": [
      "Taking in needed nutrients and getting rid of waste molecules.",
      "Creating energy and destroying waste before it can leave the cell.",
      "Being made of cells and maintaining a stable internal temperature.",
      "Obtaining more energy than used and conserving ancient metabolic pathways."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic Pathways",
     "stem": "A cell converts a nutrient through five enzyme-catalyzed steps instead of one explosive reaction. A student says the extra enzymes must destroy some of the nutrient's energy to reduce heat. Which correction is best?",
     "correct": "Stepwise reactions use released energy for cellular work, reducing heat release without destroying energy.",
     "distractors": [
      "Each enzyme destroys part of the nutrient's energy which is why less heat appears.",
      "The pathway creates additional energy at each step so the total heat released must decrease.",
      "Enzymes lower the total energy available by converting some energy into extra nutrient molecules."
     ],
     "why": "Running reactions in sequence lets the cell use released energy for useful work and reduces heat released to the environment; the first law forbids destroying energy. The wrong options invoke energy destruction, energy creation, or energy becoming extra nutrients.",
     "n": 33,
     "options": [
      "Enzymes lower the total energy available by converting some energy into extra nutrient molecules.",
      "Each enzyme destroys part of the nutrient's energy which is why less heat appears.",
      "The pathway creates additional energy at each step so the total heat released must decrease.",
      "Stepwise reactions use released energy for cellular work, reducing heat release without destroying energy."
     ],
     "answer": "D"
    }
   ]
  },
  {
   "set": 2,
   "generated": "2027-01-01",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "First law of thermodynamics",
     "stem": "A mouse, food, and air are sealed inside an insulated chamber. Over an hour the mouse moves, food is digested, and the air warms, while no energy crosses the walls. The total energy in the chamber is unchanged. Which principle best explains this observation?",
     "correct": "First law: energy is conserved and only transformed.",
     "distractors": [
      "Second law: energy is destroyed when heat forms.",
      "First law: living things create energy from food.",
      "Second law: heat is always conserved while motion disappears."
     ],
     "why": "The chamber's total energy stays constant because chemical energy becomes motion and heat, so nothing is created or destroyed. The creation option exploits the idea that life makes energy; the destruction option treats heat as lost energy.",
     "n": 1,
     "options": [
      "First law: living things create energy from food.",
      "First law: energy is conserved and only transformed.",
      "Second law: energy is destroyed when heat forms.",
      "Second law: heat is always conserved while motion disappears."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy and energy dissipation",
     "stem": "A falling weight turns a paddle in a tank of water. The weight slows to a stop and the water warms slightly. No mechanism in the tank can raise the weight back to its original height. Which principle best explains this?",
     "correct": "Second law: useful energy dissipated as heat, raising entropy.",
     "distractors": [
      "First law: the weight's energy was destroyed by friction.",
      "First law: the water created heat energy from nothing.",
      "Second law: the water's heat cannot spread to cooler water."
     ],
     "why": "The weight's motion ends as dispersed heat, so the water's entropy rises and that energy cannot be fully reused. The first-law options confuse conservation with creation or destruction; the last reverses heat spreading.",
     "n": 2,
     "options": [
      "First law: the water created heat energy from nothing.",
      "Second law: the water's heat cannot spread to cooler water.",
      "First law: the weight's energy was destroyed by friction.",
      "Second law: useful energy dissipated as heat, raising entropy."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Borrowed energy",
     "stem": "An electric eel delivers a shock using energy stored from fish it ate. Those fish ate smaller organisms that lived on algae. Which statement best describes the energy the eel uses?",
     "correct": "Borrowed energy originally captured from sunlight by algae.",
     "distractors": [
      "Energy created inside the eel when its cells fire.",
      "Energy destroyed during digestion and recreated by muscles.",
      "Energy borrowed from sunlight but made by the fish."
     ],
     "why": "The eel's energy traces back to sunlight captured by algae and was transformed along the food chain, not created. One option invents creation, one destruction, and one misassigns sunlight capture to fish.",
     "n": 3,
     "options": [
      "Energy borrowed from sunlight but made by the fish.",
      "Energy created inside the eel when its cells fire.",
      "Energy destroyed during digestion and recreated by muscles.",
      "Borrowed energy originally captured from sunlight by algae."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathways",
     "stem": "A metabolic map of a cell shows molecule W being made by one enzyme, then consumed by two different enzymes that start two separate branches. Which statement best describes W?",
     "correct": "It is a shared intermediate linking metabolic pathways.",
     "distractors": [
      "It is an enzyme that catalyzes both branch reactions.",
      "It is a waste product cells must always excrete.",
      "It is the final product of both metabolic branches."
     ],
     "why": "W is the product of one step and the reactant for two later steps, so it links branches as an intermediate. Calling it an enzyme, waste, or final product misreads the pathway map.",
     "n": 4,
     "options": [
      "It is the final product of both metabolic branches.",
      "It is a shared intermediate linking metabolic pathways.",
      "It is a waste product cells must always excrete.",
      "It is an enzyme that catalyzes both branch reactions."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "A cell builds a long protein, an energy-requiring process, while breaking high-energy bonds that release energy. The two reactions are paired so the protein still forms. Which term best describes this pairing and its benefit?",
     "correct": "Energy coupling; the exergonic reaction powers the endergonic one.",
     "distractors": [
      "Metabolism; separate pathways share one enzyme for both reactions.",
      "Entropy; disorder from one reaction drives the other reaction forward.",
      "Conservation; energy is destroyed in one reaction and recreated later."
     ],
     "why": "Coupling lets energy released by an exergonic reaction drive an endergonic one instead of escaping as heat. The enzyme-sharing option repeats the coupling misconception; entropy and destruction misuse the laws.",
     "n": 5,
     "options": [
      "Metabolism; separate pathways share one enzyme for both reactions.",
      "Entropy; disorder from one reaction drives the other reaction forward.",
      "Energy coupling; the exergonic reaction powers the endergonic one.",
      "Conservation; energy is destroyed in one reaction and recreated later."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Conserved pathways",
     "stem": "A newly discovered microbe from deep rock has no nucleus but runs glycolysis followed by oxidative phosphorylation, in that order. What is the most reasonable inference about these pathways?",
     "correct": "They are conserved and point to common ancestry.",
     "distractors": [
      "They are the most efficient possible metabolic pathways.",
      "They occur only in prokaryotes and never in eukaryotes.",
      "They prove this microbe is really a eukaryote."
     ],
     "why": "Glycolysis and oxidative phosphorylation occur in the same order across all three domains, suggesting conserved inheritance rather than maximal efficiency. The other options misread conservation as efficiency, domain restriction, or eukaryotic identity.",
     "n": 6,
     "options": [
      "They are conserved and point to common ancestry.",
      "They prove this microbe is really a eukaryote.",
      "They are the most efficient possible metabolic pathways.",
      "They occur only in prokaryotes and never in eukaryotes."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Stable internal environment",
     "stem": "A kangaroo rat is active in a desert where air temperature swings widely. Its body temperature and blood pH stay within narrow ranges, and its cells keep working. Which requirement of living things does this best illustrate?",
     "correct": "Maintaining a stable internal environment for enzymatic reactions.",
     "distractors": [
      "Obtaining more energy than the organism uses each day.",
      "Taking in nutrients and getting rid of cellular waste.",
      "Being made of many specialized cells working together."
     ],
     "why": "Holding temperature and pH steady despite outside swings is maintaining a stable internal environment, which keeps enzymes working. Energy intake, nutrient and waste handling, and cell makeup are different requirements.",
     "n": 7,
     "options": [
      "Being made of many specialized cells working together.",
      "Obtaining more energy than the organism uses each day.",
      "Maintaining a stable internal environment for enzymatic reactions.",
      "Taking in nutrients and getting rid of cellular waste."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Nutrients and waste",
     "stem": "A kidney cell continually takes in glucose and amino acids and releases carbon dioxide and urea across its membrane. Which pair of requirements of living things does this most directly demonstrate?",
     "correct": "Taking in nutrients and eliminating waste products.",
     "distractors": [
      "Maintaining a stable internal environment and growing larger.",
      "Obtaining more energy than used, and being cellular.",
      "Reproducing new cells and responding to external stimuli."
     ],
     "why": "Glucose and amino acids are nutrients taken in; carbon dioxide and urea are wastes released. The other pairs name different requirements, such as homeostasis, energy balance, cell makeup, or responses not shown.",
     "n": 8,
     "options": [
      "Taking in nutrients and eliminating waste products.",
      "Maintaining a stable internal environment and growing larger.",
      "Reproducing new cells and responding to external stimuli.",
      "Obtaining more energy than used, and being cellular."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolism",
     "stem": "A plant carries out photosynthesis, cellular respiration, starch storage, and mineral uptake in different tissues. A student asks which of these counts as the plant's metabolism. Which answer is correct?",
     "correct": "All of them together make up the plant's metabolism.",
     "distractors": [
      "Only the reactions that release energy count as metabolism.",
      "Only photosynthesis and respiration count as the plant's metabolism.",
      "Metabolism is one enzyme that speeds all four cellular processes."
     ],
     "why": "Metabolism means all the chemical reactions in a living thing, including photosynthesis, respiration, storage, and uptake. The other options wrongly limit metabolism to energy release or two processes, or call it one enzyme.",
     "n": 9,
     "options": [
      "All of them together make up the plant's metabolism.",
      "Only photosynthesis and respiration count as the plant's metabolism.",
      "Only the reactions that release energy count as metabolism.",
      "Metabolism is one enzyme that speeds all four cellular processes."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane control",
     "stem": "A cell sits in pond water containing many dissolved substances. Its internal chemistry stays different from the pond because transport proteins in the plasma membrane admit some molecules and block others. Which requirement does this illustrate?",
     "correct": "The plasma membrane controls what enters and leaves.",
     "distractors": [
      "The cell obtains more energy than it uses daily.",
      "The cell is made of many smaller living cells.",
      "The cell releases heat and increases pond disorder."
     ],
     "why": "Selective transport keeps the cell's internal chemistry distinct from the pond, showing membrane control of entry and exit. The other options describe energy balance, cell composition, or entropy rather than this selective barrier.",
     "n": 10,
     "options": [
      "The cell is made of many smaller living cells.",
      "The plasma membrane controls what enters and leaves.",
      "The cell releases heat and increases pond disorder.",
      "The cell obtains more energy than it uses daily."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy input and output",
     "stem": "A poison stops a cell's nutrient breakdown, but its ion pumps and repair enzymes keep using energy for several minutes. What must happen to the cell, and why?",
     "correct": "It dies because energy output exceeds input.",
     "distractors": [
      "It grows because pumps create stored energy.",
      "It stays healthy because stored energy lasts forever.",
      "It becomes orderly because no heat is released."
     ],
     "why": "With no new energy input, continued output drains reserves until the cell can no longer maintain itself and dies. The other options assume energy can be created, stored indefinitely, or used without heat loss.",
     "n": 11,
     "options": [
      "It stays healthy because stored energy lasts forever.",
      "It grows because pumps create stored energy.",
      "It dies because energy output exceeds input.",
      "It becomes orderly because no heat is released."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Thermodynamics Laws",
     "stem": "A student's notes say: 'The first law means cells must release heat, and the second law means energy cannot be destroyed.' Which correction best states both laws as they apply to a cell?",
     "correct": "The first law says energy is conserved; the second says use increases disorder and heat.",
     "distractors": [
      "The first law says use increases disorder; the second says energy is conserved as heat.",
      "The first law says cells create heat; the second says disorder decreases whenever energy is used.",
      "The first law says heat is destroyed; the second says energy is conserved while disorder falls."
     ],
     "why": "The first law is conservation, not heat production; the second law describes rising disorder and heat loss, not energy conservation. Swapping the two is the common misconception.",
     "n": 12,
     "options": [
      "The first law says cells create heat; the second says disorder decreases whenever energy is used.",
      "The first law says use increases disorder; the second says energy is conserved as heat.",
      "The first law says heat is destroyed; the second says energy is conserved while disorder falls.",
      "The first law says energy is conserved; the second says use increases disorder and heat."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy and Conservation",
     "stem": "A student says that because metabolism makes a cell's molecules more disordered, some energy must have been destroyed, violating the first law. Which response best resolves this?",
     "correct": "Energy is conserved but spreads as heat, so total disorder increases.",
     "distractors": [
      "Energy is destroyed when disorder rises, but cells replace it from nutrients.",
      "Energy is created as molecules disorder, keeping the cell's total energy constant.",
      "Disorder falls when heat is released, restoring energy that was destroyed."
     ],
     "why": "The first law conserves energy; the second law says used energy disperses as heat and disorder rises. 'Destroyed energy' confuses increasing entropy with loss of energy.",
     "n": 13,
     "options": [
      "Energy is conserved but spreads as heat, so total disorder increases.",
      "Disorder falls when heat is released, restoring energy that was destroyed.",
      "Energy is destroyed when disorder rises, but cells replace it from nutrients.",
      "Energy is created as molecules disorder, keeping the cell's total energy constant."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Domains and Conserved Pathways",
     "stem": "A single-celled organism with a nucleus carries out glycolysis and oxidative phosphorylation. A student calls it a bacterium because it is unicellular. Which correction is best?",
     "correct": "It belongs to Eukarya, since protists are eukaryotes; those pathways are widespread anyway.",
     "distractors": [
      "It belongs to Bacteria, since all unicellular organisms are prokaryotes despite the nucleus.",
      "It belongs to Archaea, since Archaea are eukaryotes with nuclei and the same pathways.",
      "It belongs to Eukarya, since all eukaryotes are single-celled and lack bacterial pathways."
     ],
     "why": "Eukarya includes protists, animals, plants, and fungi, while Bacteria and Archaea are prokaryotes; the pathways do not determine domain. Treating every unicellular organism as a bacterium confuses cell number with domain.",
     "n": 14,
     "options": [
      "It belongs to Eukarya, since all eukaryotes are single-celled and lack bacterial pathways.",
      "It belongs to Archaea, since Archaea are eukaryotes with nuclei and the same pathways.",
      "It belongs to Eukarya, since protists are eukaryotes; those pathways are widespread anyway.",
      "It belongs to Bacteria, since all unicellular organisms are prokaryotes despite the nucleus."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Waste and Internal Environment",
     "stem": "A cell's waste is not removed, and its internal pH begins to fall; its enzymes slow and stop. Which requirement of living things is most directly failing here?",
     "correct": "Removing waste to keep internal conditions stable for working enzymes.",
     "distractors": [
      "Taking in nutrients to build new cells and release energy.",
      "Being made of cells so membranes control all internal reactions.",
      "Obtaining more energy than used so growth continues despite waste."
     ],
     "why": "Waste retention shifts internal pH and disables enzymes, so the cell fails to maintain stable internal conditions. Treating waste removal as optional ignores that it protects internal chemistry.",
     "n": 15,
     "options": [
      "Being made of cells so membranes control all internal reactions.",
      "Obtaining more energy than used so growth continues despite waste.",
      "Taking in nutrients to build new cells and release energy.",
      "Removing waste to keep internal conditions stable for working enzymes."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane Control",
     "stem": "A student claims a cell would be fine with a fully permeable membrane because its contents would simply equilibrate with the pond. Which requirement does this reasoning ignore?",
     "correct": "The membrane must control entry and exit to maintain internal conditions.",
     "distractors": [
      "The cell must obtain more energy than it uses while equilibrating.",
      "The cell must be made of many cells to control a pond.",
      "The cell must remove all waste before it can equilibrate safely."
     ],
     "why": "The plasma membrane selectively controls what enters and leaves, keeping internal conditions different from the pond. Full permeability would erase those conditions rather than make the cell healthy.",
     "n": 16,
     "options": [
      "The cell must remove all waste before it can equilibrate safely.",
      "The membrane must control entry and exit to maintain internal conditions.",
      "The cell must obtain more energy than it uses while equilibrating.",
      "The cell must be made of many cells to control a pond."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Coupling",
     "stem": "Reaction L releases energy and reaction M requires energy. When the cell couples them, M proceeds. A student says coupling must make both reactions energy-releasing. Which correction is best?",
     "correct": "L remains energy-releasing and its released energy drives the energy-requiring M.",
     "distractors": [
      "M becomes energy-releasing too, while L absorbs energy to stay balanced.",
      "Both reactions absorb energy, with L's enzyme supplying the energy directly.",
      "L and M merge into one reaction releasing energy without any enzyme."
     ],
     "why": "Coupling pairs an exergonic reaction with an endergonic one, using the first's released energy to power the second; it does not convert both into energy-releasing reactions or merge them.",
     "n": 17,
     "options": [
      "L remains energy-releasing and its released energy drives the energy-requiring M.",
      "Both reactions absorb energy, with L's enzyme supplying the energy directly.",
      "L and M merge into one reaction releasing energy without any enzyme.",
      "M becomes energy-releasing too, while L absorbs energy to stay balanced."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic Pathway Intermediates",
     "stem": "In a pathway, enzyme 1 makes B from A, enzyme 2 makes C from B, and enzyme 3 makes D from C. A student calls B and C waste because neither is the final product. Which correction is best?",
     "correct": "B and C are intermediates; each is a product then the next step's reactant.",
     "distractors": [
      "B and C are waste; only molecules at the pathway's start and end matter.",
      "B and C are enzymes; each speeds the next reaction but is not consumed.",
      "B and C are energy carriers; each stores heat released by the preceding enzyme."
     ],
     "why": "In a sequential metabolic pathway, the product of one enzyme-catalyzed step is the reactant for the next, so B and C are intermediates rather than waste. Calling only endpoints meaningful misreads pathway organization.",
     "n": 18,
     "options": [
      "B and C are enzymes; each speeds the next reaction but is not consumed.",
      "B and C are waste; only molecules at the pathway's start and end matter.",
      "B and C are intermediates; each is a product then the next step's reactant.",
      "B and C are energy carriers; each stores heat released by the preceding enzyme."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Energy Budgets",
     "stem": "A student claims a cell can release more energy than it takes in because it should be highly efficient. Which statement best explains why this cannot continue?",
     "correct": "Output above input draws on stored energy; once depleted, the cell dies.",
     "distractors": [
      "Output above input shows efficiency above 100%, which cells can maintain indefinitely.",
      "Output above input is normal because heat loss creates the extra energy used.",
      "Output above input is harmless because living things can create energy when growing."
     ],
     "why": "Because every transformation loses heat, useful output depends on greater input; excess output must come from stored reserves and cannot last. The claim treats high efficiency as creating energy, which the first law forbids.",
     "n": 19,
     "options": [
      "Output above input shows efficiency above 100%, which cells can maintain indefinitely.",
      "Output above input draws on stored energy; once depleted, the cell dies.",
      "Output above input is normal because heat loss creates the extra energy used.",
      "Output above input is harmless because living things can create energy when growing."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Common Ancestry Evidence",
     "stem": "A student finds the same glycolytic steps in the same order in a bacterium and a human cell and concludes they must be the same species. Which interpretation is better?",
     "correct": "Shared conserved pathway suggests common ancestry, not identical species.",
     "distractors": [
      "Shared conserved pathway proves both cells use the fastest metabolism.",
      "Shared conserved pathway shows neither cell can ever change metabolism.",
      "Shared conserved pathway means both cells live in identical environments."
     ],
     "why": "Conservation of the same pathway in the same order across very different organisms points to common ancestry, not identical species, fastest metabolism, or identical environments.",
     "n": 20,
     "options": [
      "Shared conserved pathway suggests common ancestry, not identical species.",
      "Shared conserved pathway shows neither cell can ever change metabolism.",
      "Shared conserved pathway means both cells live in identical environments.",
      "Shared conserved pathway proves both cells use the fastest metabolism."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Cell Requirement",
     "stem": "A student says a single bacterium cannot be considered alive because it is not made of many cells like a plant. Which correction best follows from the requirements covered?",
     "correct": "Being made of cells includes being one cell, so a bacterium qualifies.",
     "distractors": [
      "Being made of cells means having tissues, so a bacterium does not qualify.",
      "A bacterium qualifies only when it joins a colony of many cells.",
      "A bacterium qualifies only if its cells form many tissues and organs."
     ],
     "why": "The requirement is to be made of cells; a bacterium is a single cell and therefore meets it. Requiring many cells or tissues confuses the basic requirement with more complex organization.",
     "n": 21,
     "options": [
      "A bacterium qualifies only if its cells form many tissues and organs.",
      "Being made of cells means having tissues, so a bacterium does not qualify.",
      "Being made of cells includes being one cell, so a bacterium qualifies.",
      "A bacterium qualifies only when it joins a colony of many cells."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolism Definition",
     "stem": "A student studying a cell says its metabolism consists only of the reactions that break down food and release energy. Which correction is most accurate?",
     "correct": "Metabolism includes all cellular reactions, including energy-requiring synthesis.",
     "distractors": [
      "Metabolism includes only reactions building molecules and storing energy.",
      "Metabolism includes all reactions, but only heat-releasing ones count.",
      "Metabolism includes only coupled reactions, since others waste energy."
     ],
     "why": "Metabolism is all the reactions in a living thing, both energy-releasing breakdown and energy-requiring building. Restricting it to breakdown mistakes one part for the whole set.",
     "n": 22,
     "options": [
      "Metabolism includes all reactions, but only heat-releasing ones count.",
      "Metabolism includes only coupled reactions, since others waste energy.",
      "Metabolism includes all cellular reactions, including energy-requiring synthesis.",
      "Metabolism includes only reactions building molecules and storing energy."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "First law of thermodynamics",
     "stem": "Which measured result, if confirmed, would directly violate the first law of thermodynamics for a cell?",
     "correct": "A cell stores 100 kJ after taking in only 80 kJ with no other source.",
     "distractors": [
      "A cell converts 100 kJ chemical energy into 60 kJ work and 40 kJ heat.",
      "A cell releases 100 kJ heat after taking in 120 kJ nutrients and storing 20 kJ.",
      "A plant stores 80 kJ after absorbing 200 kJ light and releasing 120 kJ heat."
     ],
     "why": "The first law says energy cannot be created, so storing 100 kJ from only 80 kJ with no other input would require creating 20 kJ. The balanced options conserve energy, while the misconception is that cells can create energy.",
     "n": 23,
     "options": [
      "A cell converts 100 kJ chemical energy into 60 kJ work and 40 kJ heat.",
      "A cell releases 100 kJ heat after taking in 120 kJ nutrients and storing 20 kJ.",
      "A plant stores 80 kJ after absorbing 200 kJ light and releasing 120 kJ heat.",
      "A cell stores 100 kJ after taking in only 80 kJ with no other source."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "In a cell, reaction X releases 150 kJ and reaction Y requires 110 kJ. When X and Y are coupled, Y proceeds using energy from X. Assuming no other losses, how much energy from X remains as heat?",
     "correct": "40 kJ of heat",
     "distractors": [
      "150 kJ of heat",
      "110 kJ of heat",
      "260 kJ of heat total"
     ],
     "why": "Coupling channels 110 kJ into Y, leaving 150 minus 110, or 40 kJ, to dissipate as heat. The misconception is that all released energy can power the coupled reaction or simply disappear.",
     "n": 24,
     "options": [
      "40 kJ of heat",
      "150 kJ of heat",
      "260 kJ of heat total",
      "110 kJ of heat"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Energy balance",
     "stem": "A cell uses energy at 12 kJ per hour and takes in nutrients supplying 9 kJ per hour. It has 24 kJ of stored energy available. If these rates stay constant, how long can it continue before its stored energy runs out?",
     "correct": "About 8 hours",
     "distractors": [
      "About 2 hours",
      "About 24 hours",
      "It never runs out"
     ],
     "why": "The cell spends 3 kJ more per hour than it takes in, so 24 divided by 3 gives 8 hours. The misconception is that output may exceed input indefinitely, which would exhaust stored energy.",
     "n": 25,
     "options": [
      "It never runs out",
      "About 8 hours",
      "About 2 hours",
      "About 24 hours"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathways",
     "stem": "In a cell, enzyme 1 converts A to B and enzyme 2 converts B to C. Enzyme 1 is removed, but B is supplied from outside. Which outcome is most likely?",
     "correct": "C is still made because enzyme 2 uses supplied B.",
     "distractors": [
      "C stops because enzyme 1 is required for every later step.",
      "C is made because enzyme 2 converts A directly to C.",
      "B accumulates and C cannot form because pathways cannot be bypassed."
     ],
     "why": "The product of step 1 is the reactant of step 2, so supplying B lets enzyme 2 make C even without enzyme 1. The misconception is that a pathway cannot be entered at an intermediate.",
     "n": 26,
     "options": [
      "C stops because enzyme 1 is required for every later step.",
      "B accumulates and C cannot form because pathways cannot be bypassed.",
      "C is still made because enzyme 2 uses supplied B.",
      "C is made because enzyme 2 converts A directly to C."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Second law of thermodynamics",
     "stem": "A cell captures 65% of nutrient energy in ATP and releases 35% as heat. Which statement best explains the 35%?",
     "correct": "No transformation is 100% efficient, so some energy always dissipates as heat.",
     "distractors": [
      "The first law is violated because that 35% of energy is destroyed.",
      "The released heat increases cellular order and therefore lowers total entropy everywhere.",
      "The cell could capture all 100% if its enzymes were perfectly efficient catalysts."
     ],
     "why": "The second law requires energy use to increase disorder, with part always lost as heat, so no transformation is perfectly efficient. The misconceptions are that heat increases order or that perfect enzymes would eliminate the loss.",
     "n": 27,
     "options": [
      "No transformation is 100% efficient, so some energy always dissipates as heat.",
      "The released heat increases cellular order and therefore lowers total entropy everywhere.",
      "The cell could capture all 100% if its enzymes were perfectly efficient catalysts.",
      "The first law is violated because that 35% of energy is destroyed."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Internal environment",
     "stem": "A cell spends energy pumping protons out so its internal pH stays near 7.2, allowing its enzymes to work. When nutrient breakdown is blocked, proton pumping slows and internal pH falls. Which two requirements of living things are most clearly linked here?",
     "correct": "Obtaining enough energy and maintaining a stable internal environment.",
     "distractors": [
      "Creating new energy and the ability to grow much larger.",
      "Taking in nutrients and being made of many cells.",
      "Removing waste and keeping all internal conditions exactly unchanged."
     ],
     "why": "Proton pumping uses energy from nutrient breakdown to hold pH in the range enzymes need, linking energy acquisition with stable internal conditions. The distractors assume cells create energy or confuse stability with total constancy.",
     "n": 28,
     "options": [
      "Creating new energy and the ability to grow much larger.",
      "Taking in nutrients and being made of many cells.",
      "Removing waste and keeping all internal conditions exactly unchanged.",
      "Obtaining enough energy and maintaining a stable internal environment."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Cell requirement",
     "stem": "A lab mixture of enzymes and nutrients performs several metabolic reactions and releases heat, but microscopic and chemical tests show it contains no cells or cell membranes. Which requirement of living things does it most clearly fail?",
     "correct": "It is not made of cells.",
     "distractors": [
      "It cannot obtain or use energy.",
      "It cannot carry out any energy-releasing reactions.",
      "It cannot transform energy between different forms."
     ],
     "why": "Living things must be made of cells; a cell-free mixture may run reactions and release heat but still fails that requirement. The other options conflict with the observed metabolic reactions and heat release.",
     "n": 29,
     "options": [
      "It cannot carry out any energy-releasing reactions.",
      "It is not made of cells.",
      "It cannot transform energy between different forms.",
      "It cannot obtain or use energy."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Conserved pathways",
     "stem": "Archaea, Bacteria, and Eukarya normally run glycolysis and oxidative phosphorylation in the same order. Suppose a new archaeon ran them in the reverse order. Which conclusion would this most directly weaken?",
     "correct": "These pathways have been conserved in the same order across domains.",
     "distractors": [
      "These pathways are present in all three domains of living things.",
      "Glycolysis is an ancient pathway shared by many different living things.",
      "Oxidative phosphorylation is an energy-yielding metabolic pathway found in all three domains."
     ],
     "why": "The conservation evidence includes both the pathways' presence and their same order across domains. A reversed order would weaken the same-order claim, not the mere presence of the pathways.",
     "n": 30,
     "options": [
      "These pathways have been conserved in the same order across domains.",
      "Oxidative phosphorylation is an energy-yielding metabolic pathway found in all three domains.",
      "Glycolysis is an ancient pathway shared by many different living things.",
      "These pathways are present in all three domains of living things."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Energy transformation",
     "stem": "A cell regenerates ATP using energy released from glucose. The glucose was made by a plant using sunlight. A student says the cell created the energy in ATP. Which correction is best?",
     "correct": "The cell transformed borrowed chemical energy into ATP bonds.",
     "distractors": [
      "The cell created new energy because ATP stores high energy.",
      "The plant created new energy when sunlight struck its leaves.",
      "ATP energy was destroyed when the glucose molecules were made."
     ],
     "why": "The first law says living things cannot create energy; ATP's energy is transformed from glucose, whose energy came from sunlight, so it is borrowed. The misconception is that organisms create or destroy energy.",
     "n": 31,
     "options": [
      "ATP energy was destroyed when the glucose molecules were made.",
      "The cell transformed borrowed chemical energy into ATP bonds.",
      "The cell created new energy because ATP stores high energy.",
      "The plant created new energy when sunlight struck its leaves."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolism",
     "stem": "On a cell's metabolic map, one branch breaks down sugar and releases energy, while another builds membrane lipids and uses energy. A student asks which branch belongs to metabolism. Which answer is correct?",
     "correct": "Both branches, because metabolism includes all reactions in the cell.",
     "distractors": [
      "Only the sugar branch, because metabolism means breaking molecules down.",
      "Only the lipid branch, because metabolism means building cell parts.",
      "Neither branch, because metabolism only refers to reactions occurring outside cells."
     ],
     "why": "Metabolism is all the reactions in a living thing, both those that release energy and those that require it. The misconception is that metabolism names only breakdown, only synthesis, or only extracellular reactions.",
     "n": 32,
     "options": [
      "Only the lipid branch, because metabolism means building cell parts.",
      "Neither branch, because metabolism only refers to reactions occurring outside cells.",
      "Only the sugar branch, because metabolism means breaking molecules down.",
      "Both branches, because metabolism includes all reactions in the cell."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane transport",
     "stem": "A cell has one membrane transporter that brings in a nutrient and a different transporter that exports a waste. A drug blocks only the export transporter. Which outcome is most direct?",
     "correct": "Waste builds up inside the cell while nutrient uptake continues.",
     "distractors": [
      "Nutrient uptake stops because both membrane transporters must work together.",
      "The cell creates extra energy to replace the blocked export transporter.",
      "The membrane becomes fully permeable so waste leaves by simple diffusion."
     ],
     "why": "The plasma membrane controls what enters and leaves; blocking only waste export lets nutrients keep entering while waste accumulates. The distractors assume linked transporters, energy creation, or spontaneous permeability.",
     "n": 33,
     "options": [
      "Nutrient uptake stops because both membrane transporters must work together.",
      "The membrane becomes fully permeable so waste leaves by simple diffusion.",
      "The cell creates extra energy to replace the blocked export transporter.",
      "Waste builds up inside the cell while nutrient uptake continues."
     ],
     "answer": "D"
    }
   ]
  },
  {
   "set": 3,
   "generated": "2027-01-01",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "Energy budgets",
     "stem": "A cell performs 60 kJ of useful work and excretes 25 kJ of waste products. It also must release heat. Which nutrient energy input could keep it running indefinitely without using stored reserves?",
     "correct": "100 kJ of nutrient energy",
     "distractors": [
      "70 kJ of nutrient energy",
      "80 kJ of nutrient energy",
      "85 kJ of nutrient energy"
     ],
     "why": "Work plus waste is already 85 kJ, and heat loss is unavoidable, so input must exceed 85 kJ. The wrong options treat output as equal to or less than input, ignoring heat.",
     "n": 1,
     "options": [
      "85 kJ of nutrient energy",
      "70 kJ of nutrient energy",
      "100 kJ of nutrient energy",
      "80 kJ of nutrient energy"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "A cell needs 40 kJ of energy to assemble a protein. A nearby exergonic reaction releases exactly 40 kJ. A student claims coupling these two reactions can power the assembly with no heat loss. Which correction is best?",
     "correct": "Coupling cannot be 100% efficient; some energy is lost as heat, so more than 40 kJ is needed.",
     "distractors": [
      "Coupling can be 100% efficient; all 40 kJ is stored in the protein with no heat ever lost.",
      "Coupling cannot be 100% efficient; the reaction releases no heat, so exactly 40 kJ is needed for assembly.",
      "Coupling can be 100% efficient; the missing energy is destroyed, so exactly 40 kJ alone powers the assembly."
     ],
     "why": "No transformation is 100% efficient; even a coupled exergonic reaction loses some energy as heat, so an exact 40 kJ release cannot supply a full 40 kJ task. The wrong options claim zero heat loss or destroyed energy.",
     "n": 2,
     "options": [
      "Coupling cannot be 100% efficient; some energy is lost as heat, so more than 40 kJ is needed.",
      "Coupling can be 100% efficient; the missing energy is destroyed, so exactly 40 kJ alone powers the assembly.",
      "Coupling can be 100% efficient; all 40 kJ is stored in the protein with no heat ever lost.",
      "Coupling cannot be 100% efficient; the reaction releases no heat, so exactly 40 kJ is needed for assembly."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Conservation of energy",
     "stem": "A cell uses 30 kJ released from ATP hydrolysis to build a protein. During the process, 10 kJ leaves the cell as heat. Assuming no other energy losses, how much energy is stored in the new protein's bonds?",
     "correct": "20 kJ",
     "distractors": [
      "10 kJ",
      "30 kJ",
      "40 kJ"
     ],
     "why": "By conservation, the 30 kJ input is split between 10 kJ heat and 20 kJ stored in the protein's new bonds. The 30 kJ option ignores heat loss, and 40 kJ wrongly adds heat to input.",
     "n": 3,
     "options": [
      "30 kJ",
      "40 kJ",
      "10 kJ",
      "20 kJ"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathways",
     "stem": "A cell's metabolic map shows A → B → C and B → D. A drug blocks only the enzyme that converts B to D. Which outcome best follows from this pathway organization?",
     "correct": "C is still made, but D is not formed.",
     "distractors": [
      "D is still made, but C is not formed.",
      "C and D stop because B is not made.",
      "A builds up because B cannot be converted onward."
     ],
     "why": "Blocking only the B → D branch leaves the main A → B → C route able to make C, while D cannot be produced. The wrong options assume B is not made or that both branches share the blocked step.",
     "n": 4,
     "options": [
      "C is still made, but D is not formed.",
      "C and D stop because B is not made.",
      "A builds up because B cannot be converted onward.",
      "D is still made, but C is not formed."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Pathway energy accounting",
     "stem": "On a cell's metabolic map, A → B releases 18 kJ, B → C requires 7 kJ, and C → D releases 12 kJ. Assuming no other losses, what is the net energy released by converting A to D?",
     "correct": "23 kJ",
     "distractors": [
      "37 kJ",
      "13 kJ",
      "7 kJ"
     ],
     "why": "The net is 18 − 7 + 12 = 23 kJ; energy-requiring steps are subtracted and energy-releasing steps are added. The 37 kJ option adds all three values, ignoring that B → C requires input.",
     "n": 5,
     "options": [
      "13 kJ",
      "37 kJ",
      "23 kJ",
      "7 kJ"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Requirements of life",
     "stem": "A crystal in a saturated solution grows by adding molecules and releases heat. It has no cells, no plasma membrane, and no enzymes. A student says it is alive because it grows and releases heat. Which requirement of living things is most clearly missing?",
     "correct": "It is not made of living cells.",
     "distractors": [
      "It cannot obtain more energy than used.",
      "It cannot release waste products to surroundings.",
      "It cannot keep its internal temperature stable."
     ],
     "why": "The object lacks cells, so it fails the requirement that living things be made of cells; growth by adding molecules and heat release alone do not make it alive. The other options describe requirements not directly ruled out by the observations.",
     "n": 6,
     "options": [
      "It cannot release waste products to surroundings.",
      "It is not made of living cells.",
      "It cannot obtain more energy than used.",
      "It cannot keep its internal temperature stable."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Internal environment",
     "stem": "A cell in a pond keeps internal pH near 7.2 and temperature near 37°C while the pond swings widely. A student says this stability shows the cell needs no energy. Which correction is best?",
     "correct": "Stability requires energy, so the cell must keep taking in nutrients.",
     "distractors": [
      "Stability is automatic once the membrane is intact, needing no energy.",
      "Stability means the cell has stopped metabolism and needs no nutrients.",
      "Stability proves the cell creates energy to maintain its internal conditions."
     ],
     "why": "Holding pH and temperature steady while the pond changes requires work by transport proteins and enzymes, so the cell must continually obtain energy from nutrients. The wrong options treat stability as automatic or as evidence that energy is created or metabolism stops.",
     "n": 7,
     "options": [
      "Stability proves the cell creates energy to maintain its internal conditions.",
      "Stability is automatic once the membrane is intact, needing no energy.",
      "Stability requires energy, so the cell must keep taking in nutrients.",
      "Stability means the cell has stopped metabolism and needs no nutrients."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Nutrients and waste",
     "stem": "A cell can take in nutrients and keep its pH stable, but a blocked transporter prevents a waste molecule from leaving. A student says waste removal is optional. Which correction best follows from the requirements of living things?",
     "correct": "Waste removal is required; buildup can disrupt the cell's internal environment.",
     "distractors": [
      "Waste removal is optional when nutrient intake supplies plenty of energy.",
      "Waste removal matters only for multicellular organisms, not for single cells.",
      "Waste removal is unnecessary because accumulated waste is converted to energy."
     ],
     "why": "Living things must get rid of waste; if a waste transporter is blocked, accumulation can upset internal pH and enzyme function. The wrong options treat waste disposal as optional, limited to multicellular life, or as an energy source.",
     "n": 8,
     "options": [
      "Waste removal is required; buildup can disrupt the cell's internal environment.",
      "Waste removal is unnecessary because accumulated waste is converted to energy.",
      "Waste removal is optional when nutrient intake supplies plenty of energy.",
      "Waste removal matters only for multicellular organisms, not for single cells."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Domain conservation",
     "stem": "A researcher compares metabolic maps from a bacterium, an archaeon, and a yeast. All three run glycolysis followed by oxidative phosphorylation in the same order. Which conclusion is best supported?",
     "correct": "The shared pathway order suggests common ancestry.",
     "distractors": [
      "Each domain independently invented these two pathways.",
      "All three organisms are the same species.",
      "The shared order proves perfect pathway efficiency."
     ],
     "why": "Finding the same pathways in the same order across Archaea, Bacteria, and Eukarya points to inheritance from a common ancestor, not independent invention, identical species, or perfect efficiency.",
     "n": 9,
     "options": [
      "Each domain independently invented these two pathways.",
      "All three organisms are the same species.",
      "The shared pathway order suggests common ancestry.",
      "The shared order proves perfect pathway efficiency."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Sequential pathways",
     "stem": "A cell converts 100 kJ of nutrient X to product Z through three enzyme-catalyzed steps. Each step releases 10 kJ as heat, and the rest is captured in carrier molecules. How much energy is captured?",
     "correct": "70 kJ of energy",
     "distractors": [
      "30 kJ of energy",
      "10 kJ of energy",
      "100 kJ of energy"
     ],
     "why": "Three 10 kJ heat losses total 30 kJ, so 100 − 30 = 70 kJ is captured; sequencing reactions reduces heat release rather than destroying energy. The 30 kJ option counts only the heat lost.",
     "n": 10,
     "options": [
      "10 kJ of energy",
      "100 kJ of energy",
      "70 kJ of energy",
      "30 kJ of energy"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Borrowed energy",
     "stem": "A seedling grows in the dark using starch stored in its seed. A student says the seedling creates the energy for growth because it gets larger. Which correction is best?",
     "correct": "It transforms energy stored in starch that was borrowed from its parent.",
     "distractors": [
      "It creates new energy as it grows, so the first law fails.",
      "It obtains energy by releasing heat, then uses that heat for growth.",
      "It destroys starch energy and replaces it with energy newly created inside."
     ],
     "why": "The seedling cannot create energy; it transforms chemical energy stored in seed starch, which was originally borrowed from the parent plant's food supply. Growth adds mass but does not create energy, and heat release is a loss, not a source.",
     "n": 11,
     "options": [
      "It obtains energy by releasing heat, then uses that heat for growth.",
      "It creates new energy as it grows, so the first law fails.",
      "It destroys starch energy and replaces it with energy newly created inside.",
      "It transforms energy stored in starch that was borrowed from its parent."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "First law measurement",
     "stem": "A student wants to test whether a yeast culture obeys the first law of thermodynamics. She measures the chemical energy in the glucose before and after the experiment and the chemical energy stored in new yeast cells. Which additional measurement is essential?",
     "correct": "Heat exchanged with the surroundings",
     "distractors": [
      "The number of cells produced",
      "The concentration of each enzyme",
      "The pH of the culture medium"
     ],
     "why": "The first law requires all energy to be accounted for, not destroyed; energy not left in glucose or cells must appear as heat or another output. Counting only chemical energy treats heat as lost energy.",
     "n": 12,
     "options": [
      "Heat exchanged with the surroundings",
      "The concentration of each enzyme",
      "The pH of the culture medium",
      "The number of cells produced"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Efficiency comparison",
     "stem": "Two cell cultures receive nutrient energy for one hour. Culture X takes in 200 kJ and captures 140 kJ in ATP; culture Y takes in 300 kJ and captures 180 kJ in ATP. Which conclusion is best supported?",
     "correct": "X is more efficient, and both must release heat.",
     "distractors": [
      "Y is more efficient, and both must release heat.",
      "X is more efficient, and neither need release heat.",
      "Y is more efficient, and neither need release heat."
     ],
     "why": "Culture X captures 70% of its input while Y captures 60%, so X is more efficient; the second law still requires some energy to leave as heat. A larger absolute ATP capture does not mean higher efficiency.",
     "n": 13,
     "options": [
      "Y is more efficient, and both must release heat.",
      "Y is more efficient, and neither need release heat.",
      "X is more efficient, and both must release heat.",
      "X is more efficient, and neither need release heat."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Domain inference",
     "stem": "A microscope shows that a newly isolated single-celled organism has no nucleus. In the lab it runs glycolysis followed by oxidative phosphorylation in the usual order. Which conclusion about its domain is best supported?",
     "correct": "It could be either an archaeon or bacterium.",
     "distractors": [
      "It must be a eukaryote with a nucleus.",
      "It must be a bacterium, not an archaeon.",
      "It cannot belong to any of the domains."
     ],
     "why": "No nucleus makes it a prokaryote, and both Archaea and Bacteria are prokaryotes; the shared pathway does not separate those domains. Assuming no nucleus means bacterium ignores Archaea.",
     "n": 14,
     "options": [
      "It could be either an archaeon or bacterium.",
      "It cannot belong to any of the domains.",
      "It must be a eukaryote with a nucleus.",
      "It must be a bacterium, not an archaeon."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Convergent pathway",
     "stem": "A cell's metabolic map shows A → B, X → B, and B → C. The cell is given X but cannot take up A. If the enzymes for X → B and B → C work normally, which outcome is most likely?",
     "correct": "C is still made from X through B.",
     "distractors": [
      "C cannot be made because A is absent.",
      "B accumulates because the step to C stops.",
      "A accumulates inside because its uptake is blocked."
     ],
     "why": "X can be converted to B, and B is then the reactant for B → C, so C still forms without A. Treating A as the only required starting material misreads the converging map.",
     "n": 15,
     "options": [
      "C is still made from X through B.",
      "A accumulates inside because its uptake is blocked.",
      "C cannot be made because A is absent.",
      "B accumulates because the step to C stops."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Pathway order",
     "stem": "A cell is fed labeled X. After one minute, the label appears first in B and then in C. When the cell is instead fed labeled C directly, no label appears in X. Which pathway order is best supported?",
     "correct": "X → B → C",
     "distractors": [
      "C → B → X",
      "B → X → C",
      "X → C → B"
     ],
     "why": "Label moves from X to B to C in that order, and label on C does not move backward to X, so each product is the next reactant in a one-way sequence. Reversibility is not supported.",
     "n": 16,
     "options": [
      "B → X → C",
      "C → B → X",
      "X → B → C",
      "X → C → B"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Waste removal rate",
     "stem": "A cell produces waste at 3 units per hour and exports waste at 2 units per hour. If production and export stay constant, how much waste has accumulated inside the cell after 6 hours?",
     "correct": "6 units",
     "distractors": [
      "3 units",
      "12 units",
      "18 units"
     ],
     "why": "The cell retains 3 − 2 = 1 unit per hour, so 6 units accumulate in 6 hours; waste removal is a requirement of living things. Using total production (18) or export (12) ignores net accumulation.",
     "n": 17,
     "options": [
      "12 units",
      "3 units",
      "18 units",
      "6 units"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "In a cell, reaction P releases 30 kJ and reaction Q requires 25 kJ. When the two are coupled, Q proceeds and the cell warms slightly. Which explanation is best?",
     "correct": "Some of P's energy leaves as heat.",
     "distractors": [
      "Q releases the extra energy as heat.",
      "Coupling destroys energy, violating the first law.",
      "P and Q must share one enzyme."
     ],
     "why": "Coupling transfers energy from P to power Q, but the transfer is not perfectly efficient, so some energy leaves as heat. Coupling does not let Q release energy or require one shared enzyme.",
     "n": 18,
     "options": [
      "Q releases the extra energy as heat.",
      "P and Q must share one enzyme.",
      "Coupling destroys energy, violating the first law.",
      "Some of P's energy leaves as heat."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy accounting",
     "stem": "A cell pumps calcium ions into a small compartment, creating a steep gradient. The surrounding medium warms slightly. A student says the cell has locally decreased disorder, so the second law is violated. Which response is best?",
     "correct": "Total disorder still increases because heat is released.",
     "distractors": [
      "Total disorder decreases because ions become more ordered.",
      "Energy is destroyed when ions move against a gradient.",
      "The cell created energy to move the ions uphill."
     ],
     "why": "The second law applies to the cell plus surroundings; heat released during pumping raises total disorder even if ions are locally ordered. Local order does not mean energy was destroyed or created.",
     "n": 19,
     "options": [
      "The cell created energy to move the ions uphill.",
      "Total disorder still increases because heat is released.",
      "Total disorder decreases because ions become more ordered.",
      "Energy is destroyed when ions move against a gradient."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Energy requirement",
     "stem": "A microscopic organism takes in nutrients, releases waste, is made of cells, and keeps its internal pH near 7.2. In a sealed chamber with no new nutrients, its stored energy falls steadily and it eventually stops moving. Which requirement best explains the failure?",
     "correct": "Obtaining more energy than it uses",
     "distractors": [
      "Maintaining a stable internal chemical environment",
      "Being composed of many living cells",
      "Removing waste before it accumulates inside"
     ],
     "why": "With no new nutrient input, stored energy is consumed while the organism still uses energy, so it fails the requirement that energy input exceed output. Its pH, cell structure, and waste release are not the immediate problem.",
     "n": 20,
     "options": [
      "Being composed of many living cells",
      "Removing waste before it accumulates inside",
      "Obtaining more energy than it uses",
      "Maintaining a stable internal chemical environment"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Energy transformation",
     "stem": "A leaf is sealed in a transparent chamber with carbon dioxide and water and then illuminated. Starch increases in the leaf, and the chamber warms slightly. Which statement best accounts for these observations?",
     "correct": "Light energy becomes bond energy and heat.",
     "distractors": [
      "The leaf creates energy stored as starch.",
      "Light energy is destroyed as bonds form.",
      "Starch stores no energy because it is matter."
     ],
     "why": "The first law says light energy is transformed, not created; some becomes chemical bonds in starch and some dissipates as heat. Claiming light is destroyed or starch lacks energy misstates conservation.",
     "n": 21,
     "options": [
      "Light energy becomes bond energy and heat.",
      "Light energy is destroyed as bonds form.",
      "The leaf creates energy stored as starch.",
      "Starch stores no energy because it is matter."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Pathway energy conservation",
     "stem": "A cell can convert nutrient N to product P in one reaction that releases 80 kJ as heat, or through six enzyme-catalyzed steps that release 8 kJ as heat each and capture the rest in carrier molecules. Which statement best explains the six-step route's advantage?",
     "correct": "It captures more energy and releases less heat.",
     "distractors": [
      "It creates extra energy for the cell to store.",
      "It destroys energy so the cell will not overheat.",
      "It hides extra energy inside the enzymes themselves."
     ],
     "why": "Running reactions in sequence conserves energy and lowers the energy released to the environment as heat; one reaction wastes all 80 kJ as heat. The steps do not create or destroy energy, and enzymes do not hide it.",
     "n": 22,
     "options": [
      "It hides extra energy inside the enzymes themselves.",
      "It destroys energy so the cell will not overheat.",
      "It creates extra energy for the cell to store.",
      "It captures more energy and releases less heat."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Entropy and the second law",
     "stem": "For four isolated trials, a sensor reports the change in total disorder (entropy) of each cell plus its surroundings: -4, 0, +2, +7 units. Which reported change is impossible under the second law of thermodynamics?",
     "correct": "Total disorder falls by four units",
     "distractors": [
      "Total disorder stays at unchanged level",
      "Total disorder rises by two units",
      "Total disorder rises by seven units"
     ],
     "why": "The second law requires total disorder of a cell plus surroundings to increase when energy is used; a decrease would reverse entropy. The -4 reading mistakes local ordering for a violation.",
     "n": 23,
     "options": [
      "Total disorder stays at unchanged level",
      "Total disorder rises by seven units",
      "Total disorder rises by two units",
      "Total disorder falls by four units"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy coupling",
     "stem": "Four coupled pairs are tested: an exergonic reaction releases energy, an endergonic reaction requires energy, and each row gives released/required/heat (kJ) and whether product forms: Pair 1 50/40/10 yes; Pair 2 40/50/0 yes; Pair 3 60/20/40 yes; Pair 4 30/10/20 yes. Which pair's result is impossible?",
     "correct": "Pair 2",
     "distractors": [
      "Pair 1",
      "Pair 3",
      "Pair 4"
     ],
     "why": "In Pair 2 the released energy is less than the energy required, and no heat is lost, so the product cannot form. The other pairs have released energy at least equal to required energy plus heat.",
     "n": 24,
     "options": [
      "Pair 1",
      "Pair 2",
      "Pair 3",
      "Pair 4"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Internal pH homeostasis",
     "stem": "Four cells sit in baths at pH 7, 5, 3, and 9. Each keeps its internal pH near 7.2, and each uses ATP for proton transport at 2, 6, 10, and 5 units per minute, respectively. Which conclusion is best supported?",
     "correct": "Proton transport costs rise with the pH gap",
     "distractors": [
      "Proton transport costs fall with the pH gap",
      "Proton transport costs stay equal at every pH",
      "Proton transport stops whenever the pH gap widens"
     ],
     "why": "Cells farthest from pH 7.2 spend the most ATP on proton transport, showing that holding internal pH stable requires energy. The equal-cost option assumes stability is free.",
     "n": 25,
     "options": [
      "Proton transport stops whenever the pH gap widens",
      "Proton transport costs fall with the pH gap",
      "Proton transport costs stay equal at every pH",
      "Proton transport costs rise with the pH gap"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Energy input and output",
     "stem": "Four isolated cells produce and consume ATP over one hour: Cell 1 produces 90 and uses 85; Cell 2 produces 80 and uses 80; Cell 3 produces 70 and uses 75; Cell 4 produces 100 and uses 105. Which cell is the only one with a net positive ATP balance?",
     "correct": "Cell 1",
     "distractors": [
      "Cell 2",
      "Cell 3",
      "Cell 4"
     ],
     "why": "Only Cell 1 produces more ATP than it consumes; equal or negative balance cannot keep the cell running because energy input must exceed output. The exact-balance option reflects the misconception that perfect balance is healthy.",
     "n": 26,
     "options": [
      "Cell 2",
      "Cell 1",
      "Cell 3",
      "Cell 4"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane transport",
     "stem": "A pond cell's cytoplasm contains 120 units K+, 15 units glucose, and 4 units waste; pond water contains 5 units K+, 8 units glucose, and 20 units waste. After a drug blocks membrane transport proteins, all three internal values shift toward the pond values and the cell stops working. Which conclusion is best supported?",
     "correct": "Membrane proteins maintain internal concentrations different from pond",
     "distractors": [
      "Pond water keeps all cell contents equal to itself",
      "The drug supplies energy so transport proteins stop working",
      "Diffusion alone explains these contents without transport proteins"
     ],
     "why": "Before the drug, internal K+, glucose, and waste differ sharply from pond water because membrane proteins control entry and exit; blocking them collapses the gradients. The diffusion-only option ignores selective permeability.",
     "n": 27,
     "options": [
      "The drug supplies energy so transport proteins stop working",
      "Membrane proteins maintain internal concentrations different from pond",
      "Diffusion alone explains these contents without transport proteins",
      "Pond water keeps all cell contents equal to itself"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Waste removal",
     "stem": "A cell produces 8 units of waste per minute. Its membrane pumps export waste at 8 units per minute at first, but after a poison blocks ATP production, export falls to 2 units per minute while production stays at 8. After 10 minutes, what is the most direct conclusion?",
     "correct": "Waste accumulates because export now lags behind production",
     "distractors": [
      "Waste export is independent of the cell's energy supply",
      "Waste production will fall to match export rate",
      "The cell remains stable because waste is still leaving"
     ],
     "why": "Waste is produced faster than it is exported, so it builds up inside; the poison shows waste removal depends on energy and membrane pumps. The still-leaving option confuses any export with sufficient export.",
     "n": 28,
     "options": [
      "Waste production will fall to match export rate",
      "Waste export is independent of the cell's energy supply",
      "The cell remains stable because waste is still leaving",
      "Waste accumulates because export now lags behind production"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolic pathway order",
     "stem": "Three cell-free mixtures are tested. Mixture 1 has enzyme 1 only: S falls and M rises. Mixture 2 has enzyme 2 only: S is unchanged and no P forms. Mixture 3 has both enzymes: S falls, M stays low, and P rises. Which conclusion is best supported?",
     "correct": "Enzyme 1 makes the molecule enzyme 2 consumes",
     "distractors": [
      "Enzyme 2 makes the molecule enzyme 1 consumes",
      "Enzyme 1 and enzyme 2 act on unrelated molecules",
      "Enzyme 2 blocks enzyme 1 from making its molecule"
     ],
     "why": "M accumulates when only enzyme 1 is present, and P appears only when both enzymes are present, so M is the intermediate made by enzyme 1 and consumed by enzyme 2. The unrelated option treats intermediates as waste.",
     "n": 29,
     "options": [
      "Enzyme 1 makes the molecule enzyme 2 consumes",
      "Enzyme 1 and enzyme 2 act on unrelated molecules",
      "Enzyme 2 makes the molecule enzyme 1 consumes",
      "Enzyme 2 blocks enzyme 1 from making its molecule"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Metabolism",
     "stem": "In one hour, a cell carries out four measured reactions: glucose breakdown releases 120 kJ, protein assembly uses 50 kJ, lipid storage uses 30 kJ, and waste export uses 10 kJ. Which statement best describes the cell's metabolism?",
     "correct": "All four reactions together are the cell's metabolism",
     "distractors": [
      "Only glucose breakdown counts as the cell's metabolism",
      "Only the reactions that use energy count as metabolism",
      "Only reactions releasing heat count as the cell's metabolism"
     ],
     "why": "Metabolism is all the reactions in a living thing, including both energy-releasing breakdown and energy-requiring synthesis and transport. The only-breakdown option reflects the common misconception that metabolism means catabolism alone.",
     "n": 30,
     "options": [
      "Only the reactions that use energy count as metabolism",
      "All four reactions together are the cell's metabolism",
      "Only glucose breakdown counts as the cell's metabolism",
      "Only reactions releasing heat count as the cell's metabolism"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Conserved pathways",
     "stem": "A comparison table shows glycolysis followed by oxidative phosphorylation, in that same order, in representative Archaea, Bacteria, and Eukarya. Which conclusion about these pathways is best supported?",
     "correct": "They were inherited from a common ancestor",
     "distractors": [
      "They evolved independently in the three domains",
      "They are the most efficient pathways possible",
      "They occur only in cells with nuclei"
     ],
     "why": "Finding the same pathways in the same order across all three domains supports inheritance from a common ancestor rather than separate evolution or optimal efficiency. The nucleus option wrongly equates Eukarya-only traits with all life.",
     "n": 31,
     "options": [
      "They are the most efficient pathways possible",
      "They were inherited from a common ancestor",
      "They occur only in cells with nuclei",
      "They evolved independently in the three domains"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "First law of thermodynamics",
     "stem": "A sealed flask holds glucose, buffer, and yeast. Initially glucose holds 300 kJ. After one hour, glucose holds 180 kJ, heat in the flask is 70 kJ, and new yeast material holds 50 kJ. A second flask with boiled yeast shows no changes. Which conclusion is best supported?",
     "correct": "Live yeast transformed glucose energy into heat and stored material",
     "distractors": [
      "Live yeast created new energy while boiled yeast destroyed energy",
      "Boiled yeast changed glucose energy into heat and stored material",
      "Neither flask changed energy because sealed flasks conserve all matter"
     ],
     "why": "The 120 kJ lost from glucose equals 70 kJ heat plus 50 kJ stored in new material, so energy was transformed, not created; boiled yeast did nothing. The created-energy option mistakes growth for energy creation.",
     "n": 32,
     "options": [
      "Live yeast transformed glucose energy into heat and stored material",
      "Boiled yeast changed glucose energy into heat and stored material",
      "Live yeast created new energy while boiled yeast destroyed energy",
      "Neither flask changed energy because sealed flasks conserve all matter"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Made of cells",
     "stem": "Four samples are tested. Sample 1 is one intact bacterium. Sample 2 is a cell-free extract that releases heat while breaking down nutrients. Sample 3 is a tissue containing many cells. Sample 4 is a salt crystal that grows in solution. Which samples satisfy the requirement that living things are made of cells?",
     "correct": "Samples 1 and 3 only",
     "distractors": [
      "Samples 1, 2, and 3",
      "Samples 2 and 4 only",
      "Samples 1, 2, 3, and 4"
     ],
     "why": "Only the intact bacterium and the tissue are made of cells; a cell-free extract and a growing crystal do not meet that requirement even if they show activity. The all-samples option treats heat release or growth as proof of life.",
     "n": 33,
     "options": [
      "Samples 1, 2, 3, and 4",
      "Samples 1 and 3 only",
      "Samples 1, 2, and 3",
      "Samples 2 and 4 only"
     ],
     "answer": "B"
    }
   ]
  }
 ],
 "questions": [
  {
   "course": "AP Biology",
   "unit": "Energy budgets",
   "stem": "A cell performs 60 kJ of useful work and excretes 25 kJ of waste products. It also must release heat. Which nutrient energy input could keep it running indefinitely without using stored reserves?",
   "correct": "100 kJ of nutrient energy",
   "distractors": [
    "70 kJ of nutrient energy",
    "80 kJ of nutrient energy",
    "85 kJ of nutrient energy"
   ],
   "why": "Work plus waste is already 85 kJ, and heat loss is unavoidable, so input must exceed 85 kJ. The wrong options treat output as equal to or less than input, ignoring heat.",
   "n": 1,
   "options": [
    "85 kJ of nutrient energy",
    "70 kJ of nutrient energy",
    "100 kJ of nutrient energy",
    "80 kJ of nutrient energy"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Energy coupling",
   "stem": "A cell needs 40 kJ of energy to assemble a protein. A nearby exergonic reaction releases exactly 40 kJ. A student claims coupling these two reactions can power the assembly with no heat loss. Which correction is best?",
   "correct": "Coupling cannot be 100% efficient; some energy is lost as heat, so more than 40 kJ is needed.",
   "distractors": [
    "Coupling can be 100% efficient; all 40 kJ is stored in the protein with no heat ever lost.",
    "Coupling cannot be 100% efficient; the reaction releases no heat, so exactly 40 kJ is needed for assembly.",
    "Coupling can be 100% efficient; the missing energy is destroyed, so exactly 40 kJ alone powers the assembly."
   ],
   "why": "No transformation is 100% efficient; even a coupled exergonic reaction loses some energy as heat, so an exact 40 kJ release cannot supply a full 40 kJ task. The wrong options claim zero heat loss or destroyed energy.",
   "n": 2,
   "options": [
    "Coupling cannot be 100% efficient; some energy is lost as heat, so more than 40 kJ is needed.",
    "Coupling can be 100% efficient; the missing energy is destroyed, so exactly 40 kJ alone powers the assembly.",
    "Coupling can be 100% efficient; all 40 kJ is stored in the protein with no heat ever lost.",
    "Coupling cannot be 100% efficient; the reaction releases no heat, so exactly 40 kJ is needed for assembly."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Conservation of energy",
   "stem": "A cell uses 30 kJ released from ATP hydrolysis to build a protein. During the process, 10 kJ leaves the cell as heat. Assuming no other energy losses, how much energy is stored in the new protein's bonds?",
   "correct": "20 kJ",
   "distractors": [
    "10 kJ",
    "30 kJ",
    "40 kJ"
   ],
   "why": "By conservation, the 30 kJ input is split between 10 kJ heat and 20 kJ stored in the protein's new bonds. The 30 kJ option ignores heat loss, and 40 kJ wrongly adds heat to input.",
   "n": 3,
   "options": [
    "30 kJ",
    "40 kJ",
    "10 kJ",
    "20 kJ"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Metabolic pathways",
   "stem": "A cell's metabolic map shows A → B → C and B → D. A drug blocks only the enzyme that converts B to D. Which outcome best follows from this pathway organization?",
   "correct": "C is still made, but D is not formed.",
   "distractors": [
    "D is still made, but C is not formed.",
    "C and D stop because B is not made.",
    "A builds up because B cannot be converted onward."
   ],
   "why": "Blocking only the B → D branch leaves the main A → B → C route able to make C, while D cannot be produced. The wrong options assume B is not made or that both branches share the blocked step.",
   "n": 4,
   "options": [
    "C is still made, but D is not formed.",
    "C and D stop because B is not made.",
    "A builds up because B cannot be converted onward.",
    "D is still made, but C is not formed."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Pathway energy accounting",
   "stem": "On a cell's metabolic map, A → B releases 18 kJ, B → C requires 7 kJ, and C → D releases 12 kJ. Assuming no other losses, what is the net energy released by converting A to D?",
   "correct": "23 kJ",
   "distractors": [
    "37 kJ",
    "13 kJ",
    "7 kJ"
   ],
   "why": "The net is 18 − 7 + 12 = 23 kJ; energy-requiring steps are subtracted and energy-releasing steps are added. The 37 kJ option adds all three values, ignoring that B → C requires input.",
   "n": 5,
   "options": [
    "13 kJ",
    "37 kJ",
    "23 kJ",
    "7 kJ"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Requirements of life",
   "stem": "A crystal in a saturated solution grows by adding molecules and releases heat. It has no cells, no plasma membrane, and no enzymes. A student says it is alive because it grows and releases heat. Which requirement of living things is most clearly missing?",
   "correct": "It is not made of living cells.",
   "distractors": [
    "It cannot obtain more energy than used.",
    "It cannot release waste products to surroundings.",
    "It cannot keep its internal temperature stable."
   ],
   "why": "The object lacks cells, so it fails the requirement that living things be made of cells; growth by adding molecules and heat release alone do not make it alive. The other options describe requirements not directly ruled out by the observations.",
   "n": 6,
   "options": [
    "It cannot release waste products to surroundings.",
    "It is not made of living cells.",
    "It cannot obtain more energy than used.",
    "It cannot keep its internal temperature stable."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Internal environment",
   "stem": "A cell in a pond keeps internal pH near 7.2 and temperature near 37°C while the pond swings widely. A student says this stability shows the cell needs no energy. Which correction is best?",
   "correct": "Stability requires energy, so the cell must keep taking in nutrients.",
   "distractors": [
    "Stability is automatic once the membrane is intact, needing no energy.",
    "Stability means the cell has stopped metabolism and needs no nutrients.",
    "Stability proves the cell creates energy to maintain its internal conditions."
   ],
   "why": "Holding pH and temperature steady while the pond changes requires work by transport proteins and enzymes, so the cell must continually obtain energy from nutrients. The wrong options treat stability as automatic or as evidence that energy is created or metabolism stops.",
   "n": 7,
   "options": [
    "Stability proves the cell creates energy to maintain its internal conditions.",
    "Stability is automatic once the membrane is intact, needing no energy.",
    "Stability requires energy, so the cell must keep taking in nutrients.",
    "Stability means the cell has stopped metabolism and needs no nutrients."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Nutrients and waste",
   "stem": "A cell can take in nutrients and keep its pH stable, but a blocked transporter prevents a waste molecule from leaving. A student says waste removal is optional. Which correction best follows from the requirements of living things?",
   "correct": "Waste removal is required; buildup can disrupt the cell's internal environment.",
   "distractors": [
    "Waste removal is optional when nutrient intake supplies plenty of energy.",
    "Waste removal matters only for multicellular organisms, not for single cells.",
    "Waste removal is unnecessary because accumulated waste is converted to energy."
   ],
   "why": "Living things must get rid of waste; if a waste transporter is blocked, accumulation can upset internal pH and enzyme function. The wrong options treat waste disposal as optional, limited to multicellular life, or as an energy source.",
   "n": 8,
   "options": [
    "Waste removal is required; buildup can disrupt the cell's internal environment.",
    "Waste removal is unnecessary because accumulated waste is converted to energy.",
    "Waste removal is optional when nutrient intake supplies plenty of energy.",
    "Waste removal matters only for multicellular organisms, not for single cells."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Domain conservation",
   "stem": "A researcher compares metabolic maps from a bacterium, an archaeon, and a yeast. All three run glycolysis followed by oxidative phosphorylation in the same order. Which conclusion is best supported?",
   "correct": "The shared pathway order suggests common ancestry.",
   "distractors": [
    "Each domain independently invented these two pathways.",
    "All three organisms are the same species.",
    "The shared order proves perfect pathway efficiency."
   ],
   "why": "Finding the same pathways in the same order across Archaea, Bacteria, and Eukarya points to inheritance from a common ancestor, not independent invention, identical species, or perfect efficiency.",
   "n": 9,
   "options": [
    "Each domain independently invented these two pathways.",
    "All three organisms are the same species.",
    "The shared pathway order suggests common ancestry.",
    "The shared order proves perfect pathway efficiency."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Sequential pathways",
   "stem": "A cell converts 100 kJ of nutrient X to product Z through three enzyme-catalyzed steps. Each step releases 10 kJ as heat, and the rest is captured in carrier molecules. How much energy is captured?",
   "correct": "70 kJ of energy",
   "distractors": [
    "30 kJ of energy",
    "10 kJ of energy",
    "100 kJ of energy"
   ],
   "why": "Three 10 kJ heat losses total 30 kJ, so 100 − 30 = 70 kJ is captured; sequencing reactions reduces heat release rather than destroying energy. The 30 kJ option counts only the heat lost.",
   "n": 10,
   "options": [
    "10 kJ of energy",
    "100 kJ of energy",
    "70 kJ of energy",
    "30 kJ of energy"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Borrowed energy",
   "stem": "A seedling grows in the dark using starch stored in its seed. A student says the seedling creates the energy for growth because it gets larger. Which correction is best?",
   "correct": "It transforms energy stored in starch that was borrowed from its parent.",
   "distractors": [
    "It creates new energy as it grows, so the first law fails.",
    "It obtains energy by releasing heat, then uses that heat for growth.",
    "It destroys starch energy and replaces it with energy newly created inside."
   ],
   "why": "The seedling cannot create energy; it transforms chemical energy stored in seed starch, which was originally borrowed from the parent plant's food supply. Growth adds mass but does not create energy, and heat release is a loss, not a source.",
   "n": 11,
   "options": [
    "It obtains energy by releasing heat, then uses that heat for growth.",
    "It creates new energy as it grows, so the first law fails.",
    "It destroys starch energy and replaces it with energy newly created inside.",
    "It transforms energy stored in starch that was borrowed from its parent."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "First law measurement",
   "stem": "A student wants to test whether a yeast culture obeys the first law of thermodynamics. She measures the chemical energy in the glucose before and after the experiment and the chemical energy stored in new yeast cells. Which additional measurement is essential?",
   "correct": "Heat exchanged with the surroundings",
   "distractors": [
    "The number of cells produced",
    "The concentration of each enzyme",
    "The pH of the culture medium"
   ],
   "why": "The first law requires all energy to be accounted for, not destroyed; energy not left in glucose or cells must appear as heat or another output. Counting only chemical energy treats heat as lost energy.",
   "n": 12,
   "options": [
    "Heat exchanged with the surroundings",
    "The concentration of each enzyme",
    "The pH of the culture medium",
    "The number of cells produced"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Efficiency comparison",
   "stem": "Two cell cultures receive nutrient energy for one hour. Culture X takes in 200 kJ and captures 140 kJ in ATP; culture Y takes in 300 kJ and captures 180 kJ in ATP. Which conclusion is best supported?",
   "correct": "X is more efficient, and both must release heat.",
   "distractors": [
    "Y is more efficient, and both must release heat.",
    "X is more efficient, and neither need release heat.",
    "Y is more efficient, and neither need release heat."
   ],
   "why": "Culture X captures 70% of its input while Y captures 60%, so X is more efficient; the second law still requires some energy to leave as heat. A larger absolute ATP capture does not mean higher efficiency.",
   "n": 13,
   "options": [
    "Y is more efficient, and both must release heat.",
    "Y is more efficient, and neither need release heat.",
    "X is more efficient, and both must release heat.",
    "X is more efficient, and neither need release heat."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Domain inference",
   "stem": "A microscope shows that a newly isolated single-celled organism has no nucleus. In the lab it runs glycolysis followed by oxidative phosphorylation in the usual order. Which conclusion about its domain is best supported?",
   "correct": "It could be either an archaeon or bacterium.",
   "distractors": [
    "It must be a eukaryote with a nucleus.",
    "It must be a bacterium, not an archaeon.",
    "It cannot belong to any of the domains."
   ],
   "why": "No nucleus makes it a prokaryote, and both Archaea and Bacteria are prokaryotes; the shared pathway does not separate those domains. Assuming no nucleus means bacterium ignores Archaea.",
   "n": 14,
   "options": [
    "It could be either an archaeon or bacterium.",
    "It cannot belong to any of the domains.",
    "It must be a eukaryote with a nucleus.",
    "It must be a bacterium, not an archaeon."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Convergent pathway",
   "stem": "A cell's metabolic map shows A → B, X → B, and B → C. The cell is given X but cannot take up A. If the enzymes for X → B and B → C work normally, which outcome is most likely?",
   "correct": "C is still made from X through B.",
   "distractors": [
    "C cannot be made because A is absent.",
    "B accumulates because the step to C stops.",
    "A accumulates inside because its uptake is blocked."
   ],
   "why": "X can be converted to B, and B is then the reactant for B → C, so C still forms without A. Treating A as the only required starting material misreads the converging map.",
   "n": 15,
   "options": [
    "C is still made from X through B.",
    "A accumulates inside because its uptake is blocked.",
    "C cannot be made because A is absent.",
    "B accumulates because the step to C stops."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Pathway order",
   "stem": "A cell is fed labeled X. After one minute, the label appears first in B and then in C. When the cell is instead fed labeled C directly, no label appears in X. Which pathway order is best supported?",
   "correct": "X → B → C",
   "distractors": [
    "C → B → X",
    "B → X → C",
    "X → C → B"
   ],
   "why": "Label moves from X to B to C in that order, and label on C does not move backward to X, so each product is the next reactant in a one-way sequence. Reversibility is not supported.",
   "n": 16,
   "options": [
    "B → X → C",
    "C → B → X",
    "X → B → C",
    "X → C → B"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Waste removal rate",
   "stem": "A cell produces waste at 3 units per hour and exports waste at 2 units per hour. If production and export stay constant, how much waste has accumulated inside the cell after 6 hours?",
   "correct": "6 units",
   "distractors": [
    "3 units",
    "12 units",
    "18 units"
   ],
   "why": "The cell retains 3 − 2 = 1 unit per hour, so 6 units accumulate in 6 hours; waste removal is a requirement of living things. Using total production (18) or export (12) ignores net accumulation.",
   "n": 17,
   "options": [
    "12 units",
    "3 units",
    "18 units",
    "6 units"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Energy coupling",
   "stem": "In a cell, reaction P releases 30 kJ and reaction Q requires 25 kJ. When the two are coupled, Q proceeds and the cell warms slightly. Which explanation is best?",
   "correct": "Some of P's energy leaves as heat.",
   "distractors": [
    "Q releases the extra energy as heat.",
    "Coupling destroys energy, violating the first law.",
    "P and Q must share one enzyme."
   ],
   "why": "Coupling transfers energy from P to power Q, but the transfer is not perfectly efficient, so some energy leaves as heat. Coupling does not let Q release energy or require one shared enzyme.",
   "n": 18,
   "options": [
    "Q releases the extra energy as heat.",
    "P and Q must share one enzyme.",
    "Coupling destroys energy, violating the first law.",
    "Some of P's energy leaves as heat."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Entropy accounting",
   "stem": "A cell pumps calcium ions into a small compartment, creating a steep gradient. The surrounding medium warms slightly. A student says the cell has locally decreased disorder, so the second law is violated. Which response is best?",
   "correct": "Total disorder still increases because heat is released.",
   "distractors": [
    "Total disorder decreases because ions become more ordered.",
    "Energy is destroyed when ions move against a gradient.",
    "The cell created energy to move the ions uphill."
   ],
   "why": "The second law applies to the cell plus surroundings; heat released during pumping raises total disorder even if ions are locally ordered. Local order does not mean energy was destroyed or created.",
   "n": 19,
   "options": [
    "The cell created energy to move the ions uphill.",
    "Total disorder still increases because heat is released.",
    "Total disorder decreases because ions become more ordered.",
    "Energy is destroyed when ions move against a gradient."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Energy requirement",
   "stem": "A microscopic organism takes in nutrients, releases waste, is made of cells, and keeps its internal pH near 7.2. In a sealed chamber with no new nutrients, its stored energy falls steadily and it eventually stops moving. Which requirement best explains the failure?",
   "correct": "Obtaining more energy than it uses",
   "distractors": [
    "Maintaining a stable internal chemical environment",
    "Being composed of many living cells",
    "Removing waste before it accumulates inside"
   ],
   "why": "With no new nutrient input, stored energy is consumed while the organism still uses energy, so it fails the requirement that energy input exceed output. Its pH, cell structure, and waste release are not the immediate problem.",
   "n": 20,
   "options": [
    "Being composed of many living cells",
    "Removing waste before it accumulates inside",
    "Obtaining more energy than it uses",
    "Maintaining a stable internal chemical environment"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Energy transformation",
   "stem": "A leaf is sealed in a transparent chamber with carbon dioxide and water and then illuminated. Starch increases in the leaf, and the chamber warms slightly. Which statement best accounts for these observations?",
   "correct": "Light energy becomes bond energy and heat.",
   "distractors": [
    "The leaf creates energy stored as starch.",
    "Light energy is destroyed as bonds form.",
    "Starch stores no energy because it is matter."
   ],
   "why": "The first law says light energy is transformed, not created; some becomes chemical bonds in starch and some dissipates as heat. Claiming light is destroyed or starch lacks energy misstates conservation.",
   "n": 21,
   "options": [
    "Light energy becomes bond energy and heat.",
    "Light energy is destroyed as bonds form.",
    "The leaf creates energy stored as starch.",
    "Starch stores no energy because it is matter."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Pathway energy conservation",
   "stem": "A cell can convert nutrient N to product P in one reaction that releases 80 kJ as heat, or through six enzyme-catalyzed steps that release 8 kJ as heat each and capture the rest in carrier molecules. Which statement best explains the six-step route's advantage?",
   "correct": "It captures more energy and releases less heat.",
   "distractors": [
    "It creates extra energy for the cell to store.",
    "It destroys energy so the cell will not overheat.",
    "It hides extra energy inside the enzymes themselves."
   ],
   "why": "Running reactions in sequence conserves energy and lowers the energy released to the environment as heat; one reaction wastes all 80 kJ as heat. The steps do not create or destroy energy, and enzymes do not hide it.",
   "n": 22,
   "options": [
    "It hides extra energy inside the enzymes themselves.",
    "It destroys energy so the cell will not overheat.",
    "It creates extra energy for the cell to store.",
    "It captures more energy and releases less heat."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Entropy and the second law",
   "stem": "For four isolated trials, a sensor reports the change in total disorder (entropy) of each cell plus its surroundings: -4, 0, +2, +7 units. Which reported change is impossible under the second law of thermodynamics?",
   "correct": "Total disorder falls by four units",
   "distractors": [
    "Total disorder stays at unchanged level",
    "Total disorder rises by two units",
    "Total disorder rises by seven units"
   ],
   "why": "The second law requires total disorder of a cell plus surroundings to increase when energy is used; a decrease would reverse entropy. The -4 reading mistakes local ordering for a violation.",
   "n": 23,
   "options": [
    "Total disorder stays at unchanged level",
    "Total disorder rises by seven units",
    "Total disorder rises by two units",
    "Total disorder falls by four units"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Energy coupling",
   "stem": "Four coupled pairs are tested: an exergonic reaction releases energy, an endergonic reaction requires energy, and each row gives released/required/heat (kJ) and whether product forms: Pair 1 50/40/10 yes; Pair 2 40/50/0 yes; Pair 3 60/20/40 yes; Pair 4 30/10/20 yes. Which pair's result is impossible?",
   "correct": "Pair 2",
   "distractors": [
    "Pair 1",
    "Pair 3",
    "Pair 4"
   ],
   "why": "In Pair 2 the released energy is less than the energy required, and no heat is lost, so the product cannot form. The other pairs have released energy at least equal to required energy plus heat.",
   "n": 24,
   "options": [
    "Pair 1",
    "Pair 2",
    "Pair 3",
    "Pair 4"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Internal pH homeostasis",
   "stem": "Four cells sit in baths at pH 7, 5, 3, and 9. Each keeps its internal pH near 7.2, and each uses ATP for proton transport at 2, 6, 10, and 5 units per minute, respectively. Which conclusion is best supported?",
   "correct": "Proton transport costs rise with the pH gap",
   "distractors": [
    "Proton transport costs fall with the pH gap",
    "Proton transport costs stay equal at every pH",
    "Proton transport stops whenever the pH gap widens"
   ],
   "why": "Cells farthest from pH 7.2 spend the most ATP on proton transport, showing that holding internal pH stable requires energy. The equal-cost option assumes stability is free.",
   "n": 25,
   "options": [
    "Proton transport stops whenever the pH gap widens",
    "Proton transport costs fall with the pH gap",
    "Proton transport costs stay equal at every pH",
    "Proton transport costs rise with the pH gap"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Energy input and output",
   "stem": "Four isolated cells produce and consume ATP over one hour: Cell 1 produces 90 and uses 85; Cell 2 produces 80 and uses 80; Cell 3 produces 70 and uses 75; Cell 4 produces 100 and uses 105. Which cell is the only one with a net positive ATP balance?",
   "correct": "Cell 1",
   "distractors": [
    "Cell 2",
    "Cell 3",
    "Cell 4"
   ],
   "why": "Only Cell 1 produces more ATP than it consumes; equal or negative balance cannot keep the cell running because energy input must exceed output. The exact-balance option reflects the misconception that perfect balance is healthy.",
   "n": 26,
   "options": [
    "Cell 2",
    "Cell 1",
    "Cell 3",
    "Cell 4"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Membrane transport",
   "stem": "A pond cell's cytoplasm contains 120 units K+, 15 units glucose, and 4 units waste; pond water contains 5 units K+, 8 units glucose, and 20 units waste. After a drug blocks membrane transport proteins, all three internal values shift toward the pond values and the cell stops working. Which conclusion is best supported?",
   "correct": "Membrane proteins maintain internal concentrations different from pond",
   "distractors": [
    "Pond water keeps all cell contents equal to itself",
    "The drug supplies energy so transport proteins stop working",
    "Diffusion alone explains these contents without transport proteins"
   ],
   "why": "Before the drug, internal K+, glucose, and waste differ sharply from pond water because membrane proteins control entry and exit; blocking them collapses the gradients. The diffusion-only option ignores selective permeability.",
   "n": 27,
   "options": [
    "The drug supplies energy so transport proteins stop working",
    "Membrane proteins maintain internal concentrations different from pond",
    "Diffusion alone explains these contents without transport proteins",
    "Pond water keeps all cell contents equal to itself"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Waste removal",
   "stem": "A cell produces 8 units of waste per minute. Its membrane pumps export waste at 8 units per minute at first, but after a poison blocks ATP production, export falls to 2 units per minute while production stays at 8. After 10 minutes, what is the most direct conclusion?",
   "correct": "Waste accumulates because export now lags behind production",
   "distractors": [
    "Waste export is independent of the cell's energy supply",
    "Waste production will fall to match export rate",
    "The cell remains stable because waste is still leaving"
   ],
   "why": "Waste is produced faster than it is exported, so it builds up inside; the poison shows waste removal depends on energy and membrane pumps. The still-leaving option confuses any export with sufficient export.",
   "n": 28,
   "options": [
    "Waste production will fall to match export rate",
    "Waste export is independent of the cell's energy supply",
    "The cell remains stable because waste is still leaving",
    "Waste accumulates because export now lags behind production"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Metabolic pathway order",
   "stem": "Three cell-free mixtures are tested. Mixture 1 has enzyme 1 only: S falls and M rises. Mixture 2 has enzyme 2 only: S is unchanged and no P forms. Mixture 3 has both enzymes: S falls, M stays low, and P rises. Which conclusion is best supported?",
   "correct": "Enzyme 1 makes the molecule enzyme 2 consumes",
   "distractors": [
    "Enzyme 2 makes the molecule enzyme 1 consumes",
    "Enzyme 1 and enzyme 2 act on unrelated molecules",
    "Enzyme 2 blocks enzyme 1 from making its molecule"
   ],
   "why": "M accumulates when only enzyme 1 is present, and P appears only when both enzymes are present, so M is the intermediate made by enzyme 1 and consumed by enzyme 2. The unrelated option treats intermediates as waste.",
   "n": 29,
   "options": [
    "Enzyme 1 makes the molecule enzyme 2 consumes",
    "Enzyme 1 and enzyme 2 act on unrelated molecules",
    "Enzyme 2 makes the molecule enzyme 1 consumes",
    "Enzyme 2 blocks enzyme 1 from making its molecule"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Metabolism",
   "stem": "In one hour, a cell carries out four measured reactions: glucose breakdown releases 120 kJ, protein assembly uses 50 kJ, lipid storage uses 30 kJ, and waste export uses 10 kJ. Which statement best describes the cell's metabolism?",
   "correct": "All four reactions together are the cell's metabolism",
   "distractors": [
    "Only glucose breakdown counts as the cell's metabolism",
    "Only the reactions that use energy count as metabolism",
    "Only reactions releasing heat count as the cell's metabolism"
   ],
   "why": "Metabolism is all the reactions in a living thing, including both energy-releasing breakdown and energy-requiring synthesis and transport. The only-breakdown option reflects the common misconception that metabolism means catabolism alone.",
   "n": 30,
   "options": [
    "Only the reactions that use energy count as metabolism",
    "All four reactions together are the cell's metabolism",
    "Only glucose breakdown counts as the cell's metabolism",
    "Only reactions releasing heat count as the cell's metabolism"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Conserved pathways",
   "stem": "A comparison table shows glycolysis followed by oxidative phosphorylation, in that same order, in representative Archaea, Bacteria, and Eukarya. Which conclusion about these pathways is best supported?",
   "correct": "They were inherited from a common ancestor",
   "distractors": [
    "They evolved independently in the three domains",
    "They are the most efficient pathways possible",
    "They occur only in cells with nuclei"
   ],
   "why": "Finding the same pathways in the same order across all three domains supports inheritance from a common ancestor rather than separate evolution or optimal efficiency. The nucleus option wrongly equates Eukarya-only traits with all life.",
   "n": 31,
   "options": [
    "They are the most efficient pathways possible",
    "They were inherited from a common ancestor",
    "They occur only in cells with nuclei",
    "They evolved independently in the three domains"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "First law of thermodynamics",
   "stem": "A sealed flask holds glucose, buffer, and yeast. Initially glucose holds 300 kJ. After one hour, glucose holds 180 kJ, heat in the flask is 70 kJ, and new yeast material holds 50 kJ. A second flask with boiled yeast shows no changes. Which conclusion is best supported?",
   "correct": "Live yeast transformed glucose energy into heat and stored material",
   "distractors": [
    "Live yeast created new energy while boiled yeast destroyed energy",
    "Boiled yeast changed glucose energy into heat and stored material",
    "Neither flask changed energy because sealed flasks conserve all matter"
   ],
   "why": "The 120 kJ lost from glucose equals 70 kJ heat plus 50 kJ stored in new material, so energy was transformed, not created; boiled yeast did nothing. The created-energy option mistakes growth for energy creation.",
   "n": 32,
   "options": [
    "Live yeast transformed glucose energy into heat and stored material",
    "Boiled yeast changed glucose energy into heat and stored material",
    "Live yeast created new energy while boiled yeast destroyed energy",
    "Neither flask changed energy because sealed flasks conserve all matter"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Made of cells",
   "stem": "Four samples are tested. Sample 1 is one intact bacterium. Sample 2 is a cell-free extract that releases heat while breaking down nutrients. Sample 3 is a tissue containing many cells. Sample 4 is a salt crystal that grows in solution. Which samples satisfy the requirement that living things are made of cells?",
   "correct": "Samples 1 and 3 only",
   "distractors": [
    "Samples 1, 2, and 3",
    "Samples 2 and 4 only",
    "Samples 1, 2, 3, and 4"
   ],
   "why": "Only the intact bacterium and the tissue are made of cells; a cell-free extract and a growing crystal do not meet that requirement even if they show activity. The all-samples option treats heat release or growth as proof of life.",
   "n": 33,
   "options": [
    "Samples 1, 2, 3, and 4",
    "Samples 1 and 3 only",
    "Samples 1, 2, and 3",
    "Samples 2 and 4 only"
   ],
   "answer": "B"
  }
 ],
 "n_sets": 1
};
