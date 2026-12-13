// Offline fallback for the Physics deck (Unit 3 momentum and impulse). The live set is
// fetched from https://royceai.com/tutor/drill/physics.json; this copy only serves if that fails.
module.exports = {
 "id": "physics",
 "title": "Physics — Unit 3 Momentum and Impulse",
 "generated": "2026-12-12",
 "source": "Teacher's Unit 3 learning targets 3.1-3.3 (momentum, impulse, collision mitigation), CA NGSS HS-PS2-1/2-2/2-3. Test Wednesday 2026-12-16.",
 "courses": [
  "Physics"
 ],
 "sets": [
  {
   "set": 1,
   "generated": "2026-12-12",
   "questions": [
    {
     "n": 1,
     "course": "Physics",
     "unit": "Distance vs displacement",
     "stem": "A runner completes three laps of a 100 m track. Distance and displacement?",
     "options": [
      "300 m of distance and 0 m of displacement",
      "300 m of distance and 300 m of displacement",
      "100 m of distance and 0 m of displacement",
      "0 m of distance and 300 m of displacement"
     ],
     "answer": "A",
     "why": "Distance counts the whole path, 3 × 100 = 300 m, while displacement is start to finish, which is zero.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Scalar vs vector",
     "stem": "Which pair are both vector quantities?",
     "options": [
      "Distance and speed",
      "Velocity and displacement",
      "Speed and time",
      "Mass and momentum"
     ],
     "answer": "B",
     "why": "Distance and speed have magnitude only; velocity and displacement carry direction.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Vector list",
     "stem": "Which quantity is a scalar?",
     "options": [
      "Velocity",
      "Acceleration",
      "Speed",
      "Momentum"
     ],
     "answer": "C",
     "why": "Speed reports magnitude only, while velocity, acceleration and momentum each carry a direction.",
     "option_words": [
      1,
      1,
      1,
      1
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Average speed",
     "stem": "A cyclist covers 1,200 m of path in 100 s. What is average speed?",
     "options": [
      "4 m/s",
      "120 m/s",
      "1.2 m/s",
      "12 m/s"
     ],
     "answer": "D",
     "why": "Average speed uses total path length over time, so 1,200 ÷ 100 = 12 m/s.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Average velocity",
     "stem": "The same cyclist finishes 400 m north of the start in 100 s. Average velocity?",
     "options": [
      "4 m/s north",
      "12 m/s north",
      "4 m/s east",
      "40 m/s north"
     ],
     "answer": "A",
     "why": "Average velocity uses displacement over time, 400 ÷ 100 = 4 m/s toward the north.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Position graph",
     "stem": "On a position against time graph, what does the slope represent?",
     "options": [
      "Acceleration",
      "Velocity",
      "Displacement",
      "Distance"
     ],
     "answer": "B",
     "why": "Slope is change in position over change in time, which is velocity; a flat line means at rest.",
     "option_words": [
      1,
      1,
      1,
      1
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Velocity graph",
     "stem": "What does the slope of a velocity-time graph mean?",
     "options": [
      "Velocity",
      "Displacement",
      "Acceleration",
      "Momentum"
     ],
     "answer": "C",
     "why": "Slope is change in velocity over time, which is acceleration; the area underneath is displacement.",
     "option_words": [
      1,
      1,
      1,
      1
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Graph area",
     "stem": "What does the area under a velocity against time graph give?",
     "options": [
      "Acceleration",
      "Speed",
      "Force",
      "Displacement"
     ],
     "answer": "D",
     "why": "Multiplying velocity by time gives a distance, so the area under the curve is the displacement.",
     "option_words": [
      1,
      1,
      1,
      1
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Dot diagram",
     "stem": "A dot diagram shows dots getting farther apart at equal time intervals. What is happening?",
     "options": [
      "The object is speeding up",
      "The object is slowing down",
      "The object is at rest",
      "The object is moving backward"
     ],
     "answer": "A",
     "why": "More distance in the same time means a bigger velocity, so the spacing growing means speeding up.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Acceleration equation",
     "stem": "Which equation gives acceleration?",
     "options": [
      "Change in time divided by the change in velocity",
      "Change in velocity divided by the change in time",
      "Change in velocity multiplied by the change in time",
      "Change in position divided by the change in time"
     ],
     "answer": "B",
     "why": "a = Δv/Δt, so the unit is metres per second squared.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Fred problem",
     "stem": "Fred goes from 20 mph to 60 mph in 8 s. What is his acceleration?",
     "options": [
      "8 mph per second forward",
      "40 mph per second forward",
      "5 mph per second forward",
      "2.5 mph per second forward"
     ],
     "answer": "C",
     "why": "Δv = 60 − 20 = 40 mph forward, and 40 ÷ 8 = 5 mph/s forward, keeping her units.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Acceleration standard",
     "stem": "A car goes from 0 to 30 m/s in 5 s. What is its acceleration?",
     "options": [
      "150 m/s²",
      "0.17 m/s²",
      "30 m/s²",
      "6 m/s²"
     ],
     "answer": "D",
     "why": "a = 30 ÷ 5 = 6 m/s², in the direction of the motion.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Negative acceleration",
     "stem": "An object accelerates in the direction opposite its motion. What is happening?",
     "options": [
      "It is slowing down",
      "It is speeding up",
      "It is moving backward",
      "It has no acceleration"
     ],
     "answer": "A",
     "why": "Acceleration opposite the velocity reduces speed; negative acceleration alone does not mean moving backward.",
     "option_words": [
      4,
      4,
      4,
      4
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Newton's first law",
     "stem": "Which statement is Newton's first law?",
     "options": [
      "An object keeps its motion even if a net force acts",
      "An object keeps its motion unless a net force acts",
      "An object keeps its motion while a mild net force acts",
      "An object keeps its motion whenever a net force acts"
     ],
     "answer": "B",
     "why": "Inertia means no change of motion without a net external force acting on that object.",
     "option_words": [
      11,
      10,
      11,
      10
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Inertia measure",
     "stem": "What measures how much inertia an object has?",
     "options": [
      "Its weight",
      "Its speed",
      "Its mass",
      "Its volume"
     ],
     "answer": "C",
     "why": "Mass is the measure of inertia; weight is a force and changes with gravity.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Newton's second law",
     "stem": "Which statement describes Newton's second law?",
     "options": [
      "Acceleration is proportional to mass and inversely to net force",
      "Acceleration is independent of net force when mass is constant",
      "Acceleration equals the product of net force and mass",
      "Acceleration is proportional to net force and inversely to mass"
     ],
     "answer": "D",
     "why": "F = ma: more net force means more acceleration, and more mass means less for the same force.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Newton equation",
     "stem": "A 4 kg object feels a net force of 12 N. What is its acceleration?",
     "options": [
      "3 m/s²",
      "48 m/s²",
      "0.33 m/s²",
      "8 m/s²"
     ],
     "answer": "A",
     "why": "a = F/m = 12/4 = 3 m/s², pointing in the same direction as the net force.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Newton unit",
     "stem": "One newton is equivalent to which base-unit combination?",
     "options": [
      "1 kg·m/s",
      "1 kg·m/s²",
      "1 kg·m²/s²",
      "1 kg/m/s²"
     ],
     "answer": "B",
     "why": "A newton is one kilogram accelerated at one metre per second squared, so 1 N = 1 kg·m/s².",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Newton's third law",
     "stem": "Which sentence states Newton's third law of motion?",
     "options": [
      "Every action force produces half an opposite reaction force",
      "Action and reaction forces cancel because they act on one object",
      "Every action force has an equal and opposite reaction force",
      "Reaction forces appear only after the action force has ended"
     ],
     "answer": "C",
     "why": "The pair is equal and opposite but acts on two different objects, which is why they cannot cancel.",
     "option_words": [
      9,
      11,
      10,
      10
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Third law objects",
     "stem": "Why don't action and reaction forces cancel each other?",
     "options": [
      "They act on one object at two different times",
      "They are unequal in size, by definition of force",
      "They both point in the same direction always",
      "They act on two different objects in the pair"
     ],
     "answer": "D",
     "why": "Cancelling requires both forces on one object; a third-law pair is split across two bodies.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Mass vs weight",
     "stem": "A 25 kg crate sits on Earth. What is its weight, and which way does the vector point?",
     "options": [
      "245 N, pushed down",
      "245 N, pushed east",
      "245 N, pushed west",
      "245 N, pushed away"
     ],
     "answer": "A",
     "why": "Weight = mg, so 25 × 9.8 ≈ 245 N directed downward toward Earth's centre.",
     "option_words": [
      4,
      4,
      4,
      4
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Mass vs weight",
     "stem": "Compare mass and weight for the crate that is sitting on Earth.",
     "options": [
      "Mass varies, weight is fixed",
      "Mass is fixed, weight varies",
      "Both fixed, and never change",
      "Both vary with local gravity"
     ],
     "answer": "B",
     "why": "Mass is the amount of matter and does not change; weight is mg, so it changes with local gravity.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Mechanical equilibrium",
     "stem": "What is dynamic equilibrium?",
     "options": [
      "At rest with a large net force acting",
      "Moving with constant acceleration and zero mass",
      "Moving at constant velocity with zero net force",
      "Accelerating while the net force stays zero"
     ],
     "answer": "C",
     "why": "Dynamic equilibrium means motion without acceleration, so the forces balance exactly as they do at rest.",
     "option_words": [
      8,
      7,
      8,
      7
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Mechanical equilibrium",
     "stem": "What is static equilibrium?",
     "options": [
      "Moving at constant velocity with zero net force",
      "At rest with a nonzero net force acting",
      "Moving with a constant acceleration and zero mass",
      "At rest with zero net force"
     ],
     "answer": "D",
     "why": "Static equilibrium is the at-rest case; dynamic equilibrium is the same balance while moving steadily.",
     "option_words": [
      8,
      8,
      8,
      6
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Free body check",
     "stem": "Which force must appear on the free-body diagram of any object near Earth?",
     "options": [
      "Its weight, drawn downward",
      "Its weight, drawn along the motion",
      "Its momentum, drawn downward",
      "Its inertia, drawn opposite the motion"
     ],
     "answer": "A",
     "why": "Weight always acts downward toward Earth's centre, regardless of which way the object moves.",
     "option_words": [
      4,
      6,
      4,
      6
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Vector arrows",
     "stem": "A longer force arrow on a diagram indicates what?",
     "options": [
      "A longer time for that force",
      "A larger magnitude of that force",
      "A smaller magnitude of that force",
      "A force acting in the opposite direction"
     ],
     "answer": "B",
     "why": "Arrow length encodes magnitude and the arrowhead encodes direction, so longer always means bigger.",
     "option_words": [
      6,
      6,
      6,
      7
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Net force",
     "stem": "Forces of 8 N east and 3 N west act on one box. What is the net force?",
     "options": [
      "5 N, directed toward the west",
      "11 N, directed toward the east",
      "5 N, directed toward the east",
      "24 N, directed toward the east"
     ],
     "answer": "C",
     "why": "The forces oppose, so subtract: 8 − 3 = 5 N toward the east.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Balanced forces",
     "stem": "An object has balanced forces acting on it. What follows?",
     "options": [
      "Its velocity is zero",
      "Its speed must be zero",
      "Its mass is zero",
      "Its acceleration is zero"
     ],
     "answer": "D",
     "why": "Balanced forces mean no acceleration, but the object may be moving steadily at constant velocity.",
     "option_words": [
      4,
      5,
      4,
      4
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Momentum rearrangement",
     "stem": "An object has momentum 24 kg·m/s and mass 6 kg. What is its velocity?",
     "options": [
      "4 m/s",
      "144 m/s",
      "0.25 m/s",
      "18 m/s"
     ],
     "answer": "A",
     "why": "v = p/m from p = mv, so 24 ÷ 6 = 4 m/s in the direction of the momentum.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Momentum rearrangement",
     "stem": "Find the mass of an object with 30 kg·m/s at 5 m/s.",
     "options": [
      "150 kg",
      "6 kg",
      "25 kg",
      "0.17 kg"
     ],
     "answer": "B",
     "why": "m = p/v from p = mv, so 30 ÷ 5 = 6 kg.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Momentum units",
     "stem": "What unit is used for momentum?",
     "options": [
      "kg·m/s²",
      "N",
      "kg·m/s",
      "J"
     ],
     "answer": "C",
     "why": "Momentum is mass times velocity, so the unit is kilogram metre per second.",
     "option_words": [
      1,
      1,
      1,
      1
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Acceleration units",
     "stem": "What is the correct unit for acceleration?",
     "options": [
      "metres per second",
      "metre seconds",
      "newtons per metre",
      "metres per second squared"
     ],
     "answer": "D",
     "why": "Acceleration is velocity change per second, so the unit is metres per second per second, written m/s².",
     "option_words": [
      3,
      2,
      3,
      4
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Slope meaning",
     "stem": "A position against time graph is a flat horizontal line. What does it show?",
     "options": [
      "The object is at rest",
      "The object is speeding up",
      "The object is accelerating steadily",
      "The object is moving backward"
     ],
     "answer": "A",
     "why": "Zero slope means zero velocity, so a flat line on a distance-time graph is a stationary object.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  },
  {
   "set": 2,
   "generated": "2026-12-12",
   "questions": [
    {
     "n": 1,
     "course": "Physics",
     "unit": "Shuttle problem",
     "stem": "The shuttle gains 325,000 kg·m/s in 2 s. What force does the fuel exert?",
     "options": [
      "162,500 N",
      "650,000 N",
      "325,000 N",
      "81,250 N"
     ],
     "answer": "A",
     "why": "F = Δp/Δt = 325,000 ÷ 2 = 162,500 N, in the direction the shuttle moves.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Shuttle acceleration",
     "stem": "The same example: 162,500 N on 13,000 kg/s of fuel. What acceleration?",
     "options": [
      "1.25 m/s²",
      "12.5 m/s²",
      "162,500 m/s²",
      "0.08 m/s²"
     ],
     "answer": "B",
     "why": "a = F/m = 162,500 ÷ 13,000 = 12.5 m/s², which is the extra information the rate allows.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Fuel rate form",
     "stem": "Fuel leaves a rocket at 2,000 kg/s with an exhaust speed of 1,500 m/s. What force?",
     "options": [
      "1,333 N",
      "4,500 N",
      "3,000,000 N",
      "750,000 N"
     ],
     "answer": "C",
     "why": "Momentum per second is 2,000 × 1,500 = 3,000,000 kg·m/s each second, which is the same as 3,000,000 N.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Elastic equation",
     "stem": "Two objects bounce apart and each keeps its own final velocity. Which equation?",
     "options": [
      "both initial momenta sum to total mass times time",
      "the first initial momentum equals the second final one",
      "both momenta stay unchanged after the impact occurs",
      "both initial momenta sum to both final momenta"
     ],
     "answer": "D",
     "why": "Elastic keeps separate final velocities, so the momentum sum is written twice with i and f labels.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Inelastic equation",
     "stem": "Which equation describes a collision where the objects stick together?",
     "options": [
      "the initial momenta equal mass times final velocity",
      "the initial momenta equal both final momenta separately",
      "the initial momenta equal a mass difference times v",
      "the initial momenta equal the final velocity alone"
     ],
     "answer": "A",
     "why": "Sticking means one combined mass, so the right side is (m₁ + m₂) times the single final velocity.",
     "option_words": [
      8,
      8,
      9,
      8
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Which collision",
     "stem": "Two carts lock together after impact. Which type is this?",
     "options": [
      "Elastic, because the objects move off as one body",
      "Inelastic, because the objects move off as one body",
      "Inelastic, because each cart keeps its own speed",
      "Elastic, because each cart keeps its own speed"
     ],
     "answer": "B",
     "why": "Locking together is the signature of an inelastic collision, and kinetic energy is lost in the deformation.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Which collision",
     "stem": "Two billiard balls strike and separate, each with its own final velocity. Which type?",
     "options": [
      "Inelastic, because they separate with separate final velocities",
      "Elastic, because they move off as one combined mass",
      "Elastic, because they separate with separate final velocities",
      "Inelastic, because they move off as one combined mass"
     ],
     "answer": "C",
     "why": "Separating with two distinct final velocities is the elastic setup, where kinetic energy is largely kept.",
     "option_words": [
      8,
      9,
      8,
      9
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Keyword clue",
     "stem": "A problem says a bullet embeds itself in a block. Which equation applies?",
     "options": [
      "Initial momenta equal two separate final momenta",
      "Initial velocity equals the final bullet velocity",
      "The block mass equals the bullet momentum",
      "Initial momenta equal combined mass times final velocity"
     ],
     "answer": "D",
     "why": "Embedded means sticking, so the bullet and block share a single final velocity after impact.",
     "option_words": [
      7,
      7,
      7,
      8
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Inelastic calculation",
     "stem": "A 3 kg cart at 4 m/s hits a 1 kg cart at rest and they stick. Final velocity?",
     "options": [
      "3 m/s",
      "4 m/s",
      "1 m/s",
      "12 m/s"
     ],
     "answer": "A",
     "why": "Initial momentum is 12 kg·m/s and the combined mass is 4 kg, so v = 12 ÷ 4 = 3 m/s.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Elastic calculation",
     "stem": "A 2 kg object at +3 m/s and a 4 kg object at −1 m/s collide. Total momentum?",
     "options": [
      "6 kg·m/s",
      "2 kg·m/s",
      "−4 kg·m/s",
      "10 kg·m/s"
     ],
     "answer": "B",
     "why": "2 × 3 = +6 and 4 × (−1) = −4, so the total before and after is +2 kg·m/s.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Elastic calculation",
     "stem": "Those objects bounce, and the 2 kg ends at −1 m/s. What is the 4 kg's velocity?",
     "options": [
      "−1 m/s",
      "+0.5 m/s",
      "+1 m/s",
      "+3 m/s"
     ],
     "answer": "C",
     "why": "2(−1) + 4v = 2, so 4v = 4 and v = +1 m/s, which matches the momentum sum of 2.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Sticking calculation",
     "stem": "A 900 kg car at 10 m/s hits a stationary 1,100 kg car and they stick. Final velocity?",
     "options": [
      "10 m/s",
      "5.5 m/s",
      "2.2 m/s",
      "4.5 m/s"
     ],
     "answer": "D",
     "why": "9,000 ÷ 2,000 = 4.5 m/s, which is the shared velocity of the combined 2,000 kg.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Reverse sticking",
     "stem": "A 900 kg car hits a stationary 1,100 kg car and both move off at 4 m/s. The car's speed?",
     "options": [
      "About 8.9 m/s",
      "About 4.9 m/s",
      "About 10 m/s",
      "About 2.5 m/s"
     ],
     "answer": "A",
     "why": "The combined momentum is 2,000 × 4 = 8,000, so the car's speed was 8,000 ÷ 900 ≈ 8.9 m/s.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Momentum transfer",
     "stem": "A ball hits a cup and stops, so the cup system gains momentum. What follows?",
     "options": [
      "The ball's momentum loss is twice the cup's gain",
      "The ball's momentum loss equals the cup's gain",
      "The cup gains momentum without the ball losing any",
      "Both objects lose momentum to the surroundings"
     ],
     "answer": "B",
     "why": "In a closed system the gains and losses balance, so the ball's loss equals the cup's gain.",
     "option_words": [
      9,
      8,
      9,
      7
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Lab velocity",
     "stem": "In the cup lab, a ball travels 0.8 m in 0.2 s. What speed does that give?",
     "options": [
      "0.16 m/s",
      "0.25 m/s",
      "4 m/s",
      "16 m/s"
     ],
     "answer": "C",
     "why": "Speed is distance over time, so 0.8 ÷ 0.2 = 4 m/s, which is the velocity entering the momentum calculation.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Lab momentum",
     "stem": "A 0.05 kg ball moves at 4 m/s before hitting the cup. What is its momentum?",
     "options": [
      "4.05 kg·m/s",
      "20 kg·m/s",
      "0.8 kg·m/s",
      "0.2 kg·m/s"
     ],
     "answer": "D",
     "why": "p = mv = 0.05 × 4 = 0.2 kg·m/s, carried into the cup when the ball stops.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Lab force",
     "stem": "That ball's 0.2 kg·m/s is lost over 0.02 s of contact. What average force on the cup?",
     "options": [
      "10 N",
      "0.004 N",
      "4 N",
      "100 N"
     ],
     "answer": "A",
     "why": "F = Δp/Δt = 0.2 ÷ 0.02 = 10 N, the same shuttle-problem arithmetic with lab numbers.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Lab discrepancy",
     "stem": "Repeat trials give slightly different momentum totals. What explains it?",
     "options": [
      "Momentum not being conserved in collisions",
      "Friction, timing error and the cup sliding",
      "The ball changing mass during the trial",
      "The ramp producing extra momentum from nowhere"
     ],
     "answer": "B",
     "why": "External forces and measurement error account for small mismatches; momentum still balances in principle.",
     "option_words": [
      6,
      7,
      7,
      7
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Four steps",
     "stem": "What is the correct order of steps for a momentum word problem?",
     "options": [
      "Solve the equation, label variables, list variables, find the equation",
      "Find the equation, solve it, list variables, label variables",
      "List variables, find the equation, label variables, solve and simplify",
      "Label variables, solve the equation, find the equation, list variables"
     ],
     "answer": "C",
     "why": "Her method is list, find, label, solve, and the labels are what stop the point-losing mistakes.",
     "option_words": [
      10,
      9,
      10,
      10
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Conservation condition",
     "stem": "When is total momentum conserved in a collision?",
     "options": [
      "When the collision is inelastic rather than elastic",
      "When the objects have equal mass before impact",
      "When kinetic energy is also conserved in the collision",
      "When the net external force on the system is zero"
     ],
     "answer": "D",
     "why": "Momentum balancing follows from Newton's laws only when nothing outside pushes on the system.",
     "option_words": [
      8,
      8,
      9,
      10
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Impulse equals",
     "stem": "What does impulse equal?",
     "options": [
      "The change in momentum of the object",
      "The momentum of the object before the collision",
      "The kinetic energy that the collision destroys",
      "The mass of the object times the impact time"
     ],
     "answer": "A",
     "why": "J = FΔt = Δp, so impulse is the change in momentum rather than momentum itself.",
     "option_words": [
      7,
      8,
      7,
      9
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Impulse force",
     "stem": "A 0.6 kg ball at 15 m/s stops in 0.05 s. What average force?",
     "options": [
      "9 N opposite the motion",
      "180 N opposite the motion",
      "1,800 N opposite the motion",
      "0.9 N opposite the motion"
     ],
     "answer": "B",
     "why": "Δp = 0.6 × 15 = 9 kg·m/s and 9 ÷ 0.05 = 180 N, directed against the ball's motion.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Impulse time",
     "stem": "For a fixed momentum change, what happens when the impact time triples?",
     "options": [
      "The average force becomes three times as large",
      "The average force stays exactly the same",
      "The average force becomes one third as large",
      "The momentum change becomes three times as large"
     ],
     "answer": "C",
     "why": "F = Δp/Δt fixes the product, so tripling the time divides the force by three.",
     "option_words": [
      8,
      7,
      8,
      8
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Airbag compare",
     "stem": "A 60 kg passenger at 12 m/s stops in 0.15 s. What average force?",
     "options": [
      "48,000 N",
      "720 N",
      "480 N",
      "4,800 N"
     ],
     "answer": "D",
     "why": "Δp = 720 kg·m/s and 720 ÷ 0.15 = 4,800 N, far gentler than a 0.015 s stop at 48,000 N.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Energy in collisions",
     "stem": "Which statement about a perfectly inelastic collision is correct?",
     "options": [
      "Momentum is conserved and kinetic energy is lost",
      "Momentum is lost and kinetic energy is conserved",
      "Both momentum and kinetic energy are conserved",
      "Neither momentum nor kinetic energy is conserved"
     ],
     "answer": "A",
     "why": "Sticking together maximises deformation, so more kinetic energy goes to heat and sound while momentum balances.",
     "option_words": [
      8,
      8,
      7,
      7
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Collision direction",
     "stem": "Two equal carts, one at +2 m/s and one at −2 m/s, collide and stick. Final velocity?",
     "options": [
      "2 m/s",
      "0 m/s",
      "4 m/s",
      "−4 m/s"
     ],
     "answer": "B",
     "why": "The momenta cancel to zero, so the stuck pair stays put with zero total momentum.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Reverse collision",
     "stem": "An 0.02 kg bullet at 400 m/s embeds in a 2 kg block at rest. Block's speed after?",
     "options": [
      "About 8 m/s",
      "About 0.02 m/s",
      "About 4 m/s",
      "About 400 m/s"
     ],
     "answer": "C",
     "why": "Momentum is 8 kg·m/s into 2.02 kg, so v ≈ 3.96 m/s, close to 4 m/s.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Mass ratio",
     "stem": "A 6 kg cart at 2 m/s hits a 2 kg cart at rest; they stick. Final velocity?",
     "options": [
      "1 m/s",
      "0.5 m/s",
      "8 m/s",
      "1.5 m/s"
     ],
     "answer": "D",
     "why": "Momentum is 12 kg·m/s spread over 8 kg, so v = 1.5 m/s in the original direction.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Sign check",
     "stem": "A result for a sticking collision comes out negative. What does that mean?",
     "options": [
      "The combined pair moves opposite your chosen positive direction",
      "The calculation must be wrong because mass cannot be negative",
      "The objects did not actually collide at all",
      "The momentum was not conserved during the collision"
     ],
     "answer": "A",
     "why": "The sign is direction: a negative value means the pair moves opposite the axis you picked.",
     "option_words": [
      9,
      10,
      8,
      8
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Which equation",
     "stem": "A problem gives two final velocities and asks for one of them. Which equation?",
     "options": [
      "The inelastic sum with the combined mass",
      "The elastic sum with both final velocities",
      "The impulse equation with force and time",
      "The acceleration equation with the speeds"
     ],
     "answer": "B",
     "why": "Two final velocities means the objects separate, so the two-term elastic equation applies.",
     "option_words": [
      7,
      7,
      7,
      6
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Unit pairing",
     "stem": "Which unit is equivalent to one newton second?",
     "options": [
      "one kg per meter per second",
      "one kg meter per second squared",
      "one kg meter per second",
      "one kg meter squared per second squared"
     ],
     "answer": "C",
     "why": "Newton second reduces to kilogram metre per second, which is why impulse and momentum share a unit.",
     "option_words": [
      6,
      6,
      5,
      7
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Force-time area",
     "stem": "What does the area under a force-time graph give for an object?",
     "options": [
      "The acceleration the object gains during the push",
      "The final velocity the object reaches after the push",
      "The mass the object appears to gain while pushed",
      "Impulse, which equals the change in momentum"
     ],
     "answer": "D",
     "why": "Force multiplied by time is impulse, and by the impulse relationship that is the momentum change.",
     "option_words": [
      8,
      9,
      9,
      7
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Kinetic energy wording",
     "stem": "Which wording in a problem tells you kinetic energy is also conserved?",
     "options": [
      "A perfectly elastic collision on a frictionless track",
      "A perfectly inelastic collision on a frictionless track",
      "A collision where the two objects stick and deform",
      "A collision where heat and sound are produced"
     ],
     "answer": "A",
     "why": "Elastic is the only case where kinetic energy is kept alongside momentum, so that wording points to elastic.",
     "option_words": [
      8,
      8,
      9,
      8
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  },
  {
   "set": 3,
   "generated": "2026-12-12",
   "questions": [
    {
     "n": 1,
     "course": "Physics",
     "unit": "Word problem: type",
     "stem": "A 1,200 kg car at 12 m/s hits a 800 kg car at rest and they move off together. Which type?",
     "options": [
      "Inelastic, because they move off together as one body",
      "Elastic, because they move off together as one body",
      "Inelastic, because each car keeps its own velocity",
      "Elastic, because each car keeps its own velocity"
     ],
     "answer": "A",
     "why": "Moving off together means a single final velocity and combined mass, which is the inelastic case.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Word problem: solve",
     "stem": "That crash: 1,200 kg at 12 m/s into 800 kg at rest. What is the shared velocity?",
     "options": [
      "12 m/s",
      "7.2 m/s",
      "4.8 m/s",
      "14.4 m/s"
     ],
     "answer": "B",
     "why": "Momentum is 14,400 kg·m/s over a combined 2,000 kg, giving 7.2 m/s after impact.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Word problem: energy",
     "stem": "Which statement about that car crash is true?",
     "options": [
      "Momentum is lost and kinetic energy is fully conserved",
      "Both momentum and kinetic energy are conserved exactly",
      "Momentum is conserved and some kinetic energy becomes heat",
      "Neither momentum nor kinetic energy is conserved at all"
     ],
     "answer": "C",
     "why": "The cars deform, so kinetic energy converts to sound and heat while total momentum still balances.",
     "option_words": [
      9,
      8,
      9,
      9
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Word problem: type",
     "stem": "Two pucks collide on frictionless ice and both leave with different speeds. Which type?",
     "options": [
      "Inelastic, because each puck keeps its own final velocity",
      "Elastic, because the pucks move off as one mass",
      "Inelastic, because the pucks move off as one mass",
      "Elastic, because each puck keeps its own final velocity"
     ],
     "answer": "D",
     "why": "Separate final velocities mean the elastic two-term equation, and frictionless ice supports that model.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Word problem: solve",
     "stem": "A 4 kg puck at 5 m/s hits a 2 kg puck at rest; they bounce, and the 2 kg leaves at 6 m/s. What is the 4 kg's velocity?",
     "options": [
      "+2 m/s",
      "+4 m/s",
      "−2 m/s",
      "+18 m/s"
     ],
     "answer": "A",
     "why": "Before: 20 kg·m/s. After: 4v + 12 = 20, so v = +2 m/s, still moving forward.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Word problem: impulse",
     "stem": "A 0.15 kg ball at 20 m/s rebounds at 10 m/s over 0.02 s. What average force?",
     "options": [
      "75 N",
      "225 N",
      "1,500 N",
      "150 N"
     ],
     "answer": "B",
     "why": "Δv = −10 − 20 = −30 m/s, so Δp = −4.5 kg·m/s and F = 4.5 ÷ 0.02 = 225 N.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Word problem: type",
     "stem": "A 70 kg athlete lands from a jump and bends their knees. Which change happens?",
     "options": [
      "Impact time decreases and average force decreases",
      "Impact time increases and average force increases",
      "Impact time increases and average force decreases",
      "Impact time decreases and average force increases"
     ],
     "answer": "C",
     "why": "Bending the knees stretches the stop, and since Δp is fixed a longer time lowers the force.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Word problem: solve",
     "stem": "A 0.5 kg ball at 8 m/s is caught in 0.4 s. What average force does the hand feel?",
     "options": [
      "4 N",
      "16 N",
      "40 N",
      "10 N"
     ],
     "answer": "D",
     "why": "Δp = 0.5 × 8 = 4 kg·m/s and 4 ÷ 0.4 = 10 N, which is a comfortable catch.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Word problem: design",
     "stem": "A 2 kg drone at 6 m/s must be stopped under 300 N. What minimum time?",
     "options": [
      "0.04 s",
      "0.4 s",
      "0.004 s",
      "12 s"
     ],
     "answer": "A",
     "why": "Δp = 12 kg·m/s, and 12 ÷ 300 = 0.04 s is the shortest acceptable stop.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Word problem: reverse",
     "stem": "A 10 kg trolley stops from 3 m/s in 0.5 s. What force acted on it?",
     "options": [
      "15 N",
      "60 N",
      "6 N",
      "150 N"
     ],
     "answer": "B",
     "why": "Δp = 30 kg·m/s and 30 ÷ 0.5 = 60 N, directed opposite the trolley's motion.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Word problem: momentum",
     "stem": "A 250 kg cart at 2 m/s has what momentum?",
     "options": [
      "125 kg·m/s",
      "250 kg·m/s",
      "500 kg·m/s",
      "1,000 kg·m/s"
     ],
     "answer": "C",
     "why": "p = mv = 250 × 2 = 500 kg·m/s in the direction of travel.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Word problem: recoil",
     "stem": "A 4 kg rifle fires a 0.02 kg bullet at 500 m/s. What is the rifle's recoil speed?",
     "options": [
      "10 m/s backward",
      "0.25 m/s backward",
      "500 m/s backward",
      "2.5 m/s backward"
     ],
     "answer": "D",
     "why": "Bullet momentum is 10 kg·m/s, so the 4 kg rifle must carry 10 kg·m/s backward, giving 2.5 m/s.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Word problem: two-step",
     "stem": "A 0.2 kg ball hits a wall at 15 m/s and rebounds at 5 m/s in 0.01 s. What force?",
     "options": [
      "400 N",
      "200 N",
      "100 N",
      "40 N"
     ],
     "answer": "A",
     "why": "Δv = −5 − 15 = −20 m/s so Δp = −4 kg·m/s, and 4 ÷ 0.01 = 400 N away from the wall.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Design: criterion",
     "stem": "Which item is a criterion for a phone case design?",
     "options": [
      "Peak force on the phone must stay under 200 N",
      "The case must keep the screen from cracking in drops",
      "The case must fit inside a 2 cm shell",
      "The case must cost less than ten dollars to make"
     ],
     "answer": "B",
     "why": "The force cap describes success; the shell size, cost and material are constraints on how you get there.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Design: constraint",
     "stem": "Which of these items is a constraint in the same design?",
     "options": [
      "Peak force on the phone must stay under 200 N",
      "The phone must survive a one metre drop onto tile",
      "The case must fit inside a 2 cm shell",
      "The case must stop the screen from cracking in drops"
     ],
     "answer": "C",
     "why": "Size limits are constraints; force caps and drop survival are the performance criteria.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Design: mechanism",
     "stem": "How does a mitigation device reduce the force on the protected object?",
     "options": [
      "It shortens the time over which momentum changes",
      "It removes the need for momentum to change",
      "It increases the mass of the protected object",
      "It lengthens the time over which momentum changes"
     ],
     "answer": "D",
     "why": "F = Δp/Δt with a fixed Δp means more time is the only route to a smaller force.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Design: trade-off",
     "stem": "A softer helmet liner lowers the peak force. What does it cost?",
     "options": [
      "More thickness and mass inside the helmet",
      "A shorter impact time in the crash",
      "A larger momentum change for the head",
      "Less protection at high impact speeds only"
     ],
     "answer": "A",
     "why": "Softer liners buy time with thickness, which is the trade-off designers have to balance.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Design: data",
     "stem": "Design A gives 600 N over 0.03 s; design B gives 400 N over 0.045 s. Which is better?",
     "options": [
      "A, because its peak force stays higher",
      "B, because its peak force stays lower",
      "A, because its contact time is shorter",
      "Neither, because their impulses differ a lot"
     ],
     "answer": "B",
     "why": "Both deliver 18 N·s, so the lower peak force decides it, and that is B.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Design: evaluation",
     "stem": "A prototype records 900 N against a 400 N target. What is the best next step?",
     "options": [
      "Reduce the crush distance and retest",
      "Call it success because it survived",
      "Increase the crush distance and retest",
      "Raise the target to 900 N and stop"
     ],
     "answer": "C",
     "why": "The gap is a force gap, so more stopping time is the fix, and the retest proves whether it worked.",
     "option_words": [
      6,
      6,
      6,
      8
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Design: rubric",
     "stem": "How do you reach the top band on the collision-design target?",
     "options": [
      "State the impulse equation and plug in values",
      "List the materials that the finished device uses",
      "Describe the device with no measured values at all",
      "Justify with data, name trade-offs, apply it"
     ],
     "answer": "D",
     "why": "The rubric's top band wants data, trade-offs and a real-world application, not just a description.",
     "option_words": [
      8,
      8,
      9,
      7
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Design: real case",
     "stem": "Why do car makers build crumple zones instead of rigid front ends?",
     "options": [
      "Crushing lengthens the stop and lowers the force on occupants",
      "Crushing shortens the stop and raises the force on occupants",
      "Rigid ends absorb the same force over the same time",
      "Crushing removes the need for occupants to stop"
     ],
     "answer": "A",
     "why": "A rigid front end stops the car almost instantly, which sends the peak force straight into the passenger cell.",
     "option_words": [
      10,
      10,
      10,
      8
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Design: conflict",
     "stem": "A team must fit a 3 cm gap but needs 0.05 s of crush. What is the issue?",
     "options": [
      "The force limit is impossible to meet at any length",
      "The available space limits how much time they can buy",
      "Crush time does not depend on the available distance",
      "The gap size changes the momentum change needed"
     ],
     "answer": "B",
     "why": "Distance and time are linked through the impact speed, so a small gap caps the crush depth and thus the time.",
     "option_words": [
      10,
      10,
      9,
      8
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Labels: units",
     "stem": "Which answer is labelled correctly?",
     "options": [
      "6 m/s",
      "6 kg·m/s",
      "6 m/s²",
      "6 N·s"
     ],
     "answer": "C",
     "why": "Acceleration uses metres per second squared; m/s is velocity, kg·m/s momentum and N·s impulse.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Labels: direction",
     "stem": "A force answer reads 225 N with no direction. What is missing?",
     "options": [
      "The mass of the object",
      "The time of the impact",
      "The unit of the force",
      "The direction of the force"
     ],
     "answer": "D",
     "why": "Vector answers need a direction as well as a magnitude and a unit, or the label is incomplete.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Labels: vector",
     "stem": "A velocity answer is given as 12 m/s with no direction. What is wrong?",
     "options": [
      "Velocity is a vector, so direction is required",
      "Velocity should be in m/s², and not in m/s",
      "Velocity should be reported in kg·m/s only",
      "Nothing is wrong, because velocity is a scalar"
     ],
     "answer": "A",
     "why": "Velocity has direction by definition, so a bare number describes speed, not velocity.",
     "option_words": [
      8,
      9,
      7,
      8
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Labels: momentum",
     "stem": "Which answer correctly reports a momentum?",
     "options": [
      "500 N east",
      "500 kg·m/s east",
      "500 m/s east",
      "500 kg·m/s² east"
     ],
     "answer": "B",
     "why": "Momentum carries kg·m/s; newtons measure force, m/s velocity and kg·m/s² force again.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Labels: impulse",
     "stem": "Which unit belongs with impulse?",
     "options": [
      "the newton, written as N",
      "the joule, written as J",
      "the newton second, in N·s",
      "the watt, written as W"
     ],
     "answer": "C",
     "why": "Impulse is force times time, so the unit is the newton second, equal to kg·m/s.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Labels: precision",
     "stem": "A calculation gives 5.000000 mph/s. What should you write?",
     "options": [
      "5.000000 mph/s forward",
      "0.005 mph/s forward",
      "5 mph/s squared forward",
      "5 mph/s forward"
     ],
     "answer": "D",
     "why": "Carry sensible figures and keep her units and the direction; extra decimal places add nothing to the mark.",
     "option_words": [
      3,
      3,
      4,
      3
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Sanity: speed",
     "stem": "Which value is plausible for a walking person's speed?",
     "options": [
      "1.4 m/s",
      "14 m/s",
      "0.014 m/s",
      "140 m/s"
     ],
     "answer": "A",
     "why": "Walking is about 1.4 m/s, so any answer near 14 m/s is running speed and worth re-checking.",
     "option_words": [
      2,
      2,
      2,
      2
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Sanity: crash force",
     "stem": "Which magnitude is plausible for a car crash average force?",
     "options": [
      "Tens of newtons",
      "Tens of thousands of newtons",
      "A few hundred newtons",
      "A few million newtons"
     ],
     "answer": "B",
     "why": "Crash forces run into the tens of thousands of newtons, so an answer of a few hundred signals a units slip.",
     "option_words": [
      3,
      5,
      4,
      4
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Sanity: momentum",
     "stem": "Which magnitude is plausible for a walking person's momentum?",
     "options": [
      "About 1 kg·m/s",
      "About 10,000 kg·m/s",
      "About 100 kg·m/s",
      "About 1,000,000 kg·m/s"
     ],
     "answer": "C",
     "why": "70 kg at roughly 1.4 m/s gives about 100 kg·m/s, a useful scale check on any momentum answer.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Energy wording",
     "stem": "Which wording shows the exam expects energy to be conserved as well as momentum?",
     "options": [
      "A perfectly inelastic collision on a frictionless track",
      "A collision where the objects stick and deform",
      "A collision where heat and sound are produced",
      "A perfectly elastic collision on a frictionless track"
     ],
     "answer": "D",
     "why": "Elastic is the only case where kinetic energy is kept alongside momentum, so that wording points to elastic.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Interpretation",
     "stem": "Two carts collide and the total momentum after is slightly less than before. Why?",
     "options": [
      "Friction and measurement error acted on the system",
      "Momentum is never conserved in any real collision",
      "The carts lost mass while colliding with each other",
      "The recorded velocities were measured in the wrong units"
     ],
     "answer": "A",
     "why": "Small losses come from external forces like friction and from timing error, which is the excelling explanation.",
     "option_words": [
      8,
      8,
      9,
      9
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  }
 ],
 "questions": [
  {
   "n": 1,
   "course": "Physics",
   "unit": "Word problem: type",
   "stem": "A 1,200 kg car at 12 m/s hits a 800 kg car at rest and they move off together. Which type?",
   "options": [
    "Inelastic, because they move off together as one body",
    "Elastic, because they move off together as one body",
    "Inelastic, because each car keeps its own velocity",
    "Elastic, because each car keeps its own velocity"
   ],
   "answer": "A",
   "why": "Moving off together means a single final velocity and combined mass, which is the inelastic case.",
   "option_words": [
    9,
    9,
    8,
    8
   ]
  },
  {
   "n": 2,
   "course": "Physics",
   "unit": "Word problem: solve",
   "stem": "That crash: 1,200 kg at 12 m/s into 800 kg at rest. What is the shared velocity?",
   "options": [
    "12 m/s",
    "7.2 m/s",
    "4.8 m/s",
    "14.4 m/s"
   ],
   "answer": "B",
   "why": "Momentum is 14,400 kg·m/s over a combined 2,000 kg, giving 7.2 m/s after impact.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 3,
   "course": "Physics",
   "unit": "Word problem: energy",
   "stem": "Which statement about that car crash is true?",
   "options": [
    "Momentum is lost and kinetic energy is fully conserved",
    "Both momentum and kinetic energy are conserved exactly",
    "Momentum is conserved and some kinetic energy becomes heat",
    "Neither momentum nor kinetic energy is conserved at all"
   ],
   "answer": "C",
   "why": "The cars deform, so kinetic energy converts to sound and heat while total momentum still balances.",
   "option_words": [
    9,
    8,
    9,
    9
   ]
  },
  {
   "n": 4,
   "course": "Physics",
   "unit": "Word problem: type",
   "stem": "Two pucks collide on frictionless ice and both leave with different speeds. Which type?",
   "options": [
    "Inelastic, because each puck keeps its own final velocity",
    "Elastic, because the pucks move off as one mass",
    "Inelastic, because the pucks move off as one mass",
    "Elastic, because each puck keeps its own final velocity"
   ],
   "answer": "D",
   "why": "Separate final velocities mean the elastic two-term equation, and frictionless ice supports that model.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 5,
   "course": "Physics",
   "unit": "Word problem: solve",
   "stem": "A 4 kg puck at 5 m/s hits a 2 kg puck at rest; they bounce, and the 2 kg leaves at 6 m/s. What is the 4 kg's velocity?",
   "options": [
    "+2 m/s",
    "+4 m/s",
    "−2 m/s",
    "+18 m/s"
   ],
   "answer": "A",
   "why": "Before: 20 kg·m/s. After: 4v + 12 = 20, so v = +2 m/s, still moving forward.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 6,
   "course": "Physics",
   "unit": "Word problem: impulse",
   "stem": "A 0.15 kg ball at 20 m/s rebounds at 10 m/s over 0.02 s. What average force?",
   "options": [
    "75 N",
    "225 N",
    "1,500 N",
    "150 N"
   ],
   "answer": "B",
   "why": "Δv = −10 − 20 = −30 m/s, so Δp = −4.5 kg·m/s and F = 4.5 ÷ 0.02 = 225 N.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 7,
   "course": "Physics",
   "unit": "Word problem: type",
   "stem": "A 70 kg athlete lands from a jump and bends their knees. Which change happens?",
   "options": [
    "Impact time decreases and average force decreases",
    "Impact time increases and average force increases",
    "Impact time increases and average force decreases",
    "Impact time decreases and average force increases"
   ],
   "answer": "C",
   "why": "Bending the knees stretches the stop, and since Δp is fixed a longer time lowers the force.",
   "option_words": [
    7,
    7,
    7,
    7
   ]
  },
  {
   "n": 8,
   "course": "Physics",
   "unit": "Word problem: solve",
   "stem": "A 0.5 kg ball at 8 m/s is caught in 0.4 s. What average force does the hand feel?",
   "options": [
    "4 N",
    "16 N",
    "40 N",
    "10 N"
   ],
   "answer": "D",
   "why": "Δp = 0.5 × 8 = 4 kg·m/s and 4 ÷ 0.4 = 10 N, which is a comfortable catch.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 9,
   "course": "Physics",
   "unit": "Word problem: design",
   "stem": "A 2 kg drone at 6 m/s must be stopped under 300 N. What minimum time?",
   "options": [
    "0.04 s",
    "0.4 s",
    "0.004 s",
    "12 s"
   ],
   "answer": "A",
   "why": "Δp = 12 kg·m/s, and 12 ÷ 300 = 0.04 s is the shortest acceptable stop.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 10,
   "course": "Physics",
   "unit": "Word problem: reverse",
   "stem": "A 10 kg trolley stops from 3 m/s in 0.5 s. What force acted on it?",
   "options": [
    "15 N",
    "60 N",
    "6 N",
    "150 N"
   ],
   "answer": "B",
   "why": "Δp = 30 kg·m/s and 30 ÷ 0.5 = 60 N, directed opposite the trolley's motion.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 11,
   "course": "Physics",
   "unit": "Word problem: momentum",
   "stem": "A 250 kg cart at 2 m/s has what momentum?",
   "options": [
    "125 kg·m/s",
    "250 kg·m/s",
    "500 kg·m/s",
    "1,000 kg·m/s"
   ],
   "answer": "C",
   "why": "p = mv = 250 × 2 = 500 kg·m/s in the direction of travel.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 12,
   "course": "Physics",
   "unit": "Word problem: recoil",
   "stem": "A 4 kg rifle fires a 0.02 kg bullet at 500 m/s. What is the rifle's recoil speed?",
   "options": [
    "10 m/s backward",
    "0.25 m/s backward",
    "500 m/s backward",
    "2.5 m/s backward"
   ],
   "answer": "D",
   "why": "Bullet momentum is 10 kg·m/s, so the 4 kg rifle must carry 10 kg·m/s backward, giving 2.5 m/s.",
   "option_words": [
    3,
    3,
    3,
    3
   ]
  },
  {
   "n": 13,
   "course": "Physics",
   "unit": "Word problem: two-step",
   "stem": "A 0.2 kg ball hits a wall at 15 m/s and rebounds at 5 m/s in 0.01 s. What force?",
   "options": [
    "400 N",
    "200 N",
    "100 N",
    "40 N"
   ],
   "answer": "A",
   "why": "Δv = −5 − 15 = −20 m/s so Δp = −4 kg·m/s, and 4 ÷ 0.01 = 400 N away from the wall.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 14,
   "course": "Physics",
   "unit": "Design: criterion",
   "stem": "Which item is a criterion for a phone case design?",
   "options": [
    "Peak force on the phone must stay under 200 N",
    "The case must keep the screen from cracking in drops",
    "The case must fit inside a 2 cm shell",
    "The case must cost less than ten dollars to make"
   ],
   "answer": "B",
   "why": "The force cap describes success; the shell size, cost and material are constraints on how you get there.",
   "option_words": [
    10,
    10,
    9,
    10
   ]
  },
  {
   "n": 15,
   "course": "Physics",
   "unit": "Design: constraint",
   "stem": "Which of these items is a constraint in the same design?",
   "options": [
    "Peak force on the phone must stay under 200 N",
    "The phone must survive a one metre drop onto tile",
    "The case must fit inside a 2 cm shell",
    "The case must stop the screen from cracking in drops"
   ],
   "answer": "C",
   "why": "Size limits are constraints; force caps and drop survival are the performance criteria.",
   "option_words": [
    10,
    10,
    9,
    10
   ]
  },
  {
   "n": 16,
   "course": "Physics",
   "unit": "Design: mechanism",
   "stem": "How does a mitigation device reduce the force on the protected object?",
   "options": [
    "It shortens the time over which momentum changes",
    "It removes the need for momentum to change",
    "It increases the mass of the protected object",
    "It lengthens the time over which momentum changes"
   ],
   "answer": "D",
   "why": "F = Δp/Δt with a fixed Δp means more time is the only route to a smaller force.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 17,
   "course": "Physics",
   "unit": "Design: trade-off",
   "stem": "A softer helmet liner lowers the peak force. What does it cost?",
   "options": [
    "More thickness and mass inside the helmet",
    "A shorter impact time in the crash",
    "A larger momentum change for the head",
    "Less protection at high impact speeds only"
   ],
   "answer": "A",
   "why": "Softer liners buy time with thickness, which is the trade-off designers have to balance.",
   "option_words": [
    7,
    7,
    7,
    7
   ]
  },
  {
   "n": 18,
   "course": "Physics",
   "unit": "Design: data",
   "stem": "Design A gives 600 N over 0.03 s; design B gives 400 N over 0.045 s. Which is better?",
   "options": [
    "A, because its peak force stays higher",
    "B, because its peak force stays lower",
    "A, because its contact time is shorter",
    "Neither, because their impulses differ a lot"
   ],
   "answer": "B",
   "why": "Both deliver 18 N·s, so the lower peak force decides it, and that is B.",
   "option_words": [
    7,
    7,
    7,
    7
   ]
  },
  {
   "n": 19,
   "course": "Physics",
   "unit": "Design: evaluation",
   "stem": "A prototype records 900 N against a 400 N target. What is the best next step?",
   "options": [
    "Reduce the crush distance and retest",
    "Call it success because it survived",
    "Increase the crush distance and retest",
    "Raise the target to 900 N and stop"
   ],
   "answer": "C",
   "why": "The gap is a force gap, so more stopping time is the fix, and the retest proves whether it worked.",
   "option_words": [
    6,
    6,
    6,
    8
   ]
  },
  {
   "n": 20,
   "course": "Physics",
   "unit": "Design: rubric",
   "stem": "How do you reach the top band on the collision-design target?",
   "options": [
    "State the impulse equation and plug in values",
    "List the materials that the finished device uses",
    "Describe the device with no measured values at all",
    "Justify with data, name trade-offs, apply it"
   ],
   "answer": "D",
   "why": "The rubric's top band wants data, trade-offs and a real-world application, not just a description.",
   "option_words": [
    8,
    8,
    9,
    7
   ]
  },
  {
   "n": 21,
   "course": "Physics",
   "unit": "Design: real case",
   "stem": "Why do car makers build crumple zones instead of rigid front ends?",
   "options": [
    "Crushing lengthens the stop and lowers the force on occupants",
    "Crushing shortens the stop and raises the force on occupants",
    "Rigid ends absorb the same force over the same time",
    "Crushing removes the need for occupants to stop"
   ],
   "answer": "A",
   "why": "A rigid front end stops the car almost instantly, which sends the peak force straight into the passenger cell.",
   "option_words": [
    10,
    10,
    10,
    8
   ]
  },
  {
   "n": 22,
   "course": "Physics",
   "unit": "Design: conflict",
   "stem": "A team must fit a 3 cm gap but needs 0.05 s of crush. What is the issue?",
   "options": [
    "The force limit is impossible to meet at any length",
    "The available space limits how much time they can buy",
    "Crush time does not depend on the available distance",
    "The gap size changes the momentum change needed"
   ],
   "answer": "B",
   "why": "Distance and time are linked through the impact speed, so a small gap caps the crush depth and thus the time.",
   "option_words": [
    10,
    10,
    9,
    8
   ]
  },
  {
   "n": 23,
   "course": "Physics",
   "unit": "Labels: units",
   "stem": "Which answer is labelled correctly?",
   "options": [
    "6 m/s",
    "6 kg·m/s",
    "6 m/s²",
    "6 N·s"
   ],
   "answer": "C",
   "why": "Acceleration uses metres per second squared; m/s is velocity, kg·m/s momentum and N·s impulse.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 24,
   "course": "Physics",
   "unit": "Labels: direction",
   "stem": "A force answer reads 225 N with no direction. What is missing?",
   "options": [
    "The mass of the object",
    "The time of the impact",
    "The unit of the force",
    "The direction of the force"
   ],
   "answer": "D",
   "why": "Vector answers need a direction as well as a magnitude and a unit, or the label is incomplete.",
   "option_words": [
    5,
    5,
    5,
    5
   ]
  },
  {
   "n": 25,
   "course": "Physics",
   "unit": "Labels: vector",
   "stem": "A velocity answer is given as 12 m/s with no direction. What is wrong?",
   "options": [
    "Velocity is a vector, so direction is required",
    "Velocity should be in m/s², and not in m/s",
    "Velocity should be reported in kg·m/s only",
    "Nothing is wrong, because velocity is a scalar"
   ],
   "answer": "A",
   "why": "Velocity has direction by definition, so a bare number describes speed, not velocity.",
   "option_words": [
    8,
    9,
    7,
    8
   ]
  },
  {
   "n": 26,
   "course": "Physics",
   "unit": "Labels: momentum",
   "stem": "Which answer correctly reports a momentum?",
   "options": [
    "500 N east",
    "500 kg·m/s east",
    "500 m/s east",
    "500 kg·m/s² east"
   ],
   "answer": "B",
   "why": "Momentum carries kg·m/s; newtons measure force, m/s velocity and kg·m/s² force again.",
   "option_words": [
    3,
    3,
    3,
    3
   ]
  },
  {
   "n": 27,
   "course": "Physics",
   "unit": "Labels: impulse",
   "stem": "Which unit belongs with impulse?",
   "options": [
    "the newton, written as N",
    "the joule, written as J",
    "the newton second, in N·s",
    "the watt, written as W"
   ],
   "answer": "C",
   "why": "Impulse is force times time, so the unit is the newton second, equal to kg·m/s.",
   "option_words": [
    5,
    5,
    5,
    5
   ]
  },
  {
   "n": 28,
   "course": "Physics",
   "unit": "Labels: precision",
   "stem": "A calculation gives 5.000000 mph/s. What should you write?",
   "options": [
    "5.000000 mph/s forward",
    "0.005 mph/s forward",
    "5 mph/s squared forward",
    "5 mph/s forward"
   ],
   "answer": "D",
   "why": "Carry sensible figures and keep her units and the direction; extra decimal places add nothing to the mark.",
   "option_words": [
    3,
    3,
    4,
    3
   ]
  },
  {
   "n": 29,
   "course": "Physics",
   "unit": "Sanity: speed",
   "stem": "Which value is plausible for a walking person's speed?",
   "options": [
    "1.4 m/s",
    "14 m/s",
    "0.014 m/s",
    "140 m/s"
   ],
   "answer": "A",
   "why": "Walking is about 1.4 m/s, so any answer near 14 m/s is running speed and worth re-checking.",
   "option_words": [
    2,
    2,
    2,
    2
   ]
  },
  {
   "n": 30,
   "course": "Physics",
   "unit": "Sanity: crash force",
   "stem": "Which magnitude is plausible for a car crash average force?",
   "options": [
    "Tens of newtons",
    "Tens of thousands of newtons",
    "A few hundred newtons",
    "A few million newtons"
   ],
   "answer": "B",
   "why": "Crash forces run into the tens of thousands of newtons, so an answer of a few hundred signals a units slip.",
   "option_words": [
    3,
    5,
    4,
    4
   ]
  },
  {
   "n": 31,
   "course": "Physics",
   "unit": "Sanity: momentum",
   "stem": "Which magnitude is plausible for a walking person's momentum?",
   "options": [
    "About 1 kg·m/s",
    "About 10,000 kg·m/s",
    "About 100 kg·m/s",
    "About 1,000,000 kg·m/s"
   ],
   "answer": "C",
   "why": "70 kg at roughly 1.4 m/s gives about 100 kg·m/s, a useful scale check on any momentum answer.",
   "option_words": [
    3,
    3,
    3,
    3
   ]
  },
  {
   "n": 32,
   "course": "Physics",
   "unit": "Energy wording",
   "stem": "Which wording shows the exam expects energy to be conserved as well as momentum?",
   "options": [
    "A perfectly inelastic collision on a frictionless track",
    "A collision where the objects stick and deform",
    "A collision where heat and sound are produced",
    "A perfectly elastic collision on a frictionless track"
   ],
   "answer": "D",
   "why": "Elastic is the only case where kinetic energy is kept alongside momentum, so that wording points to elastic.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 33,
   "course": "Physics",
   "unit": "Interpretation",
   "stem": "Two carts collide and the total momentum after is slightly less than before. Why?",
   "options": [
    "Friction and measurement error acted on the system",
    "Momentum is never conserved in any real collision",
    "The carts lost mass while colliding with each other",
    "The recorded velocities were measured in the wrong units"
   ],
   "answer": "A",
   "why": "Small losses come from external forces like friction and from timing error, which is the excelling explanation.",
   "option_words": [
    8,
    8,
    9,
    9
   ]
  }
 ]
};
