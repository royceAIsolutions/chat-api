// Offline fallback for the Physics deck (Unit 3 momentum and impulse; targets 3.1-3.2 only).
// Live set: https://royceai.com/tutor/drill/physics.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "physics",
 "title": "Physics",
 "generated": "2026-12-31",
 "source": "generated",
 "courses": [
  "Physics"
 ],
 "questions": [
  {
   "course": "Physics",
   "unit": "Momentum conservation",
   "stem": "A 1.0 kg cart rolls at 2.0 m/s along a frictionless track and catches a bag dropped vertically into it. Trials give: 0.50 kg bag → 1.33 m/s; 1.0 kg bag → 1.2 m/s; 2.0 kg bag → 0.50 m/s. Which trial's final speed is consistent with conservation of horizontal momentum?",
   "correct": "The 0.50 kg bag trial, 1.33 m/s",
   "distractors": [
    "The 1.0 kg bag trial, 1.2 m/s",
    "The 2.0 kg bag trial, 0.50 m/s",
    "None of the trials; the cart should keep 2.0 m/s"
   ],
   "why": "Horizontal momentum stays 2.0 kg·m/s, giving 2.0/1.5 = 1.33 m/s for the 0.50 kg bag; the other listed speeds fail that check, and keeping 2.0 m/s wrongly ignores the added mass.",
   "n": 1,
   "options": [
    "None of the trials; the cart should keep 2.0 m/s",
    "The 2.0 kg bag trial, 0.50 m/s",
    "The 1.0 kg bag trial, 1.2 m/s",
    "The 0.50 kg bag trial, 1.33 m/s"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Newton's second law",
   "stem": "A cart is pulled across a rough level bench. Applied force and acceleration data: 5.0 N → 1.5 m/s²; 7.0 N → 2.5 m/s²; 9.0 N → 3.5 m/s². Treating friction as constant, what are the cart's mass and the friction force?",
   "correct": "2.0 kg and 2.0 N",
   "distractors": [
    "2.0 kg and 5.0 N",
    "1.0 kg and 2.0 N",
    "4.0 kg and 1.0 N"
   ],
   "why": "The slope of applied force versus acceleration is the mass, (9.0−5.0)/(3.5−1.5)=2.0 kg; the intercept at zero acceleration is the 2.0 N friction. Calling 5.0 N friction mistakes the first applied force for the net force.",
   "n": 2,
   "options": [
    "2.0 kg and 2.0 N",
    "2.0 kg and 5.0 N",
    "1.0 kg and 2.0 N",
    "4.0 kg and 1.0 N"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Newton's third law",
   "stem": "Two carts collide on a frictionless track while force sensors on them record the contact. One sensor reads an average force of 30 N for 0.04 s; the other reads 20 N for 0.06 s. The forces are opposite in direction. Which conclusion is best supported?",
   "correct": "The sensors recorded equal-magnitude opposite impulses, consistent with Newton's third law.",
   "distractors": [
    "The sensor with the larger force recorded the larger impulse.",
    "The sensor with the longer contact time recorded the larger impulse.",
    "The impulses cannot be compared because the contact times differ."
   ],
   "why": "Multiplying force by contact time gives 30×0.04=1.2 N·s and 20×0.06=1.2 N·s in opposite directions. Choosing the larger force or longer time as larger impulse ignores the product FΔt.",
   "n": 3,
   "options": [
    "The sensor with the larger force recorded the larger impulse.",
    "The impulses cannot be compared because the contact times differ.",
    "The sensors recorded equal-magnitude opposite impulses, consistent with Newton's third law.",
    "The sensor with the longer contact time recorded the larger impulse."
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Impulse and crumple zones",
   "stem": "A 1,000 kg car moving at 20 m/s is brought to rest by three barriers, with stopping distances 0.50 m, 1.00 m, and 2.00 m. Assuming constant deceleration in each test, which barrier exerts the smallest average force, and about how large is it?",
   "correct": "The 2.00 m barrier, about 1.0×10^5 N",
   "distractors": [
    "The 0.50 m barrier, about 4.0×10^5 N",
    "The 1.00 m barrier, about 2.0×10^5 N",
    "The 2.00 m barrier, about 4.0×10^4 N"
   ],
   "why": "For constant deceleration, F=ma=mv²/(2d); doubling stopping distance halves force, so the 2.00 m barrier gives 1000×400/(4)=1.0×10^5 N. The smaller force value uses an incorrect inverse-square dependence on distance.",
   "n": 4,
   "options": [
    "The 1.00 m barrier, about 2.0×10^5 N",
    "The 2.00 m barrier, about 1.0×10^5 N",
    "The 0.50 m barrier, about 4.0×10^5 N",
    "The 2.00 m barrier, about 4.0×10^4 N"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Units and momentum",
   "stem": "Three carts' data: red cart 0.40 kg at 4.0 m/s; blue cart 500 g at 300 cm/s; green cart 2.0 kg at 1.0 m/s. Which cart has the greatest momentum, and what is its value in kg·m/s?",
   "correct": "Green cart, 2.0 kg·m/s",
   "distractors": [
    "Red cart, 1.6 kg·m/s",
    "Blue cart, 1.5 kg·m/s",
    "Blue cart, 150 kg·m/s"
   ],
   "why": "Convert to SI first: red 1.6, blue 0.50 kg × 3.0 m/s = 1.5, and green 2.0 kg·m/s. The 150 kg·m/s value comes from leaving grams and centimeters unconverted.",
   "n": 5,
   "options": [
    "Red cart, 1.6 kg·m/s",
    "Blue cart, 1.5 kg·m/s",
    "Green cart, 2.0 kg·m/s",
    "Blue cart, 150 kg·m/s"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Momentum vectors",
   "stem": "In a lab collision, a 0.50 kg puck moving east at 8.0 m/s sticks to a 0.30 kg puck moving north at 10 m/s. Friction is negligible. What is the velocity of the stuck pair just after collision?",
   "correct": "6.25 m/s, 37° north of east",
   "distractors": [
    "6.25 m/s, 37° north of west",
    "5.0 m/s, 45° north of east",
    "8.75 m/s, 53° north of east"
   ],
   "why": "The total momentum has components 4.0 east and 3.0 north, magnitude 5.0 kg·m/s, so v=5.0/0.80=6.25 m/s at 37° north of east. Forgetting to divide by total mass gives 5.0 m/s, and reversing the sign puts it in the wrong quadrant.",
   "n": 6,
   "options": [
    "6.25 m/s, 37° north of west",
    "8.75 m/s, 53° north of east",
    "6.25 m/s, 37° north of east",
    "5.0 m/s, 45° north of east"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Elastic collisions",
   "stem": "Three collisions each have total momentum unchanged from before to after. The table gives total kinetic energy before and after: Trial 1: 6.0 J → 8.0 J; Trial 2: 5.0 J → 5.0 J; Trial 3: 7.0 J → 4.0 J. Which trial's data are consistent with an elastic collision?",
   "correct": "Trial 2",
   "distractors": [
    "Trial 1",
    "Trial 3",
    "No trial; an elastic collision must also keep each speed unchanged."
   ],
   "why": "An elastic collision keeps both total momentum and total kinetic energy unchanged, so only Trial 2 fits. Trial 1 would create kinetic energy, Trial 3 shows an inelastic loss, and requiring unchanged speeds confuses elastic with 'no velocity change.'",
   "n": 7,
   "options": [
    "Trial 2",
    "Trial 3",
    "Trial 1",
    "No trial; an elastic collision must also keep each speed unchanged."
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Impulse and net force",
   "stem": "A 60 kg student stands on a force plate and jumps. During the 0.20 s push-off, the plate reads an average upward force of 900 N. Taking g = 10 m/s² and ignoring air resistance, what takeoff speed does the impulse give?",
   "correct": "1.0 m/s upward",
   "distractors": [
    "3.0 m/s upward",
    "1.0 m/s downward",
    "6.0 m/s upward"
   ],
   "why": "The net upward force is 900−60(10)=300 N, so impulse is 300×0.20=60 N·s and Δv=60/60=1.0 m/s upward. Using 900 N directly gives 3.0 m/s and forgets that gravity also acts during the push.",
   "n": 8,
   "options": [
    "3.0 m/s upward",
    "1.0 m/s upward",
    "6.0 m/s upward",
    "1.0 m/s downward"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Apparent weight",
   "stem": "A 60 kg student stands on a scale in an elevator (g = 10 m/s²). The scale reads 600 N during segment 1, 720 N during segment 2, and 480 N during segment 3. In which segment is the elevator accelerating upward at 2.0 m/s²?",
   "correct": "Segment 2",
   "distractors": [
    "Segment 1",
    "Segment 3",
    "None; scale readings only show speed."
   ],
   "why": "Upward acceleration needs a net force ma=60×2=120 N, so the scale must read 600+120=720 N in segment 2. Reading 480 N reverses the sign, and 600 N means zero acceleration, not upward acceleration.",
   "n": 9,
   "options": [
    "None; scale readings only show speed.",
    "Segment 3",
    "Segment 2",
    "Segment 1"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Motion and net force",
   "stem": "A 0.50 kg fan cart starts from rest. Its position is recorded every 0.20 s: 0 cm, 4.0 cm, 16.0 cm, 36.0 cm. Assuming constant acceleration, what net force acts on the cart?",
   "correct": "1.0 N",
   "distractors": [
    "0.50 N",
    "2.0 N",
    "5.0 N"
   ],
   "why": "Using x=½at² at t=0.20 s gives a=2(0.040)/(0.20)²=2.0 m/s², so F=ma=0.50×2.0=1.0 N. Leaving centimeters unconverted or dropping the ½ gives the smaller or doubled force.",
   "n": 10,
   "options": [
    "2.0 N",
    "1.0 N",
    "5.0 N",
    "0.50 N"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Newton's second law",
   "stem": "A 0.60 kg cart on a frictionless track is pulled by hanging masses over a pulley. Using g = 10 m/s², predicted acceleration is m_h g/(0.60 + m_h). Measurements: 0.20 kg → 2.5 m/s²; 0.30 kg → 3.3 m/s²; 0.60 kg → 4.0 m/s². Which measurement is inconsistent with the model?",
   "correct": "0.60 kg hanging mass, 4.0 m/s²",
   "distractors": [
    "0.20 kg hanging mass, 2.5 m/s²",
    "0.30 kg hanging mass, 3.3 m/s²",
    "None; all three match the model."
   ],
   "why": "The model predicts 0.60(10)/(0.60+0.60)=5.0 m/s², not 4.0, while the other rows match within rounding. Accepting 4.0 ignores the hanging mass being accelerated or hides friction/extra mass.",
   "n": 11,
   "options": [
    "0.30 kg hanging mass, 3.3 m/s²",
    "None; all three match the model.",
    "0.20 kg hanging mass, 2.5 m/s²",
    "0.60 kg hanging mass, 4.0 m/s²"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Vertical mass capture",
   "stem": "A 4.0 kg cart rolls east at 5.0 m/s on a frictionless track and passes under a hopper that drops a 1.0 kg bag vertically into it. The bag stays in the cart. What horizontal impulse does the bag receive during the capture?",
   "correct": "4.0 N·s east",
   "distractors": [
    "20 N·s east",
    "5.0 N·s east",
    "4.0 N·s west"
   ],
   "why": "Total horizontal momentum 20 kg·m/s is conserved, so the 5.0 kg cart-plus-bag moves at 4.0 m/s east; the bag's horizontal momentum change is 1.0×4.0 = 4.0 kg·m/s east, or 4.0 N·s east. The 20 N·s option mistakes the cart's initial momentum for the bag's impulse.",
   "n": 12,
   "options": [
    "4.0 N·s east",
    "5.0 N·s east",
    "4.0 N·s west",
    "20 N·s east"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Impulse and average force",
   "stem": "A 0.50 kg ball moving at 6.0 m/s is brought to rest by a 0.10 m thick foam pad. Assuming constant deceleration, what average force does the pad exert on the ball?",
   "correct": "90 N",
   "distractors": [
    "30 N",
    "180 N",
    "15 N"
   ],
   "why": "The stopping time is t = d/v_avg = 0.10 m / 3.0 m/s = 0.033 s, so F = Δp/t = (0.50×6.0)/0.033 ≈ 90 N. The 180 N option drops the mass after finding a = v²/(2d) = 180 m/s²; 30 N comes from using v/d as acceleration.",
   "n": 13,
   "options": [
    "15 N",
    "30 N",
    "90 N",
    "180 N"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Elastic collisions",
   "stem": "A 1.0 kg cart moving east at 6.0 m/s strikes a stationary 2.0 kg cart on a frictionless track. Afterward the 1.0 kg cart moves west at 2.0 m/s and the 2.0 kg cart moves east at 4.0 m/s. Which term correctly describes the collision and what is the total kinetic energy after?",
   "correct": "elastic; 18 J",
   "distractors": [
    "inelastic; 18 J",
    "elastic; 36 J",
    "perfectly inelastic; 0 J"
   ],
   "why": "Before: p = 6.0 kg·m/s and KE = 18 J. After: p = −2.0 + 8.0 = 6.0 kg·m/s and KE = 2.0 + 16 = 18 J, so both momentum and kinetic energy are conserved: elastic. The inelastic option assumes any speed change loses kinetic energy.",
   "n": 14,
   "options": [
    "elastic; 36 J",
    "elastic; 18 J",
    "perfectly inelastic; 0 J",
    "inelastic; 18 J"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Conservation of momentum",
   "stem": "A 5.0 kg object at rest explodes into three pieces: a 2.0 kg piece moves east at 4.0 m/s, a 2.0 kg piece moves west at 1.0 m/s, and a 1.0 kg piece remains. Using conservation of momentum, what is the 1.0 kg piece's velocity?",
   "correct": "6.0 m/s west",
   "distractors": [
    "6.0 m/s east",
    "3.0 m/s west",
    "10 m/s west"
   ],
   "why": "Taking east as positive, known momentum is (2.0)(4.0) + (2.0)(−1.0) = +6.0 kg·m/s. The 1.0 kg piece must carry −6.0 kg·m/s, so it moves 6.0 m/s west. The east option ignores the negative sign of the west-moving piece.",
   "n": 15,
   "options": [
    "6.0 m/s west",
    "6.0 m/s east",
    "3.0 m/s west",
    "10 m/s west"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Force-time graphs",
   "stem": "A force-time graph for a cart shows a constant 12 N force east for 0.20 s, followed by 0 N for 0.10 s. What impulse is delivered to the cart, and what is the average force over the entire 0.30 s interval?",
   "correct": "2.4 N·s east; 8.0 N east",
   "distractors": [
    "2.4 N·s east; 12 N east",
    "3.6 N·s east; 12 N east",
    "2.4 N·s east; 4.0 N east"
   ],
   "why": "Impulse is the area under the graph: 12 N × 0.20 s = 2.4 N·s east. Average force over the full 0.30 s is impulse/time = 2.4/0.30 = 8.0 N east. The 12 N option incorrectly ignores the 0.10 s interval of zero force.",
   "n": 16,
   "options": [
    "2.4 N·s east; 4.0 N east",
    "3.6 N·s east; 12 N east",
    "2.4 N·s east; 12 N east",
    "2.4 N·s east; 8.0 N east"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Newton's third law",
   "stem": "A 45 kg student stands on a 5.0 kg skateboard at rest and pushes horizontally on a wall with an average force of 100 N for 0.20 s. By Newton's third law, the wall pushes back. What impulse does the student receive, and what speed does the student-plus-board reach?",
   "correct": "20 N·s; 0.40 m/s away from the wall",
   "distractors": [
    "20 N·s; 0.44 m/s away from the wall",
    "100 N·s; 0.40 m/s away from the wall",
    "20 N·s; 0.40 m/s toward the wall"
   ],
   "why": "The wall's reaction force acts for 0.20 s, giving impulse 100×0.20 = 20 N·s. That impulse acts on 50 kg total, so v = 20/50 = 0.40 m/s away from the wall. The 0.44 m/s option forgets the skateboard's mass.",
   "n": 17,
   "options": [
    "20 N·s; 0.40 m/s away from the wall",
    "100 N·s; 0.40 m/s away from the wall",
    "20 N·s; 0.44 m/s away from the wall",
    "20 N·s; 0.40 m/s toward the wall"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Momentum and energy",
   "stem": "A 2.0 kg object has a momentum of 12 kg·m/s directed north. What is its kinetic energy?",
   "correct": "36 J",
   "distractors": [
    "72 J",
    "12 J",
    "6 J"
   ],
   "why": "First find speed: v = p/m = 12/2.0 = 6.0 m/s. Then KE = ½mv² = ½(2.0)(6.0)² = 36 J. The 72 J option uses p²/m and omits the factor ½; 6 J is the speed, not an energy.",
   "n": 18,
   "options": [
    "6 J",
    "72 J",
    "36 J",
    "12 J"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Momentum",
   "stem": "A 0.50 kg ball is dropped from rest and falls freely for 2.0 s before hitting the ground. Taking g = 10 m/s², what is the ball's momentum just before impact?",
   "correct": "10 kg·m/s downward",
   "distractors": [
    "20 kg·m/s downward",
    "10 kg·m/s upward",
    "5.0 kg·m/s downward"
   ],
   "why": "Free-fall speed after 2.0 s is v = gt = 10×2.0 = 20 m/s downward. Momentum is p = mv = 0.50×20 = 10 kg·m/s downward. The 20 kg·m/s option reports the speed as if it were momentum.",
   "n": 19,
   "options": [
    "5.0 kg·m/s downward",
    "20 kg·m/s downward",
    "10 kg·m/s upward",
    "10 kg·m/s downward"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Vertical mass capture",
   "stem": "A cart rolls east at constant speed on a frictionless track as a bag is dropped vertically into it and sticks. If the bag is dropped from twice the height, what happens to the cart's final horizontal speed and to the bag's vertical momentum just before capture?",
   "correct": "Final horizontal speed unchanged; vertical momentum increases",
   "distractors": [
    "Final horizontal speed doubles; vertical momentum increases",
    "Final horizontal speed unchanged; vertical momentum unchanged",
    "Final horizontal speed halves; vertical momentum increases"
   ],
   "why": "Only horizontal momentum is conserved during capture; the track's normal impulse removes vertical momentum, so the bag's greater vertical speed from twice the height does not change the cart's final horizontal speed. Vertical momentum just before capture does increase.",
   "n": 20,
   "options": [
    "Final horizontal speed halves; vertical momentum increases",
    "Final horizontal speed doubles; vertical momentum increases",
    "Final horizontal speed unchanged; vertical momentum unchanged",
    "Final horizontal speed unchanged; vertical momentum increases"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Kinetic energy and momentum",
   "stem": "Cart A (2.0 kg) and Cart B (8.0 kg) have equal kinetic energy. Cart A moves at 4.0 m/s. What is Cart B's speed, and which cart has greater momentum?",
   "correct": "2.0 m/s; Cart B has greater momentum",
   "distractors": [
    "2.0 m/s; Cart A has greater momentum",
    "4.0 m/s; Cart B has greater momentum",
    "1.0 m/s; Cart B has greater momentum"
   ],
   "why": "KE_A = ½(2.0)(4.0)² = 16 J, so ½(8.0)v_B² = 16 gives v_B = 2.0 m/s. Then p_A = 8.0 kg·m/s and p_B = 16 kg·m/s, so Cart B has greater momentum. Equal kinetic energy does not mean equal momentum.",
   "n": 21,
   "options": [
    "2.0 m/s; Cart A has greater momentum",
    "4.0 m/s; Cart B has greater momentum",
    "2.0 m/s; Cart B has greater momentum",
    "1.0 m/s; Cart B has greater momentum"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Recoil",
   "stem": "An 80 kg astronaut at rest in space throws a 4.0 kg tool east at 10 m/s. What is the astronaut's recoil speed, and which object has more kinetic energy?",
   "correct": "0.50 m/s west; the tool has more kinetic energy",
   "distractors": [
    "0.50 m/s west; the astronaut has more kinetic energy",
    "2.0 m/s west; the tool has more kinetic energy",
    "0.50 m/s east; the tool has more kinetic energy"
   ],
   "why": "Conservation of momentum gives p_tool = 4.0×10 = 40 kg·m/s east, so the 80 kg astronaut recoils at 40/80 = 0.50 m/s west. KE_tool = 200 J while KE_astronaut = 10 J, so the lighter, faster tool has much more kinetic energy.",
   "n": 22,
   "options": [
    "0.50 m/s west; the astronaut has more kinetic energy",
    "2.0 m/s west; the tool has more kinetic energy",
    "0.50 m/s east; the tool has more kinetic energy",
    "0.50 m/s west; the tool has more kinetic energy"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Vertical mass capture",
   "stem": "A 0.20 kg ball is dropped from rest from a height of 0.80 m and lands in a 1.8 kg cart moving east at 3.0 m/s on a frictionless track. Taking g = 10 m/s², what is the cart's speed just after the ball lands in it?",
   "correct": "2.7 m/s east",
   "distractors": [
    "2.7 m/s west",
    "1.5 m/s east",
    "3.0 m/s east"
   ],
   "why": "Horizontal momentum is conserved: 1.8 × 3.0 = 2.0v, so v = 2.7 m/s east. The ball's 4 m/s downward speed is vertical and is absorbed by the track, so it does not enter the horizontal calculation.",
   "n": 23,
   "options": [
    "2.7 m/s east",
    "2.7 m/s west",
    "3.0 m/s east",
    "1.5 m/s east"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Impulse and stopping force",
   "stem": "A 0.20 kg ball dropped from rest falls 0.80 m before landing in a cart. The cart brings the ball to rest vertically in 0.10 s; take g = 10 m/s². What average upward force does the cart exert on the ball during that stop?",
   "correct": "10 N upward",
   "distractors": [
    "8 N upward",
    "2 N upward",
    "10 N downward"
   ],
   "why": "The ball's downward speed is 4 m/s, so the net upward force needed is mΔv/t = 8 N; the cart must also support the 2 N weight, giving 10 N upward. Choosing 8 N forgets gravity, while 2 N treats the ball as only resting.",
   "n": 24,
   "options": [
    "10 N upward",
    "8 N upward",
    "2 N upward",
    "10 N downward"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Energy loss in capture",
   "stem": "A 1.5 kg cart moves east at 4.0 m/s on a frictionless track. A 0.50 kg bag is dropped vertically into it and stays. Considering only horizontal motion, what fraction of the initial horizontal kinetic energy is lost?",
   "correct": "25%",
   "distractors": [
    "33%",
    "50%",
    "75%"
   ],
   "why": "Initial horizontal kinetic energy is 12 J; after capture the 2.0 kg system moves at 3.0 m/s with 9 J, so 3 J (25%) is lost to internal energy. Using the bag's mass ratio instead of the energy ratio gives the 33% distractor.",
   "n": 25,
   "options": [
    "33%",
    "75%",
    "50%",
    "25%"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Momentum change",
   "stem": "A 6.0 kg cart moving east at 4.0 m/s catches a 2.0 kg bag dropped vertically, then the loaded cart is brought to rest in 0.50 s. What average force stops the cart and bag?",
   "correct": "48 N west",
   "distractors": [
    "36 N west",
    "24 N west",
    "64 N west"
   ],
   "why": "The capture leaves 24 kg·m/s of eastward momentum, so stopping in 0.50 s requires 48 N west. Using only the cart's mass after capture gives 36 N, and mishandling the loaded mass or time gives the other distractors.",
   "n": 26,
   "options": [
    "36 N west",
    "24 N west",
    "64 N west",
    "48 N west"
   ],
   "answer": "D"
  },
  {
   "course": "Physics",
   "unit": "Momentum conservation",
   "stem": "A ball dropped vertically lands in a cart on a level, frictionless track and stays there. During the brief capture, the ball's downward momentum becomes zero. Which statement best explains why the vertical momentum of the cart–ball system is not conserved?",
   "correct": "The track exerts an upward external impulse on the cart–ball system.",
   "distractors": [
    "The cart's horizontal momentum cancels the ball's vertical momentum.",
    "The ball's vertical momentum is converted into the cart's kinetic energy.",
    "Momentum is conserved only when colliding objects have equal masses."
   ],
   "why": "The track's normal force is an external upward impulse during the capture, removing the downward momentum. Horizontal momentum is conserved because no external horizontal force acts; the other choices confuse perpendicular components, energy, or mass.",
   "n": 27,
   "options": [
    "The ball's vertical momentum is converted into the cart's kinetic energy.",
    "The track exerts an upward external impulse on the cart–ball system.",
    "Momentum is conserved only when colliding objects have equal masses.",
    "The cart's horizontal momentum cancels the ball's vertical momentum."
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Elastic collisions",
   "stem": "A 2.0 kg cart moving east at 3.0 m/s collides with a 1.0 kg cart moving west at 3.0 m/s on a frictionless track. Afterward the 2.0 kg cart moves west at 1.0 m/s. What is the 1.0 kg cart's velocity, and is the collision elastic?",
   "correct": "5.0 m/s east; elastic",
   "distractors": [
    "5.0 m/s east; inelastic",
    "1.0 m/s east; elastic",
    "7.0 m/s east; inelastic"
   ],
   "why": "Conservation of momentum gives +3 kg·m/s before, and the 2.0 kg cart has −2 kg·m/s after, so the 1.0 kg cart must have +5 kg·m/s, or 5.0 m/s east. Kinetic energy is 13.5 J before and after, so the collision is elastic.",
   "n": 28,
   "options": [
    "5.0 m/s east; elastic",
    "1.0 m/s east; elastic",
    "7.0 m/s east; inelastic",
    "5.0 m/s east; inelastic"
   ],
   "answer": "A"
  },
  {
   "course": "Physics",
   "unit": "Inelastic collisions",
   "stem": "A 2.0 kg cart moving east at 6.0 m/s collides with a stationary 4.0 kg cart and the two stick together. What are their shared speed and the magnitude of the impulse delivered to the 4.0 kg cart?",
   "correct": "2.0 m/s; 8.0 N·s",
   "distractors": [
    "2.0 m/s; 12 N·s",
    "3.0 m/s; 12 N·s",
    "4.0 m/s; 16 N·s"
   ],
   "why": "Momentum conservation gives (2.0)(6.0) = 6.0v, so v = 2.0 m/s; the stationary 4.0 kg cart gains 8.0 kg·m/s, equal to an 8.0 N·s impulse. The 12 N·s distractor is the incoming cart's full momentum, not the portion transferred.",
   "n": 29,
   "options": [
    "2.0 m/s; 12 N·s",
    "2.0 m/s; 8.0 N·s",
    "4.0 m/s; 16 N·s",
    "3.0 m/s; 12 N·s"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Momentum units and signs",
   "stem": "A 250 g ball moves east at 72 km/h while a 0.50 kg ball moves west at 10 m/s. Taking east as positive, what is the total momentum of the two-ball system?",
   "correct": "0 kg·m/s",
   "distractors": [
    "10 kg·m/s east",
    "5.0 kg·m/s west",
    "2.5 kg·m/s east"
   ],
   "why": "Converting gives 0.25 kg × 20 m/s = +5.0 kg·m/s east and 0.50 kg × 10 m/s = −5.0 kg·m/s west, which cancel to zero. Forgetting the gram conversion or the west sign gives the nonzero distractors.",
   "n": 30,
   "options": [
    "5.0 kg·m/s west",
    "0 kg·m/s",
    "10 kg·m/s east",
    "2.5 kg·m/s east"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Vertical mass capture",
   "stem": "Cart X (2.0 kg) moves east at 4.0 m/s and catches a 2.0 kg bag dropped vertically. Cart Y (3.0 kg) moves east at 3.0 m/s and catches a 1.0 kg bag dropped vertically. Which loaded cart moves faster just after capture, and at what speed?",
   "correct": "Cart Y, at 2.25 m/s",
   "distractors": [
    "Cart X, at 2.0 m/s",
    "Cart Y, at 2.4 m/s",
    "Cart X, at 1.0 m/s"
   ],
   "why": "Cart X ends at 8.0/4.0 = 2.0 m/s; Cart Y ends at 9.0/4.0 = 2.25 m/s, so Y is faster. Comparing initial speeds alone wrongly favors X.",
   "n": 31,
   "options": [
    "Cart Y, at 2.4 m/s",
    "Cart X, at 1.0 m/s",
    "Cart Y, at 2.25 m/s",
    "Cart X, at 2.0 m/s"
   ],
   "answer": "C"
  },
  {
   "course": "Physics",
   "unit": "Newton's laws",
   "stem": "A 5.0 kg object on a frictionless surface is acted on by a 12 N force directed east and a 9 N force directed north. What is the magnitude of the object's acceleration?",
   "correct": "3.0 m/s²",
   "distractors": [
    "4.2 m/s²",
    "2.4 m/s²",
    "1.8 m/s²"
   ],
   "why": "The perpendicular forces combine by the Pythagorean theorem to 15 N, not 21 N, so a = F/m = 15/5.0 = 3.0 m/s². Adding the forces arithmetically gives 4.2 m/s², while using only one component gives the smaller distractors.",
   "n": 32,
   "options": [
    "2.4 m/s²",
    "3.0 m/s²",
    "1.8 m/s²",
    "4.2 m/s²"
   ],
   "answer": "B"
  },
  {
   "course": "Physics",
   "unit": "Momentum comparison",
   "stem": "A 1,200 kg car travels east at 72 km/h. A 4,000 kg truck travels east at 15 m/s. Which has greater momentum, and by how much?",
   "correct": "The truck, by 36,000 kg·m/s",
   "distractors": [
    "The car, by 24,000 kg·m/s",
    "The truck, by 60,000 kg·m/s",
    "The car, by 12,000 kg·m/s"
   ],
   "why": "Converting 72 km/h to 20 m/s gives the car 24,000 kg·m/s, while the truck has 60,000 kg·m/s; the truck's is larger by 36,000 kg·m/s. Reporting 60,000 kg·m/s gives the truck's total, not the difference.",
   "n": 33,
   "options": [
    "The truck, by 36,000 kg·m/s",
    "The car, by 12,000 kg·m/s",
    "The truck, by 60,000 kg·m/s",
    "The car, by 24,000 kg·m/s"
   ],
   "answer": "A"
  }
 ],
 "sets": [
  {
   "set": 3,
   "generated": "2026-12-14",
   "questions": [
    {
     "n": 1,
     "course": "Physics",
     "unit": "Time doubles",
     "stem": "A crash's stopping time doubles while the momentum change stays the same. What happens to the average force?",
     "options": [
      "It quarters, because force and time trade off",
      "It halves, because force and time trade off",
      "It doubles, because force and time trade off",
      "It stays the same, because momentum is conserved"
     ],
     "answer": "B",
     "why": "Impulse equals force times time, so doubling the time for the same momentum change halves the average force.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Time cut to a third",
     "stem": "The stopping time is cut to one third, same momentum change. What happens to the average force?",
     "options": [
      "It becomes one third, because time is smaller",
      "It triples, because the time is one third",
      "It drops, because the time is one third",
      "It stays the same, because the momentum is fixed"
     ],
     "answer": "B",
     "why": "With the product F × Δt fixed, cutting the time to a third multiplies the average force by three.",
     "option_words": [
      9,
      8,
      8,
      8
     ]
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Mass doubles",
     "stem": "Mass doubles and velocity stays the same. What happens to momentum?",
     "options": [
      "It halves, because mass is inversely related here",
      "It stays the same, because velocity has not changed",
      "It quadruples, because mass is squared in momentum",
      "It doubles, because momentum is mass times velocity"
     ],
     "answer": "D",
     "why": "Momentum is linear in mass, so doubling the mass at fixed velocity doubles the momentum.",
     "option_words": [
      9,
      8,
      8,
      8
     ]
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Speed doubles",
     "stem": "Speed doubles while mass stays fixed. What happens to momentum?",
     "options": [
      "It doubles, because mass times velocity goes up",
      "It stays the same, because the mass is unchanged",
      "It halves, because the time between impacts halves",
      "It quadruples, because momentum uses speed squared"
     ],
     "answer": "A",
     "why": "p = mv is linear in velocity, so doubling v doubles p, though kinetic energy would quadruple.",
     "option_words": [
      7,
      9,
      8,
      8
     ]
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Force doubles",
     "stem": "Net force doubles on the same mass. What happens to acceleration?",
     "options": [
      "It stays the same, because mass has not changed",
      "It quadruples, because force is squared in the law",
      "It halves, because acceleration is proportional to mass",
      "It doubles, because acceleration is proportional to force"
     ],
     "answer": "D",
     "why": "Newton's second law says a = F/m, so at fixed mass doubling the net force doubles the acceleration.",
     "option_words": [
      8,
      8,
      9,
      9
     ]
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Mass doubles at same force",
     "stem": "Mass doubles while the net force stays the same. Acceleration?",
     "options": [
      "It halves, because acceleration is inversely proportional to mass",
      "It quarters, because mass is squared in the law",
      "It doubles, because acceleration is inversely proportional to mass",
      "It stays the same, because the force has not changed"
     ],
     "answer": "A",
     "why": "a = F/m, so doubling m at fixed force halves the acceleration, which is the inverse proportionality.",
     "option_words": [
      9,
      9,
      10,
      9
     ]
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Same impulse, double mass",
     "stem": "The same impulse acts on double the mass. What happens to the velocity change?",
     "options": [
      "It quarters, because impulse is squared over mass",
      "It halves, because change in velocity is impulse over mass",
      "It doubles, because change in velocity is impulse over mass",
      "It stays the same, because the impulse has not changed"
     ],
     "answer": "B",
     "why": "Δv = J/m, so the same impulse spread over twice the mass produces half the velocity change.",
     "option_words": [
      10,
      10,
      10,
      8
     ]
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Time halves at same impulse",
     "stem": "Contact time halves while the impulse stays the same. Average force?",
     "options": [
      "It quarters, because the time is squared in force",
      "It stays the same, because the impulse has not changed",
      "It halves, because force is impulse over a shorter time",
      "It doubles, because force is impulse over a shorter time"
     ],
     "answer": "D",
     "why": "F = J/Δt, so halving the time for the same impulse doubles the average force on the object.",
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
     "unit": "Rebound vs stop",
     "stem": "A ball stops on a wall. It rebounds instead at the same speed. Change in momentum?",
     "options": [
      "It stays the same, because the speed is unchanged",
      "It quadruples, because the speed is squared here",
      "It halves, because the ball just stops on the wall",
      "It doubles, because the velocity reverses and adds"
     ],
     "answer": "D",
     "why": "Stopping changes v from +v to 0; rebounding changes it from +v to −v, which is twice the change.",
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
     "unit": "Airbag removed",
     "stem": "An airbag is removed from a car. Same crash, what happens to the force?",
     "options": [
      "It stays the same, because the momentum change is unchanged",
      "It halves, because the car stops in less time",
      "It rises, because the stopping time becomes much shorter",
      "It falls, because the stopping time becomes much shorter"
     ],
     "answer": "C",
     "why": "Without the airbag the occupant stops against a rigid surface in far less time, so the average force rises sharply.",
     "option_words": [
      9,
      9,
      10,
      9
     ]
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Crumple zone removed",
     "stem": "A crumple zone is replaced by a rigid front end. Peak force?",
     "options": [
      "It rises, because the stopping time gets shorter",
      "It stays the same, because the momentum change the same",
      "It halves, because the crumple distance is zero now",
      "It falls, because the stopping time gets shorter"
     ],
     "answer": "A",
     "why": "A rigid front end ends the collision almost instantly, so the same momentum change produces a much larger peak force.",
     "option_words": [
      8,
      10,
      8,
      9
     ]
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Foam added",
     "stem": "Foam is added to a helmet liner. Peak force on the head?",
     "options": [
      "It stays the same, because the impulse is fixed",
      "It doubles, because the foam halves the impact time",
      "It falls, because the foam lengthens the impact time",
      "It rises, because the foam lengthens the impact time"
     ],
     "answer": "C",
     "why": "The head still loses the same momentum, but the foam spreads that change over more time, so the peak force is smaller.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Friction removed",
     "stem": "Friction is removed from the lab track. What happens to total momentum?",
     "options": [
      "It stays the same, because friction never affected momentum",
      "It is conserved better, because the external force drops",
      "It is lost faster, because the external force drops off",
      "It doubles, because the carts can slide without stopping"
     ],
     "answer": "B",
     "why": "Conservation is exact when the net outside force is zero, so removing friction brings the trial closer to it.",
     "option_words": [
      9,
      10,
      9,
      9
     ]
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "No net external force",
     "stem": "No net external force acts on a system. Total momentum is...",
     "options": [
      "Conserved, because no outside force changes it",
      "Zero, because every action has a mirror opposite",
      "Doubled, because the objects push on one another",
      "Lost, because the objects collide and slow down"
     ],
     "answer": "A",
     "why": "That is the conservation condition: internal forces cancel in pairs, so only an outside force can change total momentum.",
     "option_words": [
      8,
      7,
      8,
      8
     ]
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Car speed doubles",
     "stem": "A car doubles its speed. What happens to its momentum?",
     "options": [
      "It stays the same, because the mass has not changed",
      "It halves, because the stopping time also doubles",
      "It quadruples, because momentum depends on velocity squared",
      "It doubles, because momentum is proportional to velocity"
     ],
     "answer": "D",
     "why": "p = mv is linear in v, so doubling the speed doubles momentum; kinetic energy is the quantity that quadruples.",
     "option_words": [
      8,
      10,
      8,
      8
     ]
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Rebound impulse",
     "stem": "A ball rebounds off a wall instead of sticking. The impulse on the wall...",
     "options": [
      "Is zero, because the wall itself does not move",
      "Is larger, because the velocity reverses its direction",
      "Is the same, because the speed is unchanged both ways",
      "Is smaller, because the ball ends at rest instead"
     ],
     "answer": "B",
     "why": "A rebound reverses the velocity, so the change in momentum is larger than for a ball that simply stops.",
     "option_words": [
      9,
      10,
      9,
      8
     ]
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Half the time",
     "stem": "The same momentum change happens in half the time. Average force?",
     "options": [
      "It stays the same, because the momentum change is fixed",
      "It halves, because force is change in momentum over time",
      "It doubles, because force is change in momentum over time",
      "It quarters, because the time is halved in the formula"
     ],
     "answer": "C",
     "why": "F = Δp/Δt, so the same momentum change delivered in half the time requires twice the average force.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Force doubles, time fixed",
     "stem": "If the force doubles while the contact time is unchanged, the impulse...",
     "options": [
      "It doubles, because impulse is force times time",
      "It stays the same, because the time has not changed",
      "It quadruples, because force is squared in impulse",
      "It halves, because impulse is force times time"
     ],
     "answer": "A",
     "why": "Impulse is force multiplied by time, so at fixed time doubling the force doubles the impulse delivered.",
     "option_words": [
      8,
      8,
      10,
      8
     ]
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Mass doubles, same stop",
     "stem": "The ball's mass doubles, same speed and same stopping time. Average force?",
     "options": [
      "It quarters, because mass is squared in the formula",
      "It stays the same, because stopping time is unchanged",
      "It doubles, because the momentum change has doubled",
      "It halves, because the momentum change has doubled"
     ],
     "answer": "C",
     "why": "Twice the mass at the same speed needs twice the momentum change in the same time, so the average force doubles.",
     "option_words": [
      8,
      9,
      8,
      9
     ]
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Trial loses momentum",
     "stem": "In a real trial the carts lose a little momentum. Best explanation?",
     "options": [
      "External forces such as friction, plus measurement error",
      "The carts lost mass during the collision with each other",
      "Momentum is only conserved for perfectly elastic collisions",
      "The law of conservation is simply wrong in this case"
     ],
     "answer": "A",
     "why": "Small losses come from friction and timing error, which is the explanation the excelling band expects.",
     "option_words": [
      10,
      10,
      8,
      8
     ]
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Stick together",
     "stem": "Two carts stick together after colliding. Their combined speed is...",
     "options": [
      "Greater than the fastest cart's speed before impact",
      "Equal to the fastest cart's speed before impact",
      "Less than the faster cart's speed before impact",
      "Zero, because the collision cancels momentum entirely"
     ],
     "answer": "C",
     "why": "The total momentum is now shared by a larger combined mass, so the final speed must be lower than the fastest input.",
     "option_words": [
      8,
      8,
      8,
      7
     ]
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Heavier at same speed",
     "stem": "A heavier ball hits at the same speed. Momentum before the collision?",
     "options": [
      "It is larger, because momentum scales with mass",
      "It is the same, because the speed has not changed",
      "It quadruples, because mass is squared in momentum",
      "It is smaller, because heavier objects move more slowly"
     ],
     "answer": "A",
     "why": "At the same velocity, the heavier ball carries more momentum because p = mv is proportional to mass.",
     "option_words": [
      10,
      8,
      9,
      8
     ]
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Seatbelt removed",
     "stem": "The seatbelt is removed from the crash test. Occupant's stopping time...",
     "options": [
      "Longer, so the average force on the body falls",
      "Shorter, so the average force on the body falls",
      "Shorter, so the average force on the body rises",
      "Longer, so the average force on the body rises"
     ],
     "answer": "C",
     "why": "Without the belt the occupant stops against the hard interior almost at once, so the force on the body rises.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Stiffer material",
     "stem": "A stiffer material replaces foam in the pad. Stopping time and force?",
     "options": [
      "Time longer, so force rises above the target",
      "Time shorter, so force rises above the target",
      "Time longer, so force falls below the target",
      "Time shorter, so force falls below the target"
     ],
     "answer": "B",
     "why": "Stiffer material deforms less, so the stop takes less time and the same momentum change produces a larger force.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Zero net force",
     "stem": "If the net force on a moving object is zero, its velocity...",
     "options": [
      "Decreases, because friction always acts on it",
      "Becomes zero, because no net force acts",
      "Stays constant, because acceleration is zero",
      "Increases, because forces always change motion"
     ],
     "answer": "C",
     "why": "Zero net force means zero acceleration, which is dynamic equilibrium: the object keeps its constant velocity.",
     "option_words": [
      6,
      7,
      6,
      7
     ]
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Both double",
     "stem": "Doubling the net force and doubling the mass at once gives...",
     "options": [
      "Half the acceleration, because the mass doubled here",
      "Four times the acceleration, because both squared here",
      "Double the acceleration, because force doubled first",
      "The same acceleration, because both doubled together"
     ],
     "answer": "D",
     "why": "a = F/m, so doubling both leaves the ratio unchanged and the acceleration is the same as before.",
     "option_words": [
      7,
      7,
      8,
      8
     ]
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Kinetic energy",
     "stem": "A moving object has double the speed but same mass. Kinetic energy?",
     "options": [
      "Halves, because the time to stop becomes shorter now",
      "Quadruples, because kinetic energy uses velocity squared",
      "Doubles, because kinetic energy scales with velocity",
      "Stays the same, because the mass has not changed"
     ],
     "answer": "B",
     "why": "KE = ½mv², so doubling v multiplies kinetic energy by four, while momentum only doubles.",
     "option_words": [
      7,
      9,
      7,
      9
     ]
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Cart slows on floor",
     "stem": "A rolling cart stops on the floor. Why does the total momentum fall?",
     "options": [
      "Friction is an external force acting on the cart",
      "Momentum is never conserved when objects collide hard",
      "The floor's momentum cancels the cart's momentum completely",
      "The cart's mass is lost as it slows down"
     ],
     "answer": "A",
     "why": "Friction from the floor is an outside force on the cart, so the system is not closed and its momentum changes.",
     "option_words": [
      8,
      9,
      8,
      9
     ]
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Egg drop fix",
     "stem": "Which change would reduce the force on a falling egg most?",
     "options": [
      "Less crush distance, so the stopping time decreases",
      "More crush distance, so the stopping time increases",
      "A stiffer surface, so the collision ends more quickly",
      "Less padding, so the egg stops sooner in the drop"
     ],
     "answer": "B",
     "why": "More crush distance means a longer stopping time, and F = Δp/Δt gives a smaller average force.",
     "option_words": [
      8,
      8,
      9,
      10
     ]
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Equal and opposite",
     "stem": "Two equal carts approach at +2 and −2 m/s and stick. Total momentum?",
     "options": [
      "Two, so the pair moves at 1 m/s forward",
      "Four, so the pair moves at 2 m/s forward",
      "Eight, so the pair moves at 4 m/s forward",
      "Zero, so the combined pair stays at rest"
     ],
     "answer": "D",
     "why": "The momenta cancel to zero before the collision, so the stuck-together pair must also have zero momentum.",
     "option_words": [
      9,
      8,
      9,
      9
     ]
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Impulse doubled",
     "stem": "The impulse delivered to a ball is doubled. What happens to its Δv?",
     "options": [
      "Halves, because velocity change is impulse over mass",
      "Stays the same, because mass is unchanged of course",
      "Doubles, because velocity change is impulse over mass",
      "Quadruples, because impulse is squared over mass"
     ],
     "answer": "C",
     "why": "Δv = J/m, so doubling the impulse at the same mass doubles the change in velocity.",
     "option_words": [
      8,
      9,
      8,
      7
     ]
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Mass halved at same impulse",
     "stem": "A ball's mass is halved, same impulse delivered. Its velocity change?",
     "options": [
      "Quadruples, because mass entered the formula squared",
      "Halves, because velocity change is impulse over mass",
      "Stays the same, because impulse is unchanged either way",
      "Doubles, because velocity change is impulse over mass"
     ],
     "answer": "D",
     "why": "Δv = J/m, so halving the mass while delivering the same impulse doubles the velocity change.",
     "option_words": [
      8,
      9,
      7,
      8
     ]
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Bent knees",
     "stem": "Why does bending your knees soften a landing?",
     "options": [
      "It lengthens the stopping time, lowering average force",
      "It increases the impulse so the force spreads out",
      "It shortens the stopping time, lowering average force",
      "It reduces your momentum before the feet touch"
     ],
     "answer": "A",
     "why": "The landing still removes the same momentum; bending the knees spreads that change over more time.",
     "option_words": [
      8,
      8,
      8,
      9
     ]
    }
   ]
  },
  {
   "set": 4,
   "generated": "2026-12-21",
   "questions": [
    {
     "n": 1,
     "course": "Physics",
     "unit": "Momentum: multi-step",
     "stem": "A 1,200 kg car accelerates from rest to 25 m/s in 20 s. What is its final momentum?",
     "options": [
      "1,500 kg·m/s forward",
      "48,000 kg·m/s forward",
      "30,000 kg·m/s forward",
      "60,000 kg·m/s forward"
     ],
     "answer": "C",
     "why": "Momentum is p = mv = 1,200 kg × 25 m/s = 30,000 kg·m/s, in the direction of motion."
    },
    {
     "n": 2,
     "course": "Physics",
     "unit": "Impulse: force-time graph",
     "stem": "A force-time graph shows a constant 40 N acting on a cart for 0.5 s. What impulse does the cart receive?",
     "options": [
      "20 N·s",
      "80 N·s",
      "8.0 N·s",
      "2.0 N·s"
     ],
     "answer": "A",
     "why": "Impulse is the area under a force-time graph: J = FΔt = 40 N × 0.5 s = 20 N·s."
    },
    {
     "n": 3,
     "course": "Physics",
     "unit": "Rebound: sign change",
     "stem": "A 0.2 kg ball hits a wall at 6 m/s and rebounds at 4 m/s. Taking toward the wall as positive, what is its change in momentum?",
     "options": [
      "−0.4 kg·m/s",
      "+2.0 kg·m/s",
      "−1.6 kg·m/s",
      "−2.0 kg·m/s"
     ],
     "answer": "D",
     "why": "p_i = 0.2 × 6 = +1.2 and p_f = 0.2 × (−4) = −0.8, so Δp = −0.8 − 1.2 = −2.0 kg·m/s."
    },
    {
     "n": 4,
     "course": "Physics",
     "unit": "Impulse: average force",
     "stem": "A 65 kg passenger at 14 m/s stops in 0.10 s during a crash. What average force acts on the passenger?",
     "options": [
      "9,100 N",
      "12,000 N",
      "6,500 N",
      "910 N"
     ],
     "answer": "A",
     "why": "F = mΔv/Δt = 65 × 14 / 0.10 = 9,100 N."
    },
    {
     "n": 5,
     "course": "Physics",
     "unit": "Conservation: two moving carts",
     "stem": "A 3 kg cart at 4 m/s east hits a 5 kg cart at 1 m/s west. What is their combined momentum before the collision, taking east as positive?",
     "options": [
      "7 kg·m/s east",
      "17 kg·m/s east",
      "1 kg·m/s east",
      "5 kg·m/s east"
     ],
     "answer": "A",
     "why": "p = 3(4) + 5(−1) = 12 − 5 = 7 kg·m/s, still positive, so east."
    },
    {
     "n": 6,
     "course": "Physics",
     "unit": "Conservation: two moving carts",
     "stem": "The 3 kg cart at 4 m/s east and 5 kg cart at 1 m/s west lock together after colliding. What is their shared velocity, east positive?",
     "options": [
      "2.5 m/s west",
      "1.25 m/s east",
      "0.5 m/s east",
      "0.875 m/s east"
     ],
     "answer": "D",
     "why": "Total p = 7 kg·m/s east and total mass is 8 kg, so v = 7/8 = 0.875 m/s east."
    },
    {
     "n": 7,
     "course": "Physics",
     "unit": "Impulse: two-stage",
     "stem": "A 2 kg object starts from rest and a constant 10 N force acts on it for 3 s. What is its final speed?",
     "options": [
      "15 m/s",
      "60 m/s",
      "6.7 m/s",
      "30 m/s"
     ],
     "answer": "A",
     "why": "J = FΔt = 10 × 3 = 30 N·s, so Δv = J/m = 30/2 = 15 m/s."
    },
    {
     "n": 8,
     "course": "Physics",
     "unit": "Momentum: kinetic energy link",
     "stem": "Two identical balls move at 3 m/s and 6 m/s. How many times larger is the faster ball's momentum?",
     "options": [
      "Fifty percent larger",
      "Four times larger",
      "Two times larger",
      "Six times larger"
     ],
     "answer": "C",
     "why": "Momentum is linear in speed (p = mv), so doubling speed doubles p; kinetic energy would quadruple."
    },
    {
     "n": 9,
     "course": "Physics",
     "unit": "Impulse: crumple zone",
     "stem": "A car's crumple zone extends the crash contact time from 0.02 s to 0.10 s. For the same momentum change, the average force becomes:",
     "options": [
      "The same size",
      "One fifth as large",
      "Five times as large",
      "Twice as large"
     ],
     "answer": "B",
     "why": "F = Δp/Δt: the momentum change is fixed, so multiplying time by 5 divides force by 5."
    },
    {
     "n": 10,
     "course": "Physics",
     "unit": "Newton's second law: data",
     "stem": "A net force of 18 N acts on a 6 kg box from rest for 2 s. What is the box's speed after the 2 s?",
     "options": [
      "3 m/s",
      "12 m/s",
      "6 m/s",
      "36 m/s"
     ],
     "answer": "C",
     "why": "a = F/m = 18/6 = 3 m/s², then v = at = 3 × 2 = 6 m/s."
    },
    {
     "n": 11,
     "course": "Physics",
     "unit": "Elastic: kinetic energy",
     "stem": "A 2 kg cart at 3 m/s hits a stationary 2 kg cart and bounces straight back at 3 m/s while the other moves off at 3 m/s. Which statement is true?",
     "options": [
      "Both momentum and kinetic energy are conserved",
      "Neither momentum nor kinetic energy conserved",
      "Kinetic energy conserved, momentum lost",
      "Momentum conserved, kinetic energy lost"
     ],
     "answer": "A",
     "why": "Equal masses swapping velocities keeps total p = 6 kg·m/s and total KE = 9 J, so the collision is elastic."
    },
    {
     "n": 12,
     "course": "Physics",
     "unit": "Impulse: minimum time",
     "stem": "A 0.25 kg ball travels at 12 m/s and must be stopped with a force no larger than 60 N. What is the minimum stopping time?",
     "options": [
      "0.10 s",
      "0.050 s",
      "0.50 s",
      "0.005 s"
     ],
     "answer": "B",
     "why": "Δp = 0.25 × 12 = 3.0 kg·m/s; t = Δp/F = 3.0/60 = 0.050 s."
    },
    {
     "n": 13,
     "course": "Physics",
     "unit": "Conservation: recoil",
     "stem": "A 5 kg rifle fires a 0.025 kg bullet at 400 m/s. What is the rifle's recoil speed?",
     "options": [
      "0.2 m/s",
      "10 m/s",
      "4.0 m/s",
      "2.0 m/s"
     ],
     "answer": "D",
     "why": "m_b v_b = m_r v_r gives 0.025 × 400 = 10 kg·m/s, so v_r = 10/5 = 2.0 m/s backward."
    },
    {
     "n": 14,
     "course": "Physics",
     "unit": "Impulse: graph reading",
     "stem": "A force-time graph for a kick is a triangle rising from 0 N to a peak of 200 N over 0.02 s and falling back to 0 N. What impulse is delivered?",
     "options": [
      "4.0 N·s",
      "0.50 N·s",
      "2.0 N·s",
      "1.0 N·s"
     ],
     "answer": "C",
     "why": "Area of a triangle = ½ × base × height = ½ × 0.02 s × 200 N = 2.0 N·s."
    },
    {
     "n": 15,
     "course": "Physics",
     "unit": "Impulse: rebound vs stop",
     "stem": "A 0.5 kg ball arrives at a wall at 8 m/s. Compared with catching it dead, how much extra impulse does rebounding at 8 m/s require?",
     "options": [
      "No extra impulse",
      "4.0 N·s more",
      "8.0 N·s more",
      "2.0 N·s more"
     ],
     "answer": "B",
     "why": "Stopping needs 0.5 × 8 = 4.0 N·s; rebounding needs 0.5 × 16 = 8.0 N·s, so the rebound adds 4.0 N·s."
    },
    {
     "n": 16,
     "course": "Physics",
     "unit": "Newton's third law: pair",
     "stem": "A book rests on a table. Which pair is the Newton's third-law action-reaction pair?",
     "options": [
      "Table pushes up on book; table pushes down on floor",
      "Earth pulls book down; table pushes book up",
      "Book pushes down on table; Earth pulls book down",
      "Book pushes down on table; table pushes up on book"
     ],
     "answer": "D",
     "why": "Third-law pairs are the same interaction on two different objects, so it is the book-table contact pair."
    },
    {
     "n": 17,
     "course": "Physics",
     "unit": "Conservation: data table",
     "stem": "Before a collision the system's momentum is +12 kg·m/s; after it is +12 kg·m/s. Which conclusion is best supported?",
     "options": [
      "The collision is perfectly inelastic",
      "Total momentum is conserved in the collision",
      "Kinetic energy is also conserved",
      "The system's total mass must have decreased"
     ],
     "answer": "B",
     "why": "Equal total momentum before and after supports conservation of momentum; it says nothing about kinetic energy."
    },
    {
     "n": 18,
     "course": "Physics",
     "unit": "Impulse: stiffer padding",
     "stem": "A pad is replaced by a stiffer material that shortens the stopping time from 0.08 s to 0.04 s. For the same impact, the average force:",
     "options": [
      "Halves",
      "Doubles",
      "Quadruples",
      "Stays the same"
     ],
     "answer": "B",
     "why": "F = Δp/Δt, so cutting the time in half doubles the average force."
    },
    {
     "n": 19,
     "course": "Physics",
     "unit": "Momentum: unit analysis",
     "stem": "A calculation gives an impulse of 25 N·s. Which quantity is that equivalent to?",
     "options": [
      "25 N/m",
      "25 kg·m/s²",
      "25 kg·m/s",
      "25 J"
     ],
     "answer": "C",
     "why": "1 N·s = 1 kg·m/s² × s = 1 kg·m/s, so an impulse in N·s equals a change in momentum."
    },
    {
     "n": 20,
     "course": "Physics",
     "unit": "Conservation: stick together",
     "stem": "A 1 kg cart at 3 m/s hits a 2 kg cart at rest and they stick together. What is their final speed?",
     "options": [
      "1.5 m/s",
      "2.0 m/s",
      "0.5 m/s",
      "1.0 m/s"
     ],
     "answer": "D",
     "why": "p = 1 × 3 = 3 kg·m/s; total mass 3 kg; v = 3/3 = 1.0 m/s."
    },
    {
     "n": 21,
     "course": "Physics",
     "unit": "Momentum: zero net force",
     "stem": "A moving cart feels a net external force of zero for 5 s. What happens to its momentum and velocity?",
     "options": [
      "Both decrease steadily",
      "Both increase steadily",
      "Momentum stays constant",
      "Both stay constant"
     ],
     "answer": "D",
     "why": "Zero net external force means no impulse, so p = mv and v stay constant."
    },
    {
     "n": 22,
     "course": "Physics",
     "unit": "Impulse: airbag force",
     "stem": "A 1,000 kg car at 20 m/s crashes and its airbag stops the driver in 0.40 s. What average force does the driver experience?",
     "options": [
      "5,000 N",
      "20,000 N",
      "50,000 N",
      "200,000 N"
     ],
     "answer": "C",
     "why": "F = mΔv/Δt = 1,000 × 20 / 0.40 = 50,000 N."
    },
    {
     "n": 23,
     "course": "Physics",
     "unit": "Newton's second law: combined change",
     "stem": "The net force on a cart is tripled while its mass is also tripled. What happens to its acceleration?",
     "options": [
      "It becomes nine times larger",
      "It triples",
      "It stays the same",
      "It becomes one third"
     ],
     "answer": "C",
     "why": "a = F/m; multiplying both numerator and denominator by 3 leaves a unchanged."
    },
    {
     "n": 24,
     "course": "Physics",
     "unit": "Kinetic energy: speed doubling",
     "stem": "A car doubles its speed. What happens to its momentum and kinetic energy?",
     "options": [
      "Momentum quadruples, kinetic energy doubles",
      "Momentum doubles, kinetic energy quadruples",
      "Both quadruple",
      "Both double"
     ],
     "answer": "B",
     "why": "p = mv is linear in v; KE = ½mv² is quadratic, so doubling v gives 2p and 4KE."
    },
    {
     "n": 25,
     "course": "Physics",
     "unit": "Impulse: walker stop",
     "stem": "A 70 kg walker at 1.4 m/s is stopped by a wall in 0.35 s. What average force does the wall exert?",
     "options": [
      "980 N",
      "280 N",
      "28 N",
      "98 N"
     ],
     "answer": "B",
     "why": "Δp = 70 × 1.4 = 98 kg·m/s; F = 98/0.35 = 280 N."
    },
    {
     "n": 26,
     "course": "Physics",
     "unit": "Conservation: explosion",
     "stem": "A 3 kg block at rest explodes into a 1 kg piece moving east at 6 m/s and a 2 kg piece. What is the 2 kg piece's velocity?",
     "options": [
      "3 m/s west",
      "3 m/s east",
      "6 m/s west",
      "12 m/s west"
     ],
     "answer": "A",
     "why": "Initial p = 0, so 1(6) + 2(v) = 0 gives v = −3 m/s, i.e. 3 m/s west."
    },
    {
     "n": 27,
     "course": "Physics",
     "unit": "Impulse: opposing force",
     "stem": "A 4 kg object moving at 5 m/s east is struck by a 20 N force pointing west for 2 s. What is its final velocity?",
     "options": [
      "0 m/s",
      "+5 m/s",
      "−10 m/s",
      "−5 m/s"
     ],
     "answer": "D",
     "why": "J = −20 × 2 = −40 N·s, so Δv = −10 m/s and v_f = 5 − 10 = −5 m/s."
    },
    {
     "n": 28,
     "course": "Physics",
     "unit": "Momentum: solve for mass",
     "stem": "An object with 45 kg·m/s of momentum is moving at 9 m/s. What is its mass?",
     "options": [
      "5.0 kg",
      "4.0 kg",
      "0.2 kg",
      "405 kg"
     ],
     "answer": "A",
     "why": "m = p/v = 45 / 9 = 5.0 kg."
    },
    {
     "n": 29,
     "course": "Physics",
     "unit": "Impulse: compare cases",
     "stem": "Two identical balls hit a wall at the same speed. Ball 1 sticks; ball 2 rebounds at the same speed. Which ball receives the larger impulse, and by what factor?",
     "options": [
      "Ball 2, by a factor of two",
      "Ball 1, by a factor of two",
      "Both receive the same impulse",
      "Ball 2, by a factor of four"
     ],
     "answer": "A",
     "why": "Sticking changes momentum by mv; rebounding changes it by 2mv, so ball 2 gets twice the impulse."
    },
    {
     "n": 30,
     "course": "Physics",
     "unit": "Newton's first law: constant velocity",
     "stem": "A package slides at constant velocity across a frictionless floor. Which statement describes the forces on it?",
     "options": [
      "A forward force keeps it moving at constant speed",
      "Net force is forward and constant",
      "Net force is zero because velocity is constant",
      "The normal force on the package is zero"
     ],
     "answer": "C",
     "why": "Constant velocity means zero acceleration, so Newton's first law requires zero net force."
    },
    {
     "n": 31,
     "course": "Physics",
     "unit": "Conservation: sign convention",
     "stem": "Two carts collide. Afterward, the combined velocity is −1.5 m/s when east is positive. What does the negative sign mean?",
     "options": [
      "They move 1.5 m/s west",
      "The total momentum is negative and decreasing",
      "They move 1.5 m/s east",
      "The collision lost momentum"
     ],
     "answer": "A",
     "why": "With east positive, a negative velocity points west; the sign encodes direction, not loss."
    },
    {
     "n": 32,
     "course": "Physics",
     "unit": "Impulse: arrow launch",
     "stem": "A 0.10 kg arrow reaches 30 m/s from a bow in 0.015 s. What average force does the bow apply?",
     "options": [
      "45 N",
      "200 N",
      "20 N",
      "450 N"
     ],
     "answer": "B",
     "why": "Δp = 0.10 × 30 = 3.0 kg·m/s; F = 3.0/0.015 = 200 N."
    },
    {
     "n": 33,
     "course": "Physics",
     "unit": "Conservation: equal opposite",
     "stem": "A 2 kg cart at 3 m/s east collides with a 4 kg cart at 1.5 m/s west and they stick together. What is the final velocity?",
     "options": [
      "0.5 m/s east",
      "1.5 m/s east",
      "0.75 m/s west",
      "0 m/s"
     ],
     "answer": "D",
     "why": "p = 2(3) + 4(−1.5) = 6 − 6 = 0 kg·m/s, so the stuck pair is at rest."
    }
   ]
  },
  {
   "set": 6,
   "generated": "2026-12-31",
   "questions": [
    {
     "course": "Physics",
     "unit": "Momentum conservation",
     "stem": "A 1.0 kg cart rolls at 2.0 m/s along a frictionless track and catches a bag dropped vertically into it. Trials give: 0.50 kg bag → 1.33 m/s; 1.0 kg bag → 1.2 m/s; 2.0 kg bag → 0.50 m/s. Which trial's final speed is consistent with conservation of horizontal momentum?",
     "correct": "The 0.50 kg bag trial, 1.33 m/s",
     "distractors": [
      "The 1.0 kg bag trial, 1.2 m/s",
      "The 2.0 kg bag trial, 0.50 m/s",
      "None of the trials; the cart should keep 2.0 m/s"
     ],
     "why": "Horizontal momentum stays 2.0 kg·m/s, giving 2.0/1.5 = 1.33 m/s for the 0.50 kg bag; the other listed speeds fail that check, and keeping 2.0 m/s wrongly ignores the added mass.",
     "n": 1,
     "options": [
      "None of the trials; the cart should keep 2.0 m/s",
      "The 2.0 kg bag trial, 0.50 m/s",
      "The 1.0 kg bag trial, 1.2 m/s",
      "The 0.50 kg bag trial, 1.33 m/s"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Newton's second law",
     "stem": "A cart is pulled across a rough level bench. Applied force and acceleration data: 5.0 N → 1.5 m/s²; 7.0 N → 2.5 m/s²; 9.0 N → 3.5 m/s². Treating friction as constant, what are the cart's mass and the friction force?",
     "correct": "2.0 kg and 2.0 N",
     "distractors": [
      "2.0 kg and 5.0 N",
      "1.0 kg and 2.0 N",
      "4.0 kg and 1.0 N"
     ],
     "why": "The slope of applied force versus acceleration is the mass, (9.0−5.0)/(3.5−1.5)=2.0 kg; the intercept at zero acceleration is the 2.0 N friction. Calling 5.0 N friction mistakes the first applied force for the net force.",
     "n": 2,
     "options": [
      "2.0 kg and 2.0 N",
      "2.0 kg and 5.0 N",
      "1.0 kg and 2.0 N",
      "4.0 kg and 1.0 N"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Newton's third law",
     "stem": "Two carts collide on a frictionless track while force sensors on them record the contact. One sensor reads an average force of 30 N for 0.04 s; the other reads 20 N for 0.06 s. The forces are opposite in direction. Which conclusion is best supported?",
     "correct": "The sensors recorded equal-magnitude opposite impulses, consistent with Newton's third law.",
     "distractors": [
      "The sensor with the larger force recorded the larger impulse.",
      "The sensor with the longer contact time recorded the larger impulse.",
      "The impulses cannot be compared because the contact times differ."
     ],
     "why": "Multiplying force by contact time gives 30×0.04=1.2 N·s and 20×0.06=1.2 N·s in opposite directions. Choosing the larger force or longer time as larger impulse ignores the product FΔt.",
     "n": 3,
     "options": [
      "The sensor with the larger force recorded the larger impulse.",
      "The impulses cannot be compared because the contact times differ.",
      "The sensors recorded equal-magnitude opposite impulses, consistent with Newton's third law.",
      "The sensor with the longer contact time recorded the larger impulse."
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Impulse and crumple zones",
     "stem": "A 1,000 kg car moving at 20 m/s is brought to rest by three barriers, with stopping distances 0.50 m, 1.00 m, and 2.00 m. Assuming constant deceleration in each test, which barrier exerts the smallest average force, and about how large is it?",
     "correct": "The 2.00 m barrier, about 1.0×10^5 N",
     "distractors": [
      "The 0.50 m barrier, about 4.0×10^5 N",
      "The 1.00 m barrier, about 2.0×10^5 N",
      "The 2.00 m barrier, about 4.0×10^4 N"
     ],
     "why": "For constant deceleration, F=ma=mv²/(2d); doubling stopping distance halves force, so the 2.00 m barrier gives 1000×400/(4)=1.0×10^5 N. The smaller force value uses an incorrect inverse-square dependence on distance.",
     "n": 4,
     "options": [
      "The 1.00 m barrier, about 2.0×10^5 N",
      "The 2.00 m barrier, about 1.0×10^5 N",
      "The 0.50 m barrier, about 4.0×10^5 N",
      "The 2.00 m barrier, about 4.0×10^4 N"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Units and momentum",
     "stem": "Three carts' data: red cart 0.40 kg at 4.0 m/s; blue cart 500 g at 300 cm/s; green cart 2.0 kg at 1.0 m/s. Which cart has the greatest momentum, and what is its value in kg·m/s?",
     "correct": "Green cart, 2.0 kg·m/s",
     "distractors": [
      "Red cart, 1.6 kg·m/s",
      "Blue cart, 1.5 kg·m/s",
      "Blue cart, 150 kg·m/s"
     ],
     "why": "Convert to SI first: red 1.6, blue 0.50 kg × 3.0 m/s = 1.5, and green 2.0 kg·m/s. The 150 kg·m/s value comes from leaving grams and centimeters unconverted.",
     "n": 5,
     "options": [
      "Red cart, 1.6 kg·m/s",
      "Blue cart, 1.5 kg·m/s",
      "Green cart, 2.0 kg·m/s",
      "Blue cart, 150 kg·m/s"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Momentum vectors",
     "stem": "In a lab collision, a 0.50 kg puck moving east at 8.0 m/s sticks to a 0.30 kg puck moving north at 10 m/s. Friction is negligible. What is the velocity of the stuck pair just after collision?",
     "correct": "6.25 m/s, 37° north of east",
     "distractors": [
      "6.25 m/s, 37° north of west",
      "5.0 m/s, 45° north of east",
      "8.75 m/s, 53° north of east"
     ],
     "why": "The total momentum has components 4.0 east and 3.0 north, magnitude 5.0 kg·m/s, so v=5.0/0.80=6.25 m/s at 37° north of east. Forgetting to divide by total mass gives 5.0 m/s, and reversing the sign puts it in the wrong quadrant.",
     "n": 6,
     "options": [
      "6.25 m/s, 37° north of west",
      "8.75 m/s, 53° north of east",
      "6.25 m/s, 37° north of east",
      "5.0 m/s, 45° north of east"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Elastic collisions",
     "stem": "Three collisions each have total momentum unchanged from before to after. The table gives total kinetic energy before and after: Trial 1: 6.0 J → 8.0 J; Trial 2: 5.0 J → 5.0 J; Trial 3: 7.0 J → 4.0 J. Which trial's data are consistent with an elastic collision?",
     "correct": "Trial 2",
     "distractors": [
      "Trial 1",
      "Trial 3",
      "No trial; an elastic collision must also keep each speed unchanged."
     ],
     "why": "An elastic collision keeps both total momentum and total kinetic energy unchanged, so only Trial 2 fits. Trial 1 would create kinetic energy, Trial 3 shows an inelastic loss, and requiring unchanged speeds confuses elastic with 'no velocity change.'",
     "n": 7,
     "options": [
      "Trial 2",
      "Trial 3",
      "Trial 1",
      "No trial; an elastic collision must also keep each speed unchanged."
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Impulse and net force",
     "stem": "A 60 kg student stands on a force plate and jumps. During the 0.20 s push-off, the plate reads an average upward force of 900 N. Taking g = 10 m/s² and ignoring air resistance, what takeoff speed does the impulse give?",
     "correct": "1.0 m/s upward",
     "distractors": [
      "3.0 m/s upward",
      "1.0 m/s downward",
      "6.0 m/s upward"
     ],
     "why": "The net upward force is 900−60(10)=300 N, so impulse is 300×0.20=60 N·s and Δv=60/60=1.0 m/s upward. Using 900 N directly gives 3.0 m/s and forgets that gravity also acts during the push.",
     "n": 8,
     "options": [
      "3.0 m/s upward",
      "1.0 m/s upward",
      "6.0 m/s upward",
      "1.0 m/s downward"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Apparent weight",
     "stem": "A 60 kg student stands on a scale in an elevator (g = 10 m/s²). The scale reads 600 N during segment 1, 720 N during segment 2, and 480 N during segment 3. In which segment is the elevator accelerating upward at 2.0 m/s²?",
     "correct": "Segment 2",
     "distractors": [
      "Segment 1",
      "Segment 3",
      "None; scale readings only show speed."
     ],
     "why": "Upward acceleration needs a net force ma=60×2=120 N, so the scale must read 600+120=720 N in segment 2. Reading 480 N reverses the sign, and 600 N means zero acceleration, not upward acceleration.",
     "n": 9,
     "options": [
      "None; scale readings only show speed.",
      "Segment 3",
      "Segment 2",
      "Segment 1"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Motion and net force",
     "stem": "A 0.50 kg fan cart starts from rest. Its position is recorded every 0.20 s: 0 cm, 4.0 cm, 16.0 cm, 36.0 cm. Assuming constant acceleration, what net force acts on the cart?",
     "correct": "1.0 N",
     "distractors": [
      "0.50 N",
      "2.0 N",
      "5.0 N"
     ],
     "why": "Using x=½at² at t=0.20 s gives a=2(0.040)/(0.20)²=2.0 m/s², so F=ma=0.50×2.0=1.0 N. Leaving centimeters unconverted or dropping the ½ gives the smaller or doubled force.",
     "n": 10,
     "options": [
      "2.0 N",
      "1.0 N",
      "5.0 N",
      "0.50 N"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Newton's second law",
     "stem": "A 0.60 kg cart on a frictionless track is pulled by hanging masses over a pulley. Using g = 10 m/s², predicted acceleration is m_h g/(0.60 + m_h). Measurements: 0.20 kg → 2.5 m/s²; 0.30 kg → 3.3 m/s²; 0.60 kg → 4.0 m/s². Which measurement is inconsistent with the model?",
     "correct": "0.60 kg hanging mass, 4.0 m/s²",
     "distractors": [
      "0.20 kg hanging mass, 2.5 m/s²",
      "0.30 kg hanging mass, 3.3 m/s²",
      "None; all three match the model."
     ],
     "why": "The model predicts 0.60(10)/(0.60+0.60)=5.0 m/s², not 4.0, while the other rows match within rounding. Accepting 4.0 ignores the hanging mass being accelerated or hides friction/extra mass.",
     "n": 11,
     "options": [
      "0.30 kg hanging mass, 3.3 m/s²",
      "None; all three match the model.",
      "0.20 kg hanging mass, 2.5 m/s²",
      "0.60 kg hanging mass, 4.0 m/s²"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Vertical mass capture",
     "stem": "A 4.0 kg cart rolls east at 5.0 m/s on a frictionless track and passes under a hopper that drops a 1.0 kg bag vertically into it. The bag stays in the cart. What horizontal impulse does the bag receive during the capture?",
     "correct": "4.0 N·s east",
     "distractors": [
      "20 N·s east",
      "5.0 N·s east",
      "4.0 N·s west"
     ],
     "why": "Total horizontal momentum 20 kg·m/s is conserved, so the 5.0 kg cart-plus-bag moves at 4.0 m/s east; the bag's horizontal momentum change is 1.0×4.0 = 4.0 kg·m/s east, or 4.0 N·s east. The 20 N·s option mistakes the cart's initial momentum for the bag's impulse.",
     "n": 12,
     "options": [
      "4.0 N·s east",
      "5.0 N·s east",
      "4.0 N·s west",
      "20 N·s east"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Impulse and average force",
     "stem": "A 0.50 kg ball moving at 6.0 m/s is brought to rest by a 0.10 m thick foam pad. Assuming constant deceleration, what average force does the pad exert on the ball?",
     "correct": "90 N",
     "distractors": [
      "30 N",
      "180 N",
      "15 N"
     ],
     "why": "The stopping time is t = d/v_avg = 0.10 m / 3.0 m/s = 0.033 s, so F = Δp/t = (0.50×6.0)/0.033 ≈ 90 N. The 180 N option drops the mass after finding a = v²/(2d) = 180 m/s²; 30 N comes from using v/d as acceleration.",
     "n": 13,
     "options": [
      "15 N",
      "30 N",
      "90 N",
      "180 N"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Elastic collisions",
     "stem": "A 1.0 kg cart moving east at 6.0 m/s strikes a stationary 2.0 kg cart on a frictionless track. Afterward the 1.0 kg cart moves west at 2.0 m/s and the 2.0 kg cart moves east at 4.0 m/s. Which term correctly describes the collision and what is the total kinetic energy after?",
     "correct": "elastic; 18 J",
     "distractors": [
      "inelastic; 18 J",
      "elastic; 36 J",
      "perfectly inelastic; 0 J"
     ],
     "why": "Before: p = 6.0 kg·m/s and KE = 18 J. After: p = −2.0 + 8.0 = 6.0 kg·m/s and KE = 2.0 + 16 = 18 J, so both momentum and kinetic energy are conserved: elastic. The inelastic option assumes any speed change loses kinetic energy.",
     "n": 14,
     "options": [
      "elastic; 36 J",
      "elastic; 18 J",
      "perfectly inelastic; 0 J",
      "inelastic; 18 J"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Conservation of momentum",
     "stem": "A 5.0 kg object at rest explodes into three pieces: a 2.0 kg piece moves east at 4.0 m/s, a 2.0 kg piece moves west at 1.0 m/s, and a 1.0 kg piece remains. Using conservation of momentum, what is the 1.0 kg piece's velocity?",
     "correct": "6.0 m/s west",
     "distractors": [
      "6.0 m/s east",
      "3.0 m/s west",
      "10 m/s west"
     ],
     "why": "Taking east as positive, known momentum is (2.0)(4.0) + (2.0)(−1.0) = +6.0 kg·m/s. The 1.0 kg piece must carry −6.0 kg·m/s, so it moves 6.0 m/s west. The east option ignores the negative sign of the west-moving piece.",
     "n": 15,
     "options": [
      "6.0 m/s west",
      "6.0 m/s east",
      "3.0 m/s west",
      "10 m/s west"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Force-time graphs",
     "stem": "A force-time graph for a cart shows a constant 12 N force east for 0.20 s, followed by 0 N for 0.10 s. What impulse is delivered to the cart, and what is the average force over the entire 0.30 s interval?",
     "correct": "2.4 N·s east; 8.0 N east",
     "distractors": [
      "2.4 N·s east; 12 N east",
      "3.6 N·s east; 12 N east",
      "2.4 N·s east; 4.0 N east"
     ],
     "why": "Impulse is the area under the graph: 12 N × 0.20 s = 2.4 N·s east. Average force over the full 0.30 s is impulse/time = 2.4/0.30 = 8.0 N east. The 12 N option incorrectly ignores the 0.10 s interval of zero force.",
     "n": 16,
     "options": [
      "2.4 N·s east; 4.0 N east",
      "3.6 N·s east; 12 N east",
      "2.4 N·s east; 12 N east",
      "2.4 N·s east; 8.0 N east"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Newton's third law",
     "stem": "A 45 kg student stands on a 5.0 kg skateboard at rest and pushes horizontally on a wall with an average force of 100 N for 0.20 s. By Newton's third law, the wall pushes back. What impulse does the student receive, and what speed does the student-plus-board reach?",
     "correct": "20 N·s; 0.40 m/s away from the wall",
     "distractors": [
      "20 N·s; 0.44 m/s away from the wall",
      "100 N·s; 0.40 m/s away from the wall",
      "20 N·s; 0.40 m/s toward the wall"
     ],
     "why": "The wall's reaction force acts for 0.20 s, giving impulse 100×0.20 = 20 N·s. That impulse acts on 50 kg total, so v = 20/50 = 0.40 m/s away from the wall. The 0.44 m/s option forgets the skateboard's mass.",
     "n": 17,
     "options": [
      "20 N·s; 0.40 m/s away from the wall",
      "100 N·s; 0.40 m/s away from the wall",
      "20 N·s; 0.44 m/s away from the wall",
      "20 N·s; 0.40 m/s toward the wall"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Momentum and energy",
     "stem": "A 2.0 kg object has a momentum of 12 kg·m/s directed north. What is its kinetic energy?",
     "correct": "36 J",
     "distractors": [
      "72 J",
      "12 J",
      "6 J"
     ],
     "why": "First find speed: v = p/m = 12/2.0 = 6.0 m/s. Then KE = ½mv² = ½(2.0)(6.0)² = 36 J. The 72 J option uses p²/m and omits the factor ½; 6 J is the speed, not an energy.",
     "n": 18,
     "options": [
      "6 J",
      "72 J",
      "36 J",
      "12 J"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Momentum",
     "stem": "A 0.50 kg ball is dropped from rest and falls freely for 2.0 s before hitting the ground. Taking g = 10 m/s², what is the ball's momentum just before impact?",
     "correct": "10 kg·m/s downward",
     "distractors": [
      "20 kg·m/s downward",
      "10 kg·m/s upward",
      "5.0 kg·m/s downward"
     ],
     "why": "Free-fall speed after 2.0 s is v = gt = 10×2.0 = 20 m/s downward. Momentum is p = mv = 0.50×20 = 10 kg·m/s downward. The 20 kg·m/s option reports the speed as if it were momentum.",
     "n": 19,
     "options": [
      "5.0 kg·m/s downward",
      "20 kg·m/s downward",
      "10 kg·m/s upward",
      "10 kg·m/s downward"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Vertical mass capture",
     "stem": "A cart rolls east at constant speed on a frictionless track as a bag is dropped vertically into it and sticks. If the bag is dropped from twice the height, what happens to the cart's final horizontal speed and to the bag's vertical momentum just before capture?",
     "correct": "Final horizontal speed unchanged; vertical momentum increases",
     "distractors": [
      "Final horizontal speed doubles; vertical momentum increases",
      "Final horizontal speed unchanged; vertical momentum unchanged",
      "Final horizontal speed halves; vertical momentum increases"
     ],
     "why": "Only horizontal momentum is conserved during capture; the track's normal impulse removes vertical momentum, so the bag's greater vertical speed from twice the height does not change the cart's final horizontal speed. Vertical momentum just before capture does increase.",
     "n": 20,
     "options": [
      "Final horizontal speed halves; vertical momentum increases",
      "Final horizontal speed doubles; vertical momentum increases",
      "Final horizontal speed unchanged; vertical momentum unchanged",
      "Final horizontal speed unchanged; vertical momentum increases"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Kinetic energy and momentum",
     "stem": "Cart A (2.0 kg) and Cart B (8.0 kg) have equal kinetic energy. Cart A moves at 4.0 m/s. What is Cart B's speed, and which cart has greater momentum?",
     "correct": "2.0 m/s; Cart B has greater momentum",
     "distractors": [
      "2.0 m/s; Cart A has greater momentum",
      "4.0 m/s; Cart B has greater momentum",
      "1.0 m/s; Cart B has greater momentum"
     ],
     "why": "KE_A = ½(2.0)(4.0)² = 16 J, so ½(8.0)v_B² = 16 gives v_B = 2.0 m/s. Then p_A = 8.0 kg·m/s and p_B = 16 kg·m/s, so Cart B has greater momentum. Equal kinetic energy does not mean equal momentum.",
     "n": 21,
     "options": [
      "2.0 m/s; Cart A has greater momentum",
      "4.0 m/s; Cart B has greater momentum",
      "2.0 m/s; Cart B has greater momentum",
      "1.0 m/s; Cart B has greater momentum"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Recoil",
     "stem": "An 80 kg astronaut at rest in space throws a 4.0 kg tool east at 10 m/s. What is the astronaut's recoil speed, and which object has more kinetic energy?",
     "correct": "0.50 m/s west; the tool has more kinetic energy",
     "distractors": [
      "0.50 m/s west; the astronaut has more kinetic energy",
      "2.0 m/s west; the tool has more kinetic energy",
      "0.50 m/s east; the tool has more kinetic energy"
     ],
     "why": "Conservation of momentum gives p_tool = 4.0×10 = 40 kg·m/s east, so the 80 kg astronaut recoils at 40/80 = 0.50 m/s west. KE_tool = 200 J while KE_astronaut = 10 J, so the lighter, faster tool has much more kinetic energy.",
     "n": 22,
     "options": [
      "0.50 m/s west; the astronaut has more kinetic energy",
      "2.0 m/s west; the tool has more kinetic energy",
      "0.50 m/s east; the tool has more kinetic energy",
      "0.50 m/s west; the tool has more kinetic energy"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Vertical mass capture",
     "stem": "A 0.20 kg ball is dropped from rest from a height of 0.80 m and lands in a 1.8 kg cart moving east at 3.0 m/s on a frictionless track. Taking g = 10 m/s², what is the cart's speed just after the ball lands in it?",
     "correct": "2.7 m/s east",
     "distractors": [
      "2.7 m/s west",
      "1.5 m/s east",
      "3.0 m/s east"
     ],
     "why": "Horizontal momentum is conserved: 1.8 × 3.0 = 2.0v, so v = 2.7 m/s east. The ball's 4 m/s downward speed is vertical and is absorbed by the track, so it does not enter the horizontal calculation.",
     "n": 23,
     "options": [
      "2.7 m/s east",
      "2.7 m/s west",
      "3.0 m/s east",
      "1.5 m/s east"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Impulse and stopping force",
     "stem": "A 0.20 kg ball dropped from rest falls 0.80 m before landing in a cart. The cart brings the ball to rest vertically in 0.10 s; take g = 10 m/s². What average upward force does the cart exert on the ball during that stop?",
     "correct": "10 N upward",
     "distractors": [
      "8 N upward",
      "2 N upward",
      "10 N downward"
     ],
     "why": "The ball's downward speed is 4 m/s, so the net upward force needed is mΔv/t = 8 N; the cart must also support the 2 N weight, giving 10 N upward. Choosing 8 N forgets gravity, while 2 N treats the ball as only resting.",
     "n": 24,
     "options": [
      "10 N upward",
      "8 N upward",
      "2 N upward",
      "10 N downward"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Energy loss in capture",
     "stem": "A 1.5 kg cart moves east at 4.0 m/s on a frictionless track. A 0.50 kg bag is dropped vertically into it and stays. Considering only horizontal motion, what fraction of the initial horizontal kinetic energy is lost?",
     "correct": "25%",
     "distractors": [
      "33%",
      "50%",
      "75%"
     ],
     "why": "Initial horizontal kinetic energy is 12 J; after capture the 2.0 kg system moves at 3.0 m/s with 9 J, so 3 J (25%) is lost to internal energy. Using the bag's mass ratio instead of the energy ratio gives the 33% distractor.",
     "n": 25,
     "options": [
      "33%",
      "75%",
      "50%",
      "25%"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Momentum change",
     "stem": "A 6.0 kg cart moving east at 4.0 m/s catches a 2.0 kg bag dropped vertically, then the loaded cart is brought to rest in 0.50 s. What average force stops the cart and bag?",
     "correct": "48 N west",
     "distractors": [
      "36 N west",
      "24 N west",
      "64 N west"
     ],
     "why": "The capture leaves 24 kg·m/s of eastward momentum, so stopping in 0.50 s requires 48 N west. Using only the cart's mass after capture gives 36 N, and mishandling the loaded mass or time gives the other distractors.",
     "n": 26,
     "options": [
      "36 N west",
      "24 N west",
      "64 N west",
      "48 N west"
     ],
     "answer": "D"
    },
    {
     "course": "Physics",
     "unit": "Momentum conservation",
     "stem": "A ball dropped vertically lands in a cart on a level, frictionless track and stays there. During the brief capture, the ball's downward momentum becomes zero. Which statement best explains why the vertical momentum of the cart–ball system is not conserved?",
     "correct": "The track exerts an upward external impulse on the cart–ball system.",
     "distractors": [
      "The cart's horizontal momentum cancels the ball's vertical momentum.",
      "The ball's vertical momentum is converted into the cart's kinetic energy.",
      "Momentum is conserved only when colliding objects have equal masses."
     ],
     "why": "The track's normal force is an external upward impulse during the capture, removing the downward momentum. Horizontal momentum is conserved because no external horizontal force acts; the other choices confuse perpendicular components, energy, or mass.",
     "n": 27,
     "options": [
      "The ball's vertical momentum is converted into the cart's kinetic energy.",
      "The track exerts an upward external impulse on the cart–ball system.",
      "Momentum is conserved only when colliding objects have equal masses.",
      "The cart's horizontal momentum cancels the ball's vertical momentum."
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Elastic collisions",
     "stem": "A 2.0 kg cart moving east at 3.0 m/s collides with a 1.0 kg cart moving west at 3.0 m/s on a frictionless track. Afterward the 2.0 kg cart moves west at 1.0 m/s. What is the 1.0 kg cart's velocity, and is the collision elastic?",
     "correct": "5.0 m/s east; elastic",
     "distractors": [
      "5.0 m/s east; inelastic",
      "1.0 m/s east; elastic",
      "7.0 m/s east; inelastic"
     ],
     "why": "Conservation of momentum gives +3 kg·m/s before, and the 2.0 kg cart has −2 kg·m/s after, so the 1.0 kg cart must have +5 kg·m/s, or 5.0 m/s east. Kinetic energy is 13.5 J before and after, so the collision is elastic.",
     "n": 28,
     "options": [
      "5.0 m/s east; elastic",
      "1.0 m/s east; elastic",
      "7.0 m/s east; inelastic",
      "5.0 m/s east; inelastic"
     ],
     "answer": "A"
    },
    {
     "course": "Physics",
     "unit": "Inelastic collisions",
     "stem": "A 2.0 kg cart moving east at 6.0 m/s collides with a stationary 4.0 kg cart and the two stick together. What are their shared speed and the magnitude of the impulse delivered to the 4.0 kg cart?",
     "correct": "2.0 m/s; 8.0 N·s",
     "distractors": [
      "2.0 m/s; 12 N·s",
      "3.0 m/s; 12 N·s",
      "4.0 m/s; 16 N·s"
     ],
     "why": "Momentum conservation gives (2.0)(6.0) = 6.0v, so v = 2.0 m/s; the stationary 4.0 kg cart gains 8.0 kg·m/s, equal to an 8.0 N·s impulse. The 12 N·s distractor is the incoming cart's full momentum, not the portion transferred.",
     "n": 29,
     "options": [
      "2.0 m/s; 12 N·s",
      "2.0 m/s; 8.0 N·s",
      "4.0 m/s; 16 N·s",
      "3.0 m/s; 12 N·s"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Momentum units and signs",
     "stem": "A 250 g ball moves east at 72 km/h while a 0.50 kg ball moves west at 10 m/s. Taking east as positive, what is the total momentum of the two-ball system?",
     "correct": "0 kg·m/s",
     "distractors": [
      "10 kg·m/s east",
      "5.0 kg·m/s west",
      "2.5 kg·m/s east"
     ],
     "why": "Converting gives 0.25 kg × 20 m/s = +5.0 kg·m/s east and 0.50 kg × 10 m/s = −5.0 kg·m/s west, which cancel to zero. Forgetting the gram conversion or the west sign gives the nonzero distractors.",
     "n": 30,
     "options": [
      "5.0 kg·m/s west",
      "0 kg·m/s",
      "10 kg·m/s east",
      "2.5 kg·m/s east"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Vertical mass capture",
     "stem": "Cart X (2.0 kg) moves east at 4.0 m/s and catches a 2.0 kg bag dropped vertically. Cart Y (3.0 kg) moves east at 3.0 m/s and catches a 1.0 kg bag dropped vertically. Which loaded cart moves faster just after capture, and at what speed?",
     "correct": "Cart Y, at 2.25 m/s",
     "distractors": [
      "Cart X, at 2.0 m/s",
      "Cart Y, at 2.4 m/s",
      "Cart X, at 1.0 m/s"
     ],
     "why": "Cart X ends at 8.0/4.0 = 2.0 m/s; Cart Y ends at 9.0/4.0 = 2.25 m/s, so Y is faster. Comparing initial speeds alone wrongly favors X.",
     "n": 31,
     "options": [
      "Cart Y, at 2.4 m/s",
      "Cart X, at 1.0 m/s",
      "Cart Y, at 2.25 m/s",
      "Cart X, at 2.0 m/s"
     ],
     "answer": "C"
    },
    {
     "course": "Physics",
     "unit": "Newton's laws",
     "stem": "A 5.0 kg object on a frictionless surface is acted on by a 12 N force directed east and a 9 N force directed north. What is the magnitude of the object's acceleration?",
     "correct": "3.0 m/s²",
     "distractors": [
      "4.2 m/s²",
      "2.4 m/s²",
      "1.8 m/s²"
     ],
     "why": "The perpendicular forces combine by the Pythagorean theorem to 15 N, not 21 N, so a = F/m = 15/5.0 = 3.0 m/s². Adding the forces arithmetically gives 4.2 m/s², while using only one component gives the smaller distractors.",
     "n": 32,
     "options": [
      "2.4 m/s²",
      "3.0 m/s²",
      "1.8 m/s²",
      "4.2 m/s²"
     ],
     "answer": "B"
    },
    {
     "course": "Physics",
     "unit": "Momentum comparison",
     "stem": "A 1,200 kg car travels east at 72 km/h. A 4,000 kg truck travels east at 15 m/s. Which has greater momentum, and by how much?",
     "correct": "The truck, by 36,000 kg·m/s",
     "distractors": [
      "The car, by 24,000 kg·m/s",
      "The truck, by 60,000 kg·m/s",
      "The car, by 12,000 kg·m/s"
     ],
     "why": "Converting 72 km/h to 20 m/s gives the car 24,000 kg·m/s, while the truck has 60,000 kg·m/s; the truck's is larger by 36,000 kg·m/s. Reporting 60,000 kg·m/s gives the truck's total, not the difference.",
     "n": 33,
     "options": [
      "The truck, by 36,000 kg·m/s",
      "The car, by 12,000 kg·m/s",
      "The truck, by 60,000 kg·m/s",
      "The car, by 24,000 kg·m/s"
     ],
     "answer": "A"
    }
   ]
  }
 ]
};
