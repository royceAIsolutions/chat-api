// Offline fallback for the Physics deck (Unit 3 collisions and momentum). The live set is
// fetched from https://royceai.com/tutor/drill/physics.json; this copy only serves if that fails.
module.exports = {
 "id": "physics",
 "title": "Physics — Unit 3 Collisions and Momentum",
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
     "unit": "Momentum definition",
     "stem": "Which equation gives momentum, and in what units?",
     "options": [
      "p equals mass times velocity, in kilogram meters per second",
      "p equals mass times acceleration, in kilogram meters per second",
      "p equals mass times velocity, in newtons per second",
      "p equals force times time, in kilogram meters per second"
     ],
     "answer": "A",
     "why": "Momentum is p = mv, so the units are kg × m/s, written kg·m/s.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Vector sign",
     "stem": "What does the sign of a one-dimensional momentum value tell you?",
     "options": [
      "Whether the object is speeding up or slowing down",
      "The direction of motion along your chosen axis",
      "Whether the collision was elastic or inelastic",
      "Whether momentum was conserved in that collision"
     ],
     "answer": "B",
     "why": "Momentum is a vector, so the sign is direction; choose a positive axis before computing anything.",
     "option_words": [
      9,
      8,
      7,
      7
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Change in velocity",
     "stem": "Which expression correctly gives the change in velocity?",
     "options": [
      "Initial velocity minus final velocity, keeping the signs",
      "Final velocity plus initial velocity, ignoring the signs",
      "Final velocity minus initial velocity, keeping the signs",
      "The larger speed minus the smaller speed, ignoring direction"
     ],
     "answer": "C",
     "why": "Δv = v_final − v_initial, so a rebound such as 8 then −6 gives −14 m/s, not 2 m/s.",
     "option_words": [
      8,
      8,
      8,
      9
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Change in momentum",
     "stem": "Which expression gives the change in momentum?",
     "options": [
      "Mass times velocity, without subtracting the initial value",
      "Force divided by the time, or final minus initial",
      "Mass times acceleration, without subtracting the initial value",
      "Mass times the change in velocity, or final minus initial"
     ],
     "answer": "D",
     "why": "Δp = mΔv is the same as p_final − p_initial, and both give the vector change.",
     "option_words": [
      8,
      9,
      8,
      10
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Rebound calculation",
     "stem": "A 0.4 kg ball moves at +12 m/s and rebounds at −9 m/s. What is Δp?",
     "options": [
      "Negative 8.4 kg·m/s, because the velocity change is negative twenty-one",
      "Negative 1.2 kg·m/s, because the velocity change is negative three",
      "Positive 8.4 kg·m/s, because the speed change is twenty-one",
      "Negative 8.4 kg·m/s, because the speed change is negative three"
     ],
     "answer": "A",
     "why": "Δv = −9 − 12 = −21 m/s, so Δp = 0.4 × (−21) = −8.4 kg·m/s.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Momentum calculation",
     "stem": "A 0.15 kg ball travels at 20 m/s. What is its momentum?",
     "options": [
      "Thirty kg·m/s, from mass times velocity",
      "Three kg·m/s, from mass times velocity",
      "Zero point three kg·m/s, from mass times velocity",
      "Three hundred kg·m/s, from mass times velocity"
     ],
     "answer": "B",
     "why": "p = 0.15 × 20 = 3 kg·m/s in the direction the ball is moving.",
     "option_words": [
      6,
      6,
      8,
      7
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Conservation condition",
     "stem": "When is the total momentum of a system conserved?",
     "options": [
      "When the net external force on the system is large",
      "When the collision is perfectly elastic rather than inelastic",
      "When the net external force on the system is zero",
      "When the objects have equal masses and equal speeds"
     ],
     "answer": "C",
     "why": "Conservation follows from Newton's second law only when nothing outside the system pushes on it.",
     "option_words": [
      10,
      9,
      10,
      9
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Two-object equation",
     "stem": "Which equation states conservation for two interacting objects?",
     "options": [
      "m one delta v one minus m two delta v two equals zero",
      "m one v one plus m two v two equals the total mass",
      "m one delta v one equals m two delta v two times zero",
      "m one delta v one plus m two delta v two equals zero"
     ],
     "answer": "D",
     "why": "Her equation is m₁Δv₁ + m₂Δv₂ = 0, which rearranges to m₁Δv₁ = −m₂Δv₂.",
     "option_words": [
      13,
      13,
      13,
      13
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Equation meaning",
     "stem": "What does m one delta v one equals negative m two delta v two mean?",
     "options": [
      "The two objects gain equal and opposite momentum changes",
      "The two objects gain equal momentum in the same direction",
      "The heavier object always loses all of its momentum",
      "The total momentum doubles when the objects collide"
     ],
     "answer": "A",
     "why": "One object's momentum gain is exactly the other's loss, which is Newton's third law in momentum language.",
     "option_words": [
      9,
      10,
      9,
      8
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Perfectly inelastic",
     "stem": "What happens in a perfectly inelastic collision?",
     "options": [
      "The objects bounce apart with their original speeds",
      "The objects stick together and share one final velocity",
      "The objects lose all of their momentum to friction",
      "The objects conserve kinetic energy as well as momentum"
     ],
     "answer": "B",
     "why": "Sticking together gives a single combined mass and velocity, and it loses the most kinetic energy.",
     "option_words": [
      8,
      9,
      9,
      9
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Elastic collision",
     "stem": "Which statement about an elastic collision is correct?",
     "options": [
      "Kinetic energy is lost but momentum is conserved",
      "Kinetic energy is conserved but momentum is lost",
      "Kinetic energy and momentum are both conserved",
      "Neither kinetic energy nor momentum is conserved"
     ],
     "answer": "C",
     "why": "Elastic means both are conserved; nearly all real collisions lose some kinetic energy to sound and heat.",
     "option_words": [
      8,
      8,
      7,
      7
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Kinetic energy",
     "stem": "In an inelastic collision, which quantities behave how?",
     "options": [
      "Both momentum and kinetic energy are conserved",
      "Momentum is not conserved, kinetic energy is conserved",
      "Neither momentum nor kinetic energy is conserved",
      "Momentum is conserved, kinetic energy is not conserved"
     ],
     "answer": "D",
     "why": "Deformation, sound and heat convert kinetic energy, but the total momentum still balances.",
     "option_words": [
      7,
      8,
      7,
      8
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Stick together",
     "stem": "A 2 kg cart at 3 m/s hits a 4 kg cart at rest and they stick. Final velocity?",
     "options": [
      "One m/s, because six kg·m/s is shared by six kg",
      "Two m/s, because six kg·m/s is shared by six kg",
      "Three m/s, because six kg·m/s is shared by six kg",
      "One m/s, because twelve kg·m/s is shared by six kg"
     ],
     "answer": "A",
     "why": "Total momentum is 6 kg·m/s and the combined mass is 6 kg, so v = 1 m/s in the original direction.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Opposite momenta",
     "stem": "A 3 kg cart at +2 m/s meets a 2 kg cart at −3 m/s. Total momentum?",
     "options": [
      "Six kg·m/s, because both momenta add together",
      "Zero, because the two momenta cancel exactly",
      "Negative six kg·m/s, because both momenta add together",
      "One kg·m/s, because the momenta partly cancel"
     ],
     "answer": "B",
     "why": "3 × 2 = +6 and 2 × (−3) = −6, so the total is zero and stays zero after they interact.",
     "option_words": [
      7,
      7,
      8,
      7
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Equal momentum energy",
     "stem": "Two objects have equal momentum. Which has more kinetic energy?",
     "options": [
      "The heavier one, because kinetic energy is momentum squared over twice mass",
      "They have equal kinetic energy whenever their momenta are equal",
      "The lighter one, because kinetic energy is momentum squared over twice mass",
      "Neither, because kinetic energy is not defined for equal momenta"
     ],
     "answer": "C",
     "why": "KE = p²/2m, so at the same p the smaller mass carries the larger kinetic energy.",
     "option_words": [
      12,
      10,
      12,
      10
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Second law",
     "stem": "Which equation expresses Newton's second law?",
     "options": [
      "Force equals mass times velocity for the net force",
      "Force equals mass divided by acceleration for the net force",
      "Force equals momentum divided by mass for the net force",
      "Force equals mass times acceleration for the net force"
     ],
     "answer": "D",
     "why": "F = ma uses the net force; momentum enters once the acceleration is written as Δv/Δt.",
     "option_words": [
      9,
      10,
      10,
      9
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Bridge equation",
     "stem": "Which equation connects Newton's second law to momentum?",
     "options": [
      "Force equals mass times delta v divided by delta t",
      "Force equals mass times velocity divided by delta v",
      "Force equals mass times delta t divided by delta v",
      "Force equals delta v divided by mass times delta t"
     ],
     "answer": "A",
     "why": "Substituting a = Δv/Δt into F = ma gives F = mΔv/Δt, which is the impulse relationship.",
     "option_words": [
      10,
      9,
      10,
      10
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Net force zero",
     "stem": "A system has zero net external force. What happens to its total momentum?",
     "options": [
      "It doubles as the objects collide and separate",
      "It stays constant throughout the entire interaction",
      "It becomes zero as soon as the objects collide",
      "It changes direction but keeps the same magnitude"
     ],
     "answer": "B",
     "why": "That is the conservation condition: no outside push means no change in total momentum.",
     "option_words": [
      8,
      7,
      9,
      8
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "External force",
     "stem": "A ball falls toward the floor. Why is its momentum not conserved during the fall?",
     "options": [
      "Air resistance is the only force acting on the ball",
      "The ball is accelerating, so momentum cannot be defined",
      "Gravity is an external force acting on the ball",
      "Momentum is only conserved for objects that are touching"
     ],
     "answer": "C",
     "why": "Gravity adds momentum downward every instant, so the system is not closed unless the ball and Earth are included.",
     "option_words": [
      10,
      9,
      9,
      9
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Real trial loss",
     "stem": "A lab trial shows momentum after slightly less than before. What is the best explanation?",
     "options": [
      "The law of conservation of momentum has been disproved",
      "The carts lost mass during the collision itself",
      "The equipment measured momentum in the wrong units",
      "External forces such as friction, plus measurement error"
     ],
     "answer": "D",
     "why": "Small losses come from friction and imperfect measurement, which is why the excelling answer names them.",
     "option_words": [
      9,
      8,
      8,
      8
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Data interpretation",
     "stem": "A table gives momentum before and after a collision. What shows conservation?",
     "options": [
      "The totals match within the stated uncertainty",
      "The individual momenta are identical before and after",
      "The total after is larger than the total before",
      "The velocities are the same before and after"
     ],
     "answer": "A",
     "why": "Individual momenta change; the total is what must match, allowing for experimental uncertainty.",
     "option_words": [
      7,
      8,
      9,
      8
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Doubling speed",
     "stem": "An object's speed doubles while its mass stays the same. What happens to its momentum?",
     "options": [
      "It quadruples, because momentum is proportional to velocity squared",
      "It doubles, because momentum is proportional to velocity",
      "It stays the same, because mass has not changed",
      "It halves, because the time between collisions shortens"
     ],
     "answer": "B",
     "why": "p = mv is linear in velocity, so doubling v doubles p, while kinetic energy would quadruple.",
     "option_words": [
      9,
      8,
      9,
      8
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Doubling mass",
     "stem": "An object's mass doubles at the same velocity. What happens to its momentum?",
     "options": [
      "It stays the same, because the velocity has not changed",
      "It quadruples, because momentum is proportional to mass squared",
      "It doubles, because momentum is proportional to mass",
      "It halves, because the heavier object moves more slowly"
     ],
     "answer": "C",
     "why": "Momentum is linear in mass, so at fixed velocity doubling m doubles p.",
     "option_words": [
      10,
      9,
      8,
      9
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Momentum graph",
     "stem": "On a graph of momentum against time, what does the slope represent?",
     "options": [
      "The kinetic energy of the object",
      "The mass of the object in kilograms",
      "The distance the object has travelled",
      "The net force acting on the object"
     ],
     "answer": "D",
     "why": "The slope is Δp/Δt, which by Newton's second law equals the net force.",
     "option_words": [
      6,
      7,
      6,
      7
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "System definition",
     "stem": "Two carts collide and stick together. What is the system for conservation purposes?",
     "options": [
      "Both carts together, treated as one closed system",
      "Only the moving cart, because it carries momentum",
      "Only the stationary cart, because it receives momentum",
      "The floor, because it supports the carts during impact"
     ],
     "answer": "A",
     "why": "Choosing both carts makes the internal forces cancel, leaving the total momentum unchanged.",
     "option_words": [
      8,
      8,
      8,
      9
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Third law",
     "stem": "During a collision, how do the two objects' momentum changes compare?",
     "options": [
      "Equal in size and the same in direction",
      "Equal in size and opposite in direction",
      "Unequal in size but opposite in direction",
      "Unrelated, because their masses are different"
     ],
     "answer": "B",
     "why": "Newton's third law makes the forces equal and opposite, so the impulses and momentum changes mirror each other.",
     "option_words": [
      8,
      7,
      7,
      6
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Impulse units",
     "stem": "Which unit can be used for a change in momentum?",
     "options": [
      "Newton per second, which equals one kilogram meter per second",
      "Joule, which equals one kilogram meter per second",
      "Newton second, which equals one kilogram meter per second",
      "Watt second, which equals one kilogram meter per second"
     ],
     "answer": "C",
     "why": "N·s and kg·m/s are the same unit, so impulse and momentum change are measured identically.",
     "option_words": [
      10,
      8,
      9,
      9
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Car momentum change",
     "stem": "A 1,200 kg car at 15 m/s stops. What is its change in momentum?",
     "options": [
      "Negative eighteen hundred kg·m/s",
      "Negative eighty thousand kg·m/s",
      "Negative one hundred eighty thousand kg·m/s",
      "Negative eighteen thousand kg·m/s"
     ],
     "answer": "D",
     "why": "Δp = 1,200 × (0 − 15) = −18,000 kg·m/s, and the force is that divided by the stopping time.",
     "option_words": [
      4,
      4,
      6,
      4
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Recoil",
     "stem": "A cannon fires a shell forward. What happens to the cannon?",
     "options": [
      "It moves backward, carrying equal and opposite momentum",
      "It stays still, because the shell carries all the momentum",
      "It moves forward, carrying the same momentum as the shell",
      "It moves backward, carrying twice the shell's momentum"
     ],
     "answer": "A",
     "why": "Before firing the total is zero, so the cannon's backward momentum must equal the shell's forward momentum.",
     "option_words": [
      8,
      10,
      10,
      8
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Always conserved",
     "stem": "Which quantity is conserved in every collision, elastic or not?",
     "options": [
      "Total kinetic energy, whether or not the objects deform",
      "Total momentum, provided no net external force acts",
      "Total velocity, provided the masses stay constant",
      "Total force, because the objects push equally hard"
     ],
     "answer": "B",
     "why": "Kinetic energy is lost to deformation and heat, but momentum balances whenever the system is closed.",
     "option_words": [
      9,
      8,
      7,
      8
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Solve for velocity",
     "stem": "An object has momentum 12 kg·m/s and mass 3 kg. What is its velocity?",
     "options": [
      "36 m/s, from momentum times mass",
      "0.25 m/s, from mass over momentum",
      "4 m/s, from momentum divided by mass",
      "9 m/s, from momentum minus mass"
     ],
     "answer": "C",
     "why": "v = p/m = 12/3 = 4 m/s, in the direction of the momentum vector.",
     "option_words": [
      6,
      6,
      7,
      6
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Energy comparison",
     "stem": "Which statement about kinetic energy and momentum in a collision is correct?",
     "options": [
      "Momentum is a scalar, kinetic energy a vector",
      "Both are vectors, and both are conserved in collisions",
      "Both are scalars, and both are conserved in collisions",
      "Momentum is a vector, kinetic energy a scalar"
     ],
     "answer": "D",
     "why": "Momentum has direction and always balances; kinetic energy has no direction and converts to heat and sound.",
     "option_words": [
      8,
      9,
      9,
      8
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Momentum versus energy",
     "stem": "How do the units of momentum and kinetic energy differ?",
     "options": [
      "Momentum is kg·m/s and kinetic energy is joules",
      "Momentum is joules and kinetic energy is kg·m/s",
      "Both are measured in joules, but momentum is a vector",
      "Both are measured in kg·m/s, but energy is a vector"
     ],
     "answer": "A",
     "why": "The units are not interchangeable: kg·m/s for momentum, kg·m²/s² for kinetic energy.",
     "option_words": [
      8,
      8,
      10,
      10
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
     "unit": "Impulse definition",
     "stem": "Which equation defines impulse, and in what unit?",
     "options": [
      "Force times time, measured in newton seconds",
      "Force times distance, measured in newton seconds",
      "Force times time, measured in newtons per second",
      "Mass times velocity, measured in newton seconds"
     ],
     "answer": "A",
     "why": "Impulse is F × Δt, and its unit N·s is identical to kg·m/s.",
     "option_words": [
      7,
      7,
      8,
      7
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Impulse equals",
     "stem": "Impulse is equal to which quantity?",
     "options": [
      "The momentum of the object at that instant",
      "The change in momentum of the object",
      "The kinetic energy gained by the object",
      "The mass multiplied by the acceleration"
     ],
     "answer": "B",
     "why": "Impulse is not momentum itself; it is the change in momentum produced by a force over time.",
     "option_words": [
      8,
      7,
      7,
      6
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Impulse units",
     "stem": "Which unit equals one newton second?",
     "options": [
      "One kilogram meter per second squared",
      "One joule per second",
      "One kilogram meter per second",
      "One kilogram per meter per second"
     ],
     "answer": "C",
     "why": "N·s reduces to kg·m/s, so impulse and momentum change share a unit exactly.",
     "option_words": [
      6,
      4,
      5,
      6
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Fixed impulse trade",
     "stem": "The change in momentum is fixed. What happens if the impact time doubles?",
     "options": [
      "The average force doubles, because force times time is constant",
      "The average force stays the same while the impulse doubles",
      "The average force quarters, because force times time is constant",
      "The average force halves, because force times time is constant"
     ],
     "answer": "D",
     "why": "mΔv = FΔt fixes the product, so doubling Δt halves F for the same change in momentum.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Airbag logic",
     "stem": "Why does an airbag reduce injury in a crash?",
     "options": [
      "It increases the stopping time, lowering the average force",
      "It decreases the change in momentum, lowering the average force",
      "It increases the change in momentum, lowering the average force",
      "It shortens the stopping time, lowering the average force"
     ],
     "answer": "A",
     "why": "The occupant must lose the same momentum either way; the bag only stretches out the time over which it happens.",
     "option_words": [
      9,
      10,
      10,
      9
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Crumple zone",
     "stem": "Why does a car's front end crumple in a collision?",
     "options": [
      "It shortens the impact time, reducing the peak force",
      "It lengthens the impact time, reducing the peak force",
      "It absorbs all the momentum before the crash occurs",
      "It increases the mass so the momentum becomes smaller"
     ],
     "answer": "B",
     "why": "Crumpling spreads the same momentum change over a longer time, which cuts the force on the occupants.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Catching with give",
     "stem": "A fielder catches a ball by moving the glove backward. Why?",
     "options": [
      "Pulling back shortens the stopping time and cuts the force",
      "Pulling back reduces the ball's momentum before contact",
      "Pulling back lengthens the stopping time and cuts the force",
      "Pulling back increases the impulse the ball delivers"
     ],
     "answer": "C",
     "why": "The impulse is fixed by the ball's momentum; moving the glove spreads it over more time.",
     "option_words": [
      10,
      8,
      10,
      8
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Bent knees",
     "stem": "Why should you bend your knees when landing from a jump?",
     "options": [
      "It shortens the stopping time, so the leg force drops",
      "It reduces your momentum before your feet touch the ground",
      "It increases your momentum so the landing feels softer",
      "It lengthens the stopping time, so the leg force drops"
     ],
     "answer": "D",
     "why": "The momentum change is set by your landing speed; bending lengthens the time and lowers the force.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Follow through",
     "stem": "Why does a boxer or batter follow through with the punch or swing?",
     "options": [
      "Contact lasts longer, so more impulse at the same force",
      "Contact lasts longer, so the force doubles at same impulse",
      "Contact is shorter, so more impulse in the same time",
      "Contact ends sooner, so the momentum change becomes smaller"
     ],
     "answer": "A",
     "why": "For a given force, a longer contact time gives a bigger impulse and therefore a bigger momentum change.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Stiff landing",
     "stem": "A gymnast lands stiff-legged on a hard floor. What is the consequence?",
     "options": [
      "A long impact time produces a large average force",
      "A short impact time produces a large average force",
      "A short impact time produces a small average force",
      "The momentum change becomes smaller than usual"
     ],
     "answer": "B",
     "why": "The same momentum change in a very short time requires a very large force, which is why knees and mats matter.",
     "option_words": [
      9,
      9,
      9,
      7
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Force calculation",
     "stem": "A 1,200 kg car at 15 m/s stops in 3 s. What is the average force?",
     "options": [
      "4,500 N, from 18,000 divided by 4",
      "36,000 N, from 18,000 times 2",
      "6,000 N, from 18,000 divided by 3",
      "60,000 N, from 18,000 divided by 3"
     ],
     "answer": "C",
     "why": "Δp = 18,000 kg·m/s over 3 s gives F = 6,000 N, directed opposite the motion.",
     "option_words": [
      7,
      6,
      7,
      7
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Time calculation",
     "stem": "A 0.5 kg egg at 6 m/s must stop with force at most 3 N. What stopping time?",
     "options": [
      "Two seconds, because three kg·m/s divided by three newtons",
      "Half a second, because three kg·m/s divided by three newtons",
      "Six seconds, because three kg·m/s divided by three newtons",
      "One second, because three kg·m/s divided by three newtons"
     ],
     "answer": "D",
     "why": "Δp = 0.5 × 6 = 3 kg·m/s, so Δt = Δp/F = 3/3 = 1 s, which sets the foam thickness.",
     "option_words": [
      9,
      10,
      9,
      9
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Velocity calculation",
     "stem": "A 0.2 kg ball is struck by 40 N for 0.05 s from rest. What is its speed?",
     "options": [
      "Ten m/s, because two kg·m/s divided by zero point two kg",
      "Four m/s, because two kg·m/s divided by zero point two kg",
      "Twenty m/s, because two kg·m/s divided by zero point two kg",
      "Zero point one m/s, because two kg·m/s divided by zero point two kg"
     ],
     "answer": "A",
     "why": "Impulse is 40 × 0.05 = 2 N·s, so v = p/m = 2/0.2 = 10 m/s.",
     "option_words": [
      11,
      11,
      11,
      13
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Graph area",
     "stem": "What does the area under a force against time graph represent?",
     "options": [
      "The acceleration produced during that interval",
      "The impulse delivered during that interval",
      "The momentum of the object at the end",
      "The distance travelled during that interval"
     ],
     "answer": "B",
     "why": "Area = F × Δt, which is impulse, and by the impulse relationship it equals the change in momentum.",
     "option_words": [
      6,
      6,
      8,
      6
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Graph reading",
     "stem": "A force-time graph shows a tall narrow spike and a short wide hump with equal areas. What follows?",
     "options": [
      "Both deliver the same force, but the spike gives a larger impulse",
      "The spike delivers a larger impulse because it is taller",
      "Both deliver the same impulse, but the spike gives a larger force",
      "The hump delivers a smaller impulse because it is wider"
     ],
     "answer": "C",
     "why": "Equal areas mean equal impulse; the narrower shape achieves it with a bigger peak force, which is what safety design avoids.",
     "option_words": [
      12,
      10,
      12,
      10
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Impulse alone",
     "stem": "What does an object's impulse depend on?",
     "options": [
      "The force applied and the mass of the object",
      "The mass of the object and its velocity only",
      "The distance moved and the force applied",
      "The force applied and how long it acts"
     ],
     "answer": "D",
     "why": "Impulse is FΔt; mass and velocity only matter because they set the momentum change you need.",
     "option_words": [
      9,
      9,
      7,
      8
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Vector nature",
     "stem": "Why is impulse a vector quantity?",
     "options": [
      "It has the direction of the force that produced it",
      "It has the direction of the object's displacement",
      "It has the direction of the object's acceleration squared",
      "It has no direction but is called a vector anyway"
     ],
     "answer": "A",
     "why": "Impulse points along the net force, so a rebound gives a negative impulse relative to the original motion.",
     "option_words": [
      10,
      8,
      9,
      10
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Second law form",
     "stem": "Which equation is equivalent to Newton's second law written with momentum?",
     "options": [
      "Force equals the change in momentum multiplied by the time",
      "Force equals the change in momentum divided by the time",
      "Force equals the time divided by the change in momentum",
      "Force equals momentum multiplied by the mass and time"
     ],
     "answer": "B",
     "why": "F = Δp/Δt is the momentum form of F = ma, and rearranging it gives impulse equals momentum change.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Driver momentum",
     "stem": "A 70 kg driver at 14 m/s must be stopped. What momentum change is needed?",
     "options": [
      "98 kg·m/s, from 70 times 14",
      "9,800 kg·m/s, from 70 times 14",
      "980 kg·m/s, from 70 times 14",
      "980 kg·m/s, from 70 times 0.14"
     ],
     "answer": "C",
     "why": "The required momentum change is fixed at 70 × 14 = 980 kg·m/s, whatever the stopping time.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Airbag force",
     "stem": "The driver's 980 kg·m/s is lost over 0.20 s. What average force?",
     "options": [
      "Forty-nine thousand newtons",
      "One hundred ninety-six newtons",
      "Nine thousand eight hundred newtons",
      "Four thousand nine hundred newtons"
     ],
     "answer": "D",
     "why": "F = Δp/Δt = 980/0.20 = 4,900 N, which is survivable compared with a rigid stop.",
     "option_words": [
      3,
      4,
      5,
      5
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "No airbag",
     "stem": "The same 980 kg·m/s is lost over 0.02 s against a rigid wheel. What force?",
     "options": [
      "Forty-nine thousand newtons",
      "Four thousand nine hundred newtons",
      "Nine hundred eighty newtons",
      "One hundred ninety-six thousand newtons"
     ],
     "answer": "A",
     "why": "F = 980/0.02 = 49,000 N, ten times the airbag force for the same momentum change.",
     "option_words": [
      3,
      5,
      4,
      5
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Which reduces force",
     "stem": "Which pair of surfaces gives the smaller peak force for the same impact?",
     "options": [
      "Steel, because it extends the impact time",
      "Foam, because it extends the impact time",
      "Foam, because it reduces the change in momentum",
      "Steel, because it reduces the change in momentum"
     ],
     "answer": "B",
     "why": "The momentum change is fixed; only the time is available to reduce the force, and foam buys more time.",
     "option_words": [
      7,
      7,
      8,
      8
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Stopping distance",
     "stem": "A device that increases stopping time usually does what to stopping distance?",
     "options": [
      "Decreases it, which is the trade-off designers accept",
      "Leaves it unchanged, because time and distance are unrelated",
      "Increases it, which is the trade-off designers accept",
      "Increases the momentum change required to stop"
     ],
     "answer": "C",
     "why": "Stretching the time means covering more distance during the stop, which is the space cost of the design.",
     "option_words": [
      8,
      9,
      8,
      7
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Seatbelt role",
     "stem": "What does a seatbelt mainly do in a crash?",
     "options": [
      "Reduces the total momentum of the occupant before impact",
      "Increases the occupant's momentum so the stop is gentler",
      "Eliminates the need for the occupant to lose momentum",
      "Spreads the momentum change over more time and more body area"
     ],
     "answer": "D",
     "why": "Belts stretch slightly and hold the occupant back, lowering the peak force on any one part of the body.",
     "option_words": [
      9,
      9,
      9,
      11
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Fixed change",
     "stem": "Two stops involve the same object losing the same velocity. How do the impulses compare?",
     "options": [
      "They are equal, because the momentum change is equal",
      "The quicker stop needs a larger impulse",
      "The slower stop needs a larger impulse",
      "They differ by the ratio of stopping times"
     ],
     "answer": "A",
     "why": "Impulse equals momentum change, so equal Δv with equal mass means equal impulse regardless of time.",
     "option_words": [
      9,
      7,
      7,
      8
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Misconception",
     "stem": "A student says an airbag reduces the momentum change. What is wrong?",
     "options": [
      "The momentum change is fixed; the bag only decreases time",
      "The momentum change is fixed; the bag only increases time",
      "The airbag increases the momentum change and the time",
      "The airbag removes momentum without any force acting"
     ],
     "answer": "B",
     "why": "The occupant still reaches zero velocity, so Δp is unchanged; only Δt changes, which lowers F.",
     "option_words": [
      10,
      10,
      9,
      8
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Unit equivalence",
     "stem": "Which pair of units is equivalent?",
     "options": [
      "Newton second and kilogram meter per second squared",
      "Newton second and joule per second",
      "Newton second and kilogram meter per second",
      "Newton second and kilogram meter squared per second"
     ],
     "answer": "C",
     "why": "N·s = kg·m/s, which is why impulse and momentum change are interchangeable in equations.",
     "option_words": [
      8,
      6,
      7,
      8
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Average versus peak",
     "stem": "Why do engineers quote average force in calculations but worry about peak force?",
     "options": [
      "Damage depends on the average, and the peak is what the impulse gives",
      "Both are identical in every real collision, so the distinction is unnecessary",
      "Peak force is the impulse and average force is the momentum change",
      "Damage depends on the peak, and the average is what the impulse gives"
     ],
     "answer": "D",
     "why": "Impulse gives only the average; materials fail at the peak, which is why the shape of the force-time curve matters.",
     "option_words": [
      13,
      12,
      12,
      13
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Solve for mass",
     "stem": "An object gains 20 kg·m/s from a 5 m/s velocity change. What is its mass?",
     "options": [
      "4 kg, from 20 divided by 5",
      "100 kg, from 20 divided by 5",
      "25 kg, from 20 divided by 5",
      "0.25 kg, from 20 divided by 5"
     ],
     "answer": "A",
     "why": "m = Δp/Δv = 20/5 = 4 kg, which is a rearrangement of Δp = mΔv.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Solve for speed change",
     "stem": "A 2 kg object receives a 30 N·s impulse. What is its velocity change?",
     "options": [
      "60 m/s, from 30 divided by 2",
      "15 m/s, from 30 divided by 2",
      "0.07 m/s, from 30 divided by 2",
      "32 m/s, from 30 divided by 2"
     ],
     "answer": "B",
     "why": "Δv = J/m = 30/2 = 15 m/s in the direction of the impulse.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Same impulse different mass",
     "stem": "Two objects receive the same impulse. What follows?",
     "options": [
      "The heavier object ends with the larger velocity change",
      "Both objects end with the same velocity change",
      "The lighter object ends with the larger velocity change",
      "Neither object changes velocity, because impulse is not force"
     ],
     "answer": "C",
     "why": "Δv = J/m, so at equal impulse the smaller mass gains the larger velocity change.",
     "option_words": [
      9,
      8,
      9,
      9
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Same force longer time",
     "stem": "Two identical forces act, one for 0.1 s and one for 0.5 s. What follows?",
     "options": [
      "The longer push delivers one fifth of the impulse",
      "Both deliver the same impulse at the same force",
      "The longer push gives the same impulse in more time",
      "The longer push delivers five times the impulse"
     ],
     "answer": "D",
     "why": "Impulse is FΔt, so at fixed force the impulse scales with the time the force acts.",
     "option_words": [
      9,
      9,
      10,
      8
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Rebound force",
     "stem": "An 0.8 kg ball hits a wall at 9 m/s and rebounds at 5 m/s in 0.02 s. Average force?",
     "options": [
      "Five hundred sixty newtons, from 11.2 kg·m/s over 0.02 s",
      "Two hundred twenty-four newtons, from 11.2 kg·m/s over 0.02 s",
      "Five hundred sixty newtons, from 11.2 kg·m/s over 0.2 s",
      "Twenty-eight newtons, from 11.2 kg·m/s over 0.4 s"
     ],
     "answer": "A",
     "why": "Δv = −5 − 9 = −14 m/s, so Δp = −11.2 kg·m/s and F = 11.2/0.02 = 560 N toward the wall's far side.",
     "option_words": [
      10,
      10,
      10,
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
     "unit": "Criterion",
     "stem": "In a design task, what is a criterion?",
     "options": [
      "A goal the device must reach, like a force limit",
      "A limit on size, mass, budget or available material",
      "A measurement taken during the drop test itself",
      "A prediction made before any test has been run"
     ],
     "answer": "A",
     "why": "Criteria are what success looks like; constraints are the limits you have to work within.",
     "option_words": [
      10,
      9,
      8,
      9
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Constraint",
     "stem": "Which of these best describes a design constraint?",
     "options": [
      "A target the device must hit, like a force cap",
      "A limit such as size, mass, budget or material",
      "The peak force measured during the final trial",
      "The justification written after the device is built"
     ],
     "answer": "B",
     "why": "Constraints bound the solution space; a design that ignores them cannot be built or afforded.",
     "option_words": [
      10,
      9,
      8,
      8
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Design goal",
     "stem": "What is the goal of a collision-mitigation device?",
     "options": [
      "Reduce the change in momentum of the protected object",
      "Increase the change in momentum of the protected object",
      "Reduce the peak force on the protected object",
      "Eliminate all the kinetic energy before impact occurs"
     ],
     "answer": "C",
     "why": "The momentum change is fixed by the impact speed, so the only available lever is the force-time profile.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Mechanism",
     "stem": "By what mechanism does a mitigation device usually work?",
     "options": [
      "It decreases the time over which momentum changes",
      "It reduces the mass of the protected object",
      "It removes the need for momentum to change",
      "It increases the time over which momentum changes"
     ],
     "answer": "D",
     "why": "Stretching the time is what turns a damaging spike into a survivable plateau, since F = Δp/Δt.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Justification",
     "stem": "Which sentence best justifies a crumple zone scientifically?",
     "options": [
      "The same momentum change spread over a longer time lowers the average force",
      "The same force spread over a longer time lowers the momentum change",
      "The crumple zone absorbs the momentum so the occupants keep theirs",
      "The crumple zone increases the impact force but shortens the time"
     ],
     "answer": "A",
     "why": "Naming the fixed Δp, the increased Δt and the resulting lower F is what earns the explanation mark.",
     "option_words": [
      13,
      12,
      11,
      11
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Trade-off distance",
     "stem": "A softer bumper lowers the peak force. What does it cost?",
     "options": [
      "Less crush distance, so the car is shorter and repairs cost less",
      "More crush distance, so the car is longer and repairs cost more",
      "A larger momentum change, so the occupants feel more force",
      "A shorter impact time, so the peak force rises again"
     ],
     "answer": "B",
     "why": "Every extra millisecond of stopping time is bought with distance, which is the classic trade-off.",
     "option_words": [
      12,
      12,
      10,
      10
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Trade-off mass",
     "stem": "A thicker foam liner lowers the peak force. What is the trade-off?",
     "options": [
      "Less protection at low impact speeds",
      "A shorter impact time during the crash",
      "More mass and bulk inside the helmet",
      "A larger momentum change for the head"
     ],
     "answer": "C",
     "why": "Thicker foam buys time with mass and volume, which is why liners are optimised rather than maximised.",
     "option_words": [
      6,
      7,
      7,
      7
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Evaluating data",
     "stem": "Two designs are tested at the same drop height. Which is better?",
     "options": [
      "The one with the higher peak force and longer stopping time",
      "The one with the lower peak force and shorter stopping time",
      "The one that looks more damaged after the drop test",
      "The one with the lower peak force and longer stopping time"
     ],
     "answer": "D",
     "why": "Peak force is the outcome that matters, and stopping time is the mechanism that produced it.",
     "option_words": [
      11,
      11,
      10,
      11
     ]
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Trial differences",
     "stem": "Two trials of the same rig give slightly different momentum totals. Why?",
     "options": [
      "External forces and measurement error affect real trials",
      "Momentum is not conserved when objects deform on impact",
      "The law of conservation fails at speeds below one m/s",
      "The rig's mass changes between the two trials"
     ],
     "answer": "A",
     "why": "Friction, air resistance and sensor error explain small discrepancies, which the excelling band expects you to name.",
     "option_words": [
      8,
      9,
      10,
      8
     ]
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Helmet liner",
     "stem": "What does a helmet's crushable liner do?",
     "options": [
      "It deforms to shorten impact time and lower peak force",
      "It deforms to lengthen impact time and lower peak force",
      "It reflects the head so the momentum change is smaller",
      "It increases the head's mass so the force is spread"
     ],
     "answer": "B",
     "why": "The liner sacrifices itself: controlled crushing converts a short hard stop into a longer softer one.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Playground surface",
     "stem": "Why is a rubberised playground surface safer than concrete?",
     "options": [
      "It shortens the stopping time of a falling child",
      "It reduces the child's momentum before the fall ends",
      "It lengthens the stopping time of a falling child",
      "It increases the child's momentum so the landing is soft"
     ],
     "answer": "C",
     "why": "The child loses the same momentum either way; the rubber spreads that loss over a longer time.",
     "option_words": [
      9,
      9,
      9,
      10
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Packaging",
     "stem": "Why does foam packaging protect a dropped phone?",
     "options": [
      "It shortens the impact time and concentrates the force",
      "It reduces the phone's momentum before it lands",
      "It cancels the impulse the floor applies to the phone",
      "It extends the impact time and spreads the force"
     ],
     "answer": "D",
     "why": "The floor's impulse is fixed by the phone's momentum; foam delivers it over a longer, gentler interval.",
     "option_words": [
      9,
      8,
      10,
      9
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Crumple location",
     "stem": "Where should a car's crumple zone be, and why?",
     "options": [
      "At the front and rear, away from the occupants' cell",
      "In the middle of the car, next to the occupants",
      "Around the fuel tank, to protect it from impact",
      "Under the floor, to lower the centre of mass"
     ],
     "answer": "A",
     "why": "Deformation has to happen where there is empty structure to give, so the passenger cell stays rigid.",
     "option_words": [
      10,
      10,
      9,
      9
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Belt and bag",
     "stem": "Why do seatbelts and airbags work together?",
     "options": [
      "The belt increases the momentum while the bag reduces it",
      "The belt holds the body while the bag spreads force",
      "The bag replaces the belt for anyone seated correctly",
      "The belt shortens the time and the bag lengthens it"
     ],
     "answer": "B",
     "why": "Together they lengthen the occupant's stop and distribute the force over stronger parts of the body.",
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
     "unit": "Drop table",
     "stem": "A drop table shows design A at 900 N for 0.02 s and design B at 300 N for 0.06 s. What follows?",
     "options": [
      "B delivers three times the impulse, so it is less safe",
      "A delivers the same impulse in less time and is safer",
      "Both deliver the same impulse, but B is gentler",
      "The two designs cannot be compared from these numbers"
     ],
     "answer": "C",
     "why": "900 × 0.02 = 18 and 300 × 0.06 = 18 N·s, so the impulse matches while B's peak force is a third as large.",
     "option_words": [
      11,
      11,
      9,
      9
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Minimum time",
     "stem": "A 0.2 kg phone at 5 m/s must stop under 200 N. What minimum stopping time?",
     "options": [
      "0.05 s, from 1 divided by 200",
      "0.5 s, from 1 divided by 200",
      "5.0 s, from 1 divided by 200",
      "0.005 s, from 1 divided by 200"
     ],
     "answer": "D",
     "why": "Δp = 0.2 × 5 = 1 kg·m/s, so Δt = Δp/F = 1/200 = 0.005 s.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Estimating force",
     "stem": "A 0.1 kg phone stops from 4 m/s in 0.01 s. What force does it feel?",
     "options": [
      "40 N, from 0.4 divided by 0.01",
      "4 N, from 0.4 divided by 0.1",
      "400 N, from 0.4 divided by 0.001",
      "0.4 N, from 0.4 divided by 1"
     ],
     "answer": "A",
     "why": "Δp = 0.4 kg·m/s, and dividing by 0.01 s gives 40 N, which is survivable for a phone.",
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
     "unit": "Stiffer material",
     "stem": "Why does a stiffer material usually increase the peak force?",
     "options": [
      "It lengthens the stopping distance and therefore the time",
      "It shortens the stopping distance and therefore the time",
      "It reduces the momentum that has to be removed",
      "It increases the impulse that the surface delivers"
     ],
     "answer": "B",
     "why": "Less deformation means a faster stop, and the same impulse delivered in less time means a bigger force.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Bottoming out",
     "stem": "A foam pad is too thin and the object bottoms out. What happens?",
     "options": [
      "The stop becomes gradual and the peak force falls sharply",
      "The impulse increases because the pad is compressed",
      "The stop becomes abrupt and the peak force rises sharply",
      "The momentum change disappears once the pad compresses"
     ],
     "answer": "C",
     "why": "Once there is no more crush available, the remaining stop happens against the rigid support.",
     "option_words": [
      10,
      8,
      10,
      8
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Design iteration",
     "stem": "A first prototype records 800 N against a 400 N target. What is the best next step?",
     "options": [
      "Reduce the crush depth so the device is stiffer",
      "Declare success, because the device did protect the payload",
      "Change the target, because the prototype already works",
      "Increase the crush depth or use softer material"
     ],
     "answer": "D",
     "why": "The gap is a force gap, so the fix is more stopping time; then the measurement decides whether it worked.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Choosing a design",
     "stem": "Three designs give 500 N for 0.02 s, 400 N for 0.03 s and 450 N for 0.08 s. Which is best?",
     "options": [
      "The 400 N design, because the force is lowest overall",
      "The 450 N design, because the time is longest overall",
      "The 500 N design, because the time is shortest overall",
      "All three are equivalent because each protects the payload"
     ],
     "answer": "A",
     "why": "Peak force is the criterion, so the lowest peak wins even though another stop lasted longer.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Scoring qualitative",
     "stem": "What must a qualitative explanation of a safety device contain?",
     "options": [
      "A named longer time, a lower mass, and a higher velocity",
      "A named fixed momentum change, a longer time, and a lower force",
      "A named higher force, a shorter time, and a smaller impulse",
      "A named momentum change, a shorter time, and a higher force"
     ],
     "answer": "B",
     "why": "The chain Δp fixed, Δt larger, F smaller is the sentence the rubric is looking for.",
     "option_words": [
      11,
      12,
      11,
      11
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Excelling band",
     "stem": "How do you reach the excelling level on target 3.1?",
     "options": [
      "State the momentum equation and substitute numbers correctly",
      "List the units of momentum and impulse from memory",
      "Explain differences in total momentum using outside forces or error",
      "Describe a collision without using any numerical data"
     ],
     "answer": "C",
     "why": "Proficiency is accurate calculation; excellence adds the explanation of why a real total does not match exactly.",
     "option_words": [
      8,
      9,
      10,
      8
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Trade-off language",
     "stem": "Which sentence states a design trade-off correctly?",
     "options": [
      "More stopping time reduces force and also reduces crush distance",
      "Less stopping time reduces force but increases crush distance",
      "More stopping time increases force and reduces the impulse",
      "More stopping time reduces force but increases crush distance"
     ],
     "answer": "D",
     "why": "A trade-off pairs a benefit with a cost, and here the cost of a longer stop is space.",
     "option_words": [
      10,
      9,
      9,
      9
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Child seat",
     "stem": "Why does a rear-facing child seat protect an infant better?",
     "options": [
      "It spreads the stop across the whole back and head",
      "It reduces the momentum the infant carries at impact",
      "It shortens the time over which the infant stops",
      "It removes the need for the infant to stop at all"
     ],
     "answer": "A",
     "why": "The shell distributes force over a larger area and lets the seat cushion extend the stopping time.",
     "option_words": [
      10,
      9,
      9,
      11
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Same impulse again",
     "stem": "Two devices deliver 50 N·s, one in 0.02 s and one in 0.1 s. What differs?",
     "options": [
      "Only the impulse, which is larger in the short stop",
      "Only the peak force, much larger in the short stop",
      "The momentum change, which is larger in the long stop",
      "Nothing at all, since the impulse values are equal"
     ],
     "answer": "B",
     "why": "Equal impulse means equal momentum change; the short stop achieves it with a much larger force.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Walking person",
     "stem": "What is the approximate momentum of a 70 kg person walking at 1.4 m/s?",
     "options": [
      "About 10 kg·m/s, from mass times velocity",
      "About 1,000 kg·m/s, from mass times velocity",
      "About 100 kg·m/s, from mass times velocity",
      "About 49 kg·m/s, from kinetic energy formula"
     ],
     "answer": "C",
     "why": "70 × 1.4 ≈ 98, so roughly 100 kg·m/s, which is a useful scale check on any answer.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Crash magnitude",
     "stem": "A car crash average force typically falls in which range?",
     "options": [
      "Tens of newtons",
      "A few hundred newtons",
      "A few thousand newtons",
      "Tens of thousands of newtons"
     ],
     "answer": "D",
     "why": "Crash forces run into the tens of thousands of newtons, which is why a 500 N answer signals a units error.",
     "option_words": [
      3,
      4,
      4,
      5
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Sanity check",
     "stem": "A student reports 500,000 N for a dropped egg. What went wrong?",
     "options": [
      "The stopping time used was far too small for the surface",
      "The egg's momentum was far too small for the surface",
      "The egg's mass was measured in the wrong units",
      "The impulse was divided by the velocity instead of the time"
     ],
     "answer": "A",
     "why": "A force that large needs a microsecond stop; a real egg on foam stops in hundredths of a second.",
     "option_words": [
      11,
      10,
      9,
      11
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Unit check",
     "stem": "A calculated force comes out in kg·m/s². What is that?",
     "options": [
      "A joule, which is the correct unit for force",
      "A newton, which is the correct unit for force",
      "A watt, which is the correct unit for force",
      "An impulse, which is the correct unit for force"
     ],
     "answer": "B",
     "why": "kg·m/s² is the definition of the newton, so the calculation is dimensionally sound.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Criterion or constraint",
     "stem": "A team must keep the payload under 300 N and fit inside a 10 cm cube. Which is the constraint?",
     "options": [
      "The 300 N limit, because it caps the size",
      "Both are constraints, because both are numbers",
      "The 10 cm cube, because it caps the size",
      "Neither, since both of them describe success"
     ],
     "answer": "C",
     "why": "The force limit is the criterion for success; the cube is the size constraint on the solution.",
     "option_words": [
      9,
      7,
      9,
      7
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Justifying with data",
     "stem": "Which answer earns full marks for a design justification?",
     "options": [
      "A longer time, a lower force, and a claim it felt safer",
      "A lower force alone, because that is the outcome measured",
      "A description of the materials with no reference to force",
      "Fixed momentum change, longer time, lower force, plus drop data"
     ],
     "answer": "D",
     "why": "The rubric wants the mechanism, the measurement and the reasoning joined into one chain.",
     "option_words": [
      12,
      10,
      10,
      10
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Constraint-driven choice",
     "stem": "A design must fit in a 2 cm gap, ruling out an airbag. What follows?",
     "options": [
      "Use a thin crushable foam that still lengthens the stop",
      "Use a larger airbag outside the gap instead",
      "Abandon the force target because the space is limited",
      "Use a rigid spacer to hold the gap during impact"
     ],
     "answer": "A",
     "why": "Constraints eliminate options, so the design shifts to a material that crushes within the available space.",
     "option_words": [
      10,
      8,
      9,
      10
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
   "unit": "Criterion",
   "stem": "In a design task, what is a criterion?",
   "options": [
    "A goal the device must reach, like a force limit",
    "A limit on size, mass, budget or available material",
    "A measurement taken during the drop test itself",
    "A prediction made before any test has been run"
   ],
   "answer": "A",
   "why": "Criteria are what success looks like; constraints are the limits you have to work within.",
   "option_words": [
    10,
    9,
    8,
    9
   ]
  },
  {
   "n": 2,
   "course": "Physics",
   "unit": "Constraint",
   "stem": "Which of these best describes a design constraint?",
   "options": [
    "A target the device must hit, like a force cap",
    "A limit such as size, mass, budget or material",
    "The peak force measured during the final trial",
    "The justification written after the device is built"
   ],
   "answer": "B",
   "why": "Constraints bound the solution space; a design that ignores them cannot be built or afforded.",
   "option_words": [
    10,
    9,
    8,
    8
   ]
  },
  {
   "n": 3,
   "course": "Physics",
   "unit": "Design goal",
   "stem": "What is the goal of a collision-mitigation device?",
   "options": [
    "Reduce the change in momentum of the protected object",
    "Increase the change in momentum of the protected object",
    "Reduce the peak force on the protected object",
    "Eliminate all the kinetic energy before impact occurs"
   ],
   "answer": "C",
   "why": "The momentum change is fixed by the impact speed, so the only available lever is the force-time profile.",
   "option_words": [
    9,
    9,
    8,
    8
   ]
  },
  {
   "n": 4,
   "course": "Physics",
   "unit": "Mechanism",
   "stem": "By what mechanism does a mitigation device usually work?",
   "options": [
    "It decreases the time over which momentum changes",
    "It reduces the mass of the protected object",
    "It removes the need for momentum to change",
    "It increases the time over which momentum changes"
   ],
   "answer": "D",
   "why": "Stretching the time is what turns a damaging spike into a survivable plateau, since F = Δp/Δt.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 5,
   "course": "Physics",
   "unit": "Justification",
   "stem": "Which sentence best justifies a crumple zone scientifically?",
   "options": [
    "The same momentum change spread over a longer time lowers the average force",
    "The same force spread over a longer time lowers the momentum change",
    "The crumple zone absorbs the momentum so the occupants keep theirs",
    "The crumple zone increases the impact force but shortens the time"
   ],
   "answer": "A",
   "why": "Naming the fixed Δp, the increased Δt and the resulting lower F is what earns the explanation mark.",
   "option_words": [
    13,
    12,
    11,
    11
   ]
  },
  {
   "n": 6,
   "course": "Physics",
   "unit": "Trade-off distance",
   "stem": "A softer bumper lowers the peak force. What does it cost?",
   "options": [
    "Less crush distance, so the car is shorter and repairs cost less",
    "More crush distance, so the car is longer and repairs cost more",
    "A larger momentum change, so the occupants feel more force",
    "A shorter impact time, so the peak force rises again"
   ],
   "answer": "B",
   "why": "Every extra millisecond of stopping time is bought with distance, which is the classic trade-off.",
   "option_words": [
    12,
    12,
    10,
    10
   ]
  },
  {
   "n": 7,
   "course": "Physics",
   "unit": "Trade-off mass",
   "stem": "A thicker foam liner lowers the peak force. What is the trade-off?",
   "options": [
    "Less protection at low impact speeds",
    "A shorter impact time during the crash",
    "More mass and bulk inside the helmet",
    "A larger momentum change for the head"
   ],
   "answer": "C",
   "why": "Thicker foam buys time with mass and volume, which is why liners are optimised rather than maximised.",
   "option_words": [
    6,
    7,
    7,
    7
   ]
  },
  {
   "n": 8,
   "course": "Physics",
   "unit": "Evaluating data",
   "stem": "Two designs are tested at the same drop height. Which is better?",
   "options": [
    "The one with the higher peak force and longer stopping time",
    "The one with the lower peak force and shorter stopping time",
    "The one that looks more damaged after the drop test",
    "The one with the lower peak force and longer stopping time"
   ],
   "answer": "D",
   "why": "Peak force is the outcome that matters, and stopping time is the mechanism that produced it.",
   "option_words": [
    11,
    11,
    10,
    11
   ]
  },
  {
   "n": 9,
   "course": "Physics",
   "unit": "Trial differences",
   "stem": "Two trials of the same rig give slightly different momentum totals. Why?",
   "options": [
    "External forces and measurement error affect real trials",
    "Momentum is not conserved when objects deform on impact",
    "The law of conservation fails at speeds below one m/s",
    "The rig's mass changes between the two trials"
   ],
   "answer": "A",
   "why": "Friction, air resistance and sensor error explain small discrepancies, which the excelling band expects you to name.",
   "option_words": [
    8,
    9,
    10,
    8
   ]
  },
  {
   "n": 10,
   "course": "Physics",
   "unit": "Helmet liner",
   "stem": "What does a helmet's crushable liner do?",
   "options": [
    "It deforms to shorten impact time and lower peak force",
    "It deforms to lengthen impact time and lower peak force",
    "It reflects the head so the momentum change is smaller",
    "It increases the head's mass so the force is spread"
   ],
   "answer": "B",
   "why": "The liner sacrifices itself: controlled crushing converts a short hard stop into a longer softer one.",
   "option_words": [
    10,
    10,
    10,
    10
   ]
  },
  {
   "n": 11,
   "course": "Physics",
   "unit": "Playground surface",
   "stem": "Why is a rubberised playground surface safer than concrete?",
   "options": [
    "It shortens the stopping time of a falling child",
    "It reduces the child's momentum before the fall ends",
    "It lengthens the stopping time of a falling child",
    "It increases the child's momentum so the landing is soft"
   ],
   "answer": "C",
   "why": "The child loses the same momentum either way; the rubber spreads that loss over a longer time.",
   "option_words": [
    9,
    9,
    9,
    10
   ]
  },
  {
   "n": 12,
   "course": "Physics",
   "unit": "Packaging",
   "stem": "Why does foam packaging protect a dropped phone?",
   "options": [
    "It shortens the impact time and concentrates the force",
    "It reduces the phone's momentum before it lands",
    "It cancels the impulse the floor applies to the phone",
    "It extends the impact time and spreads the force"
   ],
   "answer": "D",
   "why": "The floor's impulse is fixed by the phone's momentum; foam delivers it over a longer, gentler interval.",
   "option_words": [
    9,
    8,
    10,
    9
   ]
  },
  {
   "n": 13,
   "course": "Physics",
   "unit": "Crumple location",
   "stem": "Where should a car's crumple zone be, and why?",
   "options": [
    "At the front and rear, away from the occupants' cell",
    "In the middle of the car, next to the occupants",
    "Around the fuel tank, to protect it from impact",
    "Under the floor, to lower the centre of mass"
   ],
   "answer": "A",
   "why": "Deformation has to happen where there is empty structure to give, so the passenger cell stays rigid.",
   "option_words": [
    10,
    10,
    9,
    9
   ]
  },
  {
   "n": 14,
   "course": "Physics",
   "unit": "Belt and bag",
   "stem": "Why do seatbelts and airbags work together?",
   "options": [
    "The belt increases the momentum while the bag reduces it",
    "The belt holds the body while the bag spreads force",
    "The bag replaces the belt for anyone seated correctly",
    "The belt shortens the time and the bag lengthens it"
   ],
   "answer": "B",
   "why": "Together they lengthen the occupant's stop and distribute the force over stronger parts of the body.",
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
   "unit": "Drop table",
   "stem": "A drop table shows design A at 900 N for 0.02 s and design B at 300 N for 0.06 s. What follows?",
   "options": [
    "B delivers three times the impulse, so it is less safe",
    "A delivers the same impulse in less time and is safer",
    "Both deliver the same impulse, but B is gentler",
    "The two designs cannot be compared from these numbers"
   ],
   "answer": "C",
   "why": "900 × 0.02 = 18 and 300 × 0.06 = 18 N·s, so the impulse matches while B's peak force is a third as large.",
   "option_words": [
    11,
    11,
    9,
    9
   ]
  },
  {
   "n": 16,
   "course": "Physics",
   "unit": "Minimum time",
   "stem": "A 0.2 kg phone at 5 m/s must stop under 200 N. What minimum stopping time?",
   "options": [
    "0.05 s, from 1 divided by 200",
    "0.5 s, from 1 divided by 200",
    "5.0 s, from 1 divided by 200",
    "0.005 s, from 1 divided by 200"
   ],
   "answer": "D",
   "why": "Δp = 0.2 × 5 = 1 kg·m/s, so Δt = Δp/F = 1/200 = 0.005 s.",
   "option_words": [
    7,
    7,
    7,
    7
   ]
  },
  {
   "n": 17,
   "course": "Physics",
   "unit": "Estimating force",
   "stem": "A 0.1 kg phone stops from 4 m/s in 0.01 s. What force does it feel?",
   "options": [
    "40 N, from 0.4 divided by 0.01",
    "4 N, from 0.4 divided by 0.1",
    "400 N, from 0.4 divided by 0.001",
    "0.4 N, from 0.4 divided by 1"
   ],
   "answer": "A",
   "why": "Δp = 0.4 kg·m/s, and dividing by 0.01 s gives 40 N, which is survivable for a phone.",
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
   "unit": "Stiffer material",
   "stem": "Why does a stiffer material usually increase the peak force?",
   "options": [
    "It lengthens the stopping distance and therefore the time",
    "It shortens the stopping distance and therefore the time",
    "It reduces the momentum that has to be removed",
    "It increases the impulse that the surface delivers"
   ],
   "answer": "B",
   "why": "Less deformation means a faster stop, and the same impulse delivered in less time means a bigger force.",
   "option_words": [
    9,
    9,
    9,
    8
   ]
  },
  {
   "n": 19,
   "course": "Physics",
   "unit": "Bottoming out",
   "stem": "A foam pad is too thin and the object bottoms out. What happens?",
   "options": [
    "The stop becomes gradual and the peak force falls sharply",
    "The impulse increases because the pad is compressed",
    "The stop becomes abrupt and the peak force rises sharply",
    "The momentum change disappears once the pad compresses"
   ],
   "answer": "C",
   "why": "Once there is no more crush available, the remaining stop happens against the rigid support.",
   "option_words": [
    10,
    8,
    10,
    8
   ]
  },
  {
   "n": 20,
   "course": "Physics",
   "unit": "Design iteration",
   "stem": "A first prototype records 800 N against a 400 N target. What is the best next step?",
   "options": [
    "Reduce the crush depth so the device is stiffer",
    "Declare success, because the device did protect the payload",
    "Change the target, because the prototype already works",
    "Increase the crush depth or use softer material"
   ],
   "answer": "D",
   "why": "The gap is a force gap, so the fix is more stopping time; then the measurement decides whether it worked.",
   "option_words": [
    9,
    9,
    8,
    8
   ]
  },
  {
   "n": 21,
   "course": "Physics",
   "unit": "Choosing a design",
   "stem": "Three designs give 500 N for 0.02 s, 400 N for 0.03 s and 450 N for 0.08 s. Which is best?",
   "options": [
    "The 400 N design, because the force is lowest overall",
    "The 450 N design, because the time is longest overall",
    "The 500 N design, because the time is shortest overall",
    "All three are equivalent because each protects the payload"
   ],
   "answer": "A",
   "why": "Peak force is the criterion, so the lowest peak wins even though another stop lasted longer.",
   "option_words": [
    10,
    10,
    10,
    9
   ]
  },
  {
   "n": 22,
   "course": "Physics",
   "unit": "Scoring qualitative",
   "stem": "What must a qualitative explanation of a safety device contain?",
   "options": [
    "A named longer time, a lower mass, and a higher velocity",
    "A named fixed momentum change, a longer time, and a lower force",
    "A named higher force, a shorter time, and a smaller impulse",
    "A named momentum change, a shorter time, and a higher force"
   ],
   "answer": "B",
   "why": "The chain Δp fixed, Δt larger, F smaller is the sentence the rubric is looking for.",
   "option_words": [
    11,
    12,
    11,
    11
   ]
  },
  {
   "n": 23,
   "course": "Physics",
   "unit": "Excelling band",
   "stem": "How do you reach the excelling level on target 3.1?",
   "options": [
    "State the momentum equation and substitute numbers correctly",
    "List the units of momentum and impulse from memory",
    "Explain differences in total momentum using outside forces or error",
    "Describe a collision without using any numerical data"
   ],
   "answer": "C",
   "why": "Proficiency is accurate calculation; excellence adds the explanation of why a real total does not match exactly.",
   "option_words": [
    8,
    9,
    10,
    8
   ]
  },
  {
   "n": 24,
   "course": "Physics",
   "unit": "Trade-off language",
   "stem": "Which sentence states a design trade-off correctly?",
   "options": [
    "More stopping time reduces force and also reduces crush distance",
    "Less stopping time reduces force but increases crush distance",
    "More stopping time increases force and reduces the impulse",
    "More stopping time reduces force but increases crush distance"
   ],
   "answer": "D",
   "why": "A trade-off pairs a benefit with a cost, and here the cost of a longer stop is space.",
   "option_words": [
    10,
    9,
    9,
    9
   ]
  },
  {
   "n": 25,
   "course": "Physics",
   "unit": "Child seat",
   "stem": "Why does a rear-facing child seat protect an infant better?",
   "options": [
    "It spreads the stop across the whole back and head",
    "It reduces the momentum the infant carries at impact",
    "It shortens the time over which the infant stops",
    "It removes the need for the infant to stop at all"
   ],
   "answer": "A",
   "why": "The shell distributes force over a larger area and lets the seat cushion extend the stopping time.",
   "option_words": [
    10,
    9,
    9,
    11
   ]
  },
  {
   "n": 26,
   "course": "Physics",
   "unit": "Same impulse again",
   "stem": "Two devices deliver 50 N·s, one in 0.02 s and one in 0.1 s. What differs?",
   "options": [
    "Only the impulse, which is larger in the short stop",
    "Only the peak force, much larger in the short stop",
    "The momentum change, which is larger in the long stop",
    "Nothing at all, since the impulse values are equal"
   ],
   "answer": "B",
   "why": "Equal impulse means equal momentum change; the short stop achieves it with a much larger force.",
   "option_words": [
    10,
    10,
    10,
    9
   ]
  },
  {
   "n": 27,
   "course": "Physics",
   "unit": "Walking person",
   "stem": "What is the approximate momentum of a 70 kg person walking at 1.4 m/s?",
   "options": [
    "About 10 kg·m/s, from mass times velocity",
    "About 1,000 kg·m/s, from mass times velocity",
    "About 100 kg·m/s, from mass times velocity",
    "About 49 kg·m/s, from kinetic energy formula"
   ],
   "answer": "C",
   "why": "70 × 1.4 ≈ 98, so roughly 100 kg·m/s, which is a useful scale check on any answer.",
   "option_words": [
    7,
    7,
    7,
    7
   ]
  },
  {
   "n": 28,
   "course": "Physics",
   "unit": "Crash magnitude",
   "stem": "A car crash average force typically falls in which range?",
   "options": [
    "Tens of newtons",
    "A few hundred newtons",
    "A few thousand newtons",
    "Tens of thousands of newtons"
   ],
   "answer": "D",
   "why": "Crash forces run into the tens of thousands of newtons, which is why a 500 N answer signals a units error.",
   "option_words": [
    3,
    4,
    4,
    5
   ]
  },
  {
   "n": 29,
   "course": "Physics",
   "unit": "Sanity check",
   "stem": "A student reports 500,000 N for a dropped egg. What went wrong?",
   "options": [
    "The stopping time used was far too small for the surface",
    "The egg's momentum was far too small for the surface",
    "The egg's mass was measured in the wrong units",
    "The impulse was divided by the velocity instead of the time"
   ],
   "answer": "A",
   "why": "A force that large needs a microsecond stop; a real egg on foam stops in hundredths of a second.",
   "option_words": [
    11,
    10,
    9,
    11
   ]
  },
  {
   "n": 30,
   "course": "Physics",
   "unit": "Unit check",
   "stem": "A calculated force comes out in kg·m/s². What is that?",
   "options": [
    "A joule, which is the correct unit for force",
    "A newton, which is the correct unit for force",
    "A watt, which is the correct unit for force",
    "An impulse, which is the correct unit for force"
   ],
   "answer": "B",
   "why": "kg·m/s² is the definition of the newton, so the calculation is dimensionally sound.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 31,
   "course": "Physics",
   "unit": "Criterion or constraint",
   "stem": "A team must keep the payload under 300 N and fit inside a 10 cm cube. Which is the constraint?",
   "options": [
    "The 300 N limit, because it caps the size",
    "Both are constraints, because both are numbers",
    "The 10 cm cube, because it caps the size",
    "Neither, since both of them describe success"
   ],
   "answer": "C",
   "why": "The force limit is the criterion for success; the cube is the size constraint on the solution.",
   "option_words": [
    9,
    7,
    9,
    7
   ]
  },
  {
   "n": 32,
   "course": "Physics",
   "unit": "Justifying with data",
   "stem": "Which answer earns full marks for a design justification?",
   "options": [
    "A longer time, a lower force, and a claim it felt safer",
    "A lower force alone, because that is the outcome measured",
    "A description of the materials with no reference to force",
    "Fixed momentum change, longer time, lower force, plus drop data"
   ],
   "answer": "D",
   "why": "The rubric wants the mechanism, the measurement and the reasoning joined into one chain.",
   "option_words": [
    12,
    10,
    10,
    10
   ]
  },
  {
   "n": 33,
   "course": "Physics",
   "unit": "Constraint-driven choice",
   "stem": "A design must fit in a 2 cm gap, ruling out an airbag. What follows?",
   "options": [
    "Use a thin crushable foam that still lengthens the stop",
    "Use a larger airbag outside the gap instead",
    "Abandon the force target because the space is limited",
    "Use a rigid spacer to hold the gap during impact"
   ],
   "answer": "A",
   "why": "Constraints eliminate options, so the design shifts to a material that crushes within the available space.",
   "option_words": [
    10,
    8,
    9,
    10
   ]
  }
 ]
};
