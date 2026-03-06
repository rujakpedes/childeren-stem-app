import { Question, STEMCategory, Age } from './types';

function q(
  id: string,
  category: STEMCategory,
  ageRange: [number, number],
  topic: string,
  question: string,
  options: string[],
  correctAnswer: number,
  explanation: string,
  funFact: string,
  parentLecture: string
): Question {
  return {
    id,
    category,
    ageRange,
    difficulty: ageRange[0] <= 6 ? 'easy' : ageRange[0] <= 8 ? 'medium' : 'hard',
    topic,
    question,
    options,
    correctAnswer,
    explanation,
    funFact,
    parentLecture,
  };
}

export const stemQuestions: Question[] = [
  // ===================== SCIENCE =====================
  // Age 5-6: Living Things
  q('s01', 'science', [5, 6], 'Living Things',
    'Which of these is a living thing?',
    ['A rock', 'A tree', 'A car', 'A chair'],
    1,
    'A tree is a living thing because it grows, needs water and sunlight, and can make new trees!',
    'The oldest living tree is over 5,000 years old! It is a bristlecone pine in California.',
    'Living things share characteristics: they grow, reproduce, need energy (food/sunlight), respond to their environment, and are made of cells. Help your child identify living vs non-living things during walks. Ask: "Does it grow? Does it need food or water?" These questions build scientific classification skills.'
  ),
  q('s02', 'science', [5, 6], 'Living Things',
    'What do plants need to grow?',
    ['Sunlight and water', 'Toys and games', 'Books and pencils', 'Rocks and sand'],
    0,
    'Plants need sunlight, water, air, and soil to grow big and strong. Sunlight gives them energy!',
    'Some plants can grow without soil! They are called air plants and they get nutrients from the air.',
    'Plants need four things: sunlight (energy source), water (for transport and photosynthesis), carbon dioxide from air, and nutrients from soil. A fun home experiment: grow a bean seed in a wet paper towel inside a plastic bag on a window. Children can observe roots and shoots emerging within days.'
  ),
  q('s03', 'science', [5, 6], 'Five Senses',
    'Which body part do we use to hear sounds?',
    ['Eyes', 'Ears', 'Nose', 'Hands'],
    1,
    'We use our ears to hear all kinds of sounds, from music to birds singing!',
    'Your ears never stop working, even when you are asleep! That is why loud noises can wake you up.',
    'The five senses are sight, hearing, smell, taste, and touch. Each sense has a special organ: eyes, ears, nose, tongue, and skin. Play a sensory game: blindfold your child and have them identify objects using only touch, smell, or sound. This builds observation skills fundamental to scientific inquiry.'
  ),
  q('s04', 'science', [5, 6], 'Weather',
    'What falls from clouds when it rains?',
    ['Snow', 'Water drops', 'Leaves', 'Stars'],
    1,
    'Rain is water drops that fall from clouds. The water goes back up to the sky and comes down again - this is called the water cycle!',
    'A single cloud can weigh more than a million pounds! That is as heavy as 100 elephants.',
    'The water cycle has four main stages: evaporation (water turns to vapor), condensation (vapor forms clouds), precipitation (rain/snow falls), and collection (water gathers in rivers/oceans). Make a mini water cycle: put warm water in a bowl, cover with plastic wrap, and place an ice cube on top. Watch condensation form!'
  ),
  q('s05', 'science', [5, 6], 'Animals',
    'Where do fish live?',
    ['In trees', 'In water', 'Underground', 'In the sky'],
    1,
    'Fish live in water! They breathe using special organs called gills that take oxygen from water.',
    'There are over 30,000 different kinds of fish in the world. Some fish can even walk on land for short distances!',
    'Fish are adapted to aquatic life with gills for breathing, fins for swimming, and scales for protection. Discuss habitats: every animal lives in a place that gives it food, water, and shelter. Compare fish (water) to birds (air/trees) to teach habitat diversity.'
  ),
  q('s06', 'science', [5, 6], 'Day and Night',
    'What gives us light during the day?',
    ['The Moon', 'The Sun', 'Stars', 'A lamp'],
    1,
    'The Sun gives us light and warmth during the day! It is a giant ball of hot, glowing gas.',
    'The Sun is so big that over one million Earths could fit inside it!',
    'Day and night happen because Earth rotates (spins) on its axis once every 24 hours. When our side faces the Sun, it is daytime; when it faces away, it is nighttime. Use a flashlight and a ball to demonstrate this concept at home.'
  ),
  q('s07', 'science', [5, 6], 'Body Parts',
    'What organ pumps blood through your body?',
    ['Brain', 'Lungs', 'Heart', 'Stomach'],
    2,
    'Your heart is a muscle that pumps blood all around your body, delivering oxygen and nutrients!',
    'Your heart beats about 100,000 times every day! Put your hand on your chest to feel it.',
    'The heart is a muscular organ about the size of your fist. It pumps blood through blood vessels (arteries and veins) to deliver oxygen and nutrients to every cell. Have your child feel their pulse before and after jumping jacks to observe how exercise increases heart rate.'
  ),
  q('s08', 'science', [5, 6], 'Plants',
    'What part of the plant grows underground?',
    ['Flower', 'Leaf', 'Root', 'Fruit'],
    2,
    'Roots grow underground! They drink up water and nutrients from the soil to feed the plant.',
    'The roots of a fig tree in South Africa reached 400 feet deep — that is taller than a 30-story building!',
    'Plant parts each have a job: roots absorb water and anchor the plant, stems transport water and support, leaves make food through photosynthesis, and flowers produce seeds for reproduction. Examine a real plant together and identify each part.'
  ),

  // Age 7-8: Solar System
  q('s10', 'science', [7, 8], 'Solar System',
    'Which planet is closest to the Sun?',
    ['Venus', 'Earth', 'Mercury', 'Mars'],
    2,
    'Mercury is the closest planet to the Sun. It is very hot during the day and very cold at night!',
    'A day on Mercury lasts 59 Earth days! But a year on Mercury is only 88 Earth days.',
    'Our solar system has 8 planets orbiting the Sun in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. A mnemonic: "My Very Excited Mother Just Served Us Nachos." Mercury has no atmosphere to trap heat, so temperatures swing from 800°F (day) to -290°F (night).'
  ),
  q('s11', 'science', [7, 8], 'Solar System',
    'What is the biggest planet in our solar system?',
    ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    2,
    'Jupiter is the biggest planet! It is so large that more than 1,300 Earths could fit inside it.',
    'Jupiter has a storm called the Great Red Spot that has been raging for over 350 years!',
    'Jupiter is a gas giant made mostly of hydrogen and helium. It has at least 95 known moons, including Europa, which may have an ocean under its ice that could harbor life. Its strong gravity helps protect inner planets from asteroid impacts.'
  ),
  q('s12', 'science', [7, 8], 'States of Matter',
    'When water freezes, it becomes:',
    ['Gas', 'Liquid', 'Ice (solid)', 'Plasma'],
    2,
    'When water gets very cold (below 0°C/32°F), it freezes and becomes ice, which is a solid!',
    'Hot water freezes faster than cold water in some conditions. Scientists call this the Mpemba effect!',
    'Matter exists in three common states: solid (fixed shape, fixed volume), liquid (takes container shape, fixed volume), and gas (fills any space). Water is unique because we see all three states daily: ice, liquid water, and steam. Experiment: freeze water, then heat ice to show all transitions.'
  ),
  q('s13', 'science', [7, 8], 'States of Matter',
    'What happens when you heat water to 100°C?',
    ['It freezes', 'It stays the same', 'It boils and turns to steam', 'It disappears'],
    2,
    'At 100°C, water boils and turns into steam (water vapor), which is a gas!',
    'Steam from boiling water is invisible. The white mist you see is actually tiny water droplets formed when steam cools!',
    'Boiling occurs when a liquid reaches its boiling point and changes to gas throughout the liquid (not just at the surface). Evaporation happens at any temperature from the surface. Demonstrate by boiling water (safely) and holding a cold plate above the steam to show condensation.'
  ),
  q('s14', 'science', [7, 8], 'Food Chains',
    'In a food chain, what is a producer?',
    ['A lion', 'A rabbit', 'A plant', 'A mushroom'],
    2,
    'Plants are producers because they make their own food using sunlight through photosynthesis!',
    'Grass is one of the most important producers on Earth. It feeds billions of animals worldwide!',
    'A food chain shows how energy flows: producers (plants) → primary consumers (herbivores) → secondary consumers (carnivores) → decomposers. Each level gets about 10% of the energy from the level below. Draw a simple food chain: grass → rabbit → fox → decomposers.'
  ),
  q('s15', 'science', [7, 8], 'Magnets',
    'Which material is attracted to a magnet?',
    ['Wood', 'Plastic', 'Iron', 'Glass'],
    2,
    'Iron is attracted to magnets! Other magnetic materials include nickel, cobalt, and steel.',
    'The Earth itself is a giant magnet! That is why compass needles always point north.',
    'Magnets have two poles: north and south. Opposite poles attract; same poles repel. Only certain metals (iron, nickel, cobalt) are magnetic. Have your child test objects around the house with a magnet. This teaches the scientific method: predict → test → observe → conclude.'
  ),
  q('s16', 'science', [7, 8], 'Sound',
    'Sound travels through air as:',
    ['Light waves', 'Vibrations', 'Colors', 'Heat'],
    1,
    'Sound is made by vibrations! When something vibrates, it makes the air around it vibrate too, and those vibrations reach our ears.',
    'Sound travels about 4 times faster in water than in air!',
    'Sound is a mechanical wave caused by vibrations of particles. It needs a medium (solid, liquid, or gas) to travel — it cannot travel through a vacuum (space). Demonstrate: have your child pluck a rubber band and watch it vibrate. The vibration speed determines pitch (fast = high, slow = low).'
  ),

  // Age 9-10: Advanced Science
  q('s20', 'science', [9, 10], 'Human Body',
    'Which organ is responsible for filtering blood and removing waste?',
    ['Heart', 'Lungs', 'Kidneys', 'Stomach'],
    2,
    'Your kidneys filter about 200 liters of blood every day, removing waste and extra water to make urine!',
    'You can live with just one kidney! Each kidney has about one million tiny filters called nephrons.',
    'The kidneys are bean-shaped organs that maintain fluid balance, filter metabolic waste, regulate blood pressure, and produce hormones. They filter all your blood about 40 times daily. The urinary system: kidneys → ureters → bladder → urethra. Discuss why drinking water helps kidneys work efficiently.'
  ),
  q('s21', 'science', [9, 10], 'Chemical Reactions',
    'What gas do we breathe out that plants need?',
    ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    2,
    'We breathe out carbon dioxide (CO₂), and plants absorb it for photosynthesis! In return, plants produce the oxygen we need.',
    'All the oxygen in a sealed room with plants would be replenished by photosynthesis if there is enough light!',
    'This is the carbon cycle: animals inhale O₂ and exhale CO₂; plants absorb CO₂ and release O₂ through photosynthesis. The equation: 6CO₂ + 6H₂O + sunlight → C₆H₁₂O₆ + 6O₂. This interdependence is fundamental to life on Earth. Discuss how deforestation affects this balance.'
  ),
  q('s22', 'science', [9, 10], 'Forces and Motion',
    'What force pulls objects toward the center of the Earth?',
    ['Magnetism', 'Friction', 'Gravity', 'Electricity'],
    2,
    'Gravity is the force that pulls everything toward Earth\'s center. It keeps us on the ground and the Moon orbiting Earth!',
    'If you could dig a tunnel through Earth and jump in, you would bounce back and forth for a very long time!',
    'Gravity is one of the four fundamental forces. Newton\'s Law of Universal Gravitation: every object attracts every other object with a force proportional to their masses and inversely proportional to the square of the distance between them. Drop different objects (same height) to show they fall at the same rate (ignoring air resistance).'
  ),
  q('s23', 'science', [9, 10], 'Earth Science',
    'What are the three layers of the Earth?',
    ['Crust, mantle, and core', 'Soil, rock, and lava', 'Sand, water, and air', 'Top, middle, and bottom'],
    0,
    'Earth has three main layers: the crust (thin outer layer), the mantle (thick middle layer), and the core (hot center)!',
    'The inner core is as hot as the surface of the Sun — about 5,400°C!',
    'Earth\'s structure: crust (5-70 km thick), mantle (2,900 km, semi-solid rock), outer core (liquid iron/nickel, 2,200 km), inner core (solid iron/nickel, 1,200 km radius). The mantle\'s convection currents drive plate tectonics, causing earthquakes and volcanoes. Use a hard-boiled egg as a model: shell=crust, white=mantle, yolk=core.'
  ),
  q('s24', 'science', [9, 10], 'Electricity',
    'What is needed to make a complete electrical circuit?',
    ['Just a battery', 'A power source, wire, and load', 'Only wires', 'Just a light bulb'],
    1,
    'A complete circuit needs a power source (like a battery), wires to carry electricity, and a load (like a light bulb) that uses the electricity!',
    'Lightning is a natural electrical circuit between clouds and the ground. A single bolt can heat the air to 30,000°C!',
    'An electrical circuit is a closed loop through which current flows. Components: power source (battery), conductors (wires), load (bulb/motor), and optionally a switch. Current flows from positive to negative terminal. Build a simple circuit with a battery, wire, and LED. Discuss conductors (metals) vs insulators (rubber, plastic).'
  ),
  q('s25', 'science', [9, 10], 'Photosynthesis',
    'What do plants use to convert sunlight into food?',
    ['Roots', 'Bark', 'Chlorophyll in leaves', 'Flowers'],
    2,
    'Chlorophyll is the green pigment in leaves that captures sunlight energy for photosynthesis!',
    'Leaves appear green because chlorophyll absorbs red and blue light and reflects green light back to our eyes!',
    'Photosynthesis occurs in chloroplasts within leaf cells. Chlorophyll absorbs light energy to convert CO₂ and H₂O into glucose (C₆H₁₂O₆) and O₂. The process has two stages: light-dependent reactions (in thylakoids) and the Calvin cycle (in stroma). Experiment: place a leaf in alcohol, warm it, and test with iodine for starch.'
  ),

  // ===================== TECHNOLOGY =====================
  // Age 5-6
  q('t01', 'technology', [5, 6], 'What is Technology',
    'Which of these is an example of technology?',
    ['A tablet computer', 'A cloud in the sky', 'A flower', 'A river'],
    0,
    'A tablet is technology! Technology is anything people create to solve problems or make life easier.',
    'The first computer filled an entire room and weighed as much as 5 elephants!',
    'Technology is any tool, device, or system created by humans to solve a problem or fulfill a need. This includes simple tools (wheel, pencil) and complex ones (computers, smartphones). Help your child identify technology at home: TV, microwave, car, even a zipper! Discuss what problem each solves.'
  ),
  q('t02', 'technology', [5, 6], 'Input and Output',
    'A keyboard is used to put information INTO a computer. What do we call this?',
    ['Output', 'Input', 'Download', 'Upload'],
    1,
    'Input means putting information into a computer. A keyboard, mouse, and microphone are all input devices!',
    'The first keyboard was invented in the 1870s for typewriters, long before computers existed!',
    'Input devices send data to a computer (keyboard, mouse, camera, microphone). Output devices show results from the computer (monitor, speakers, printer). Have your child identify input and output devices they use. This builds understanding of how humans interact with technology.'
  ),
  q('t03', 'technology', [5, 6], 'Patterns',
    'What comes next in the pattern: Red, Blue, Red, Blue, ___?',
    ['Green', 'Red', 'Yellow', 'Purple'],
    1,
    'Red comes next! Patterns repeat in a regular way. Computers use patterns to do many things!',
    'Computer programs are made of patterns of 1s and 0s. Every picture, video, and game on a computer is made this way!',
    'Pattern recognition is a foundational computational thinking skill. Patterns exist in math (sequences), nature (seasons, day/night), music (rhythm), and code (loops). Practice: create color patterns with blocks, clapping patterns, or number patterns (2, 4, 6, ?). This prepares children for understanding algorithms and coding.'
  ),
  q('t04', 'technology', [5, 6], 'Sequences',
    'To make a sandwich, which step comes FIRST?',
    ['Add peanut butter', 'Get two slices of bread', 'Cut the sandwich', 'Eat the sandwich'],
    1,
    'Getting bread comes first! Doing things in the right order is important — computers follow steps in order too!',
    'Computer scientists call a set of step-by-step instructions an "algorithm." Making a sandwich is an algorithm!',
    'Sequencing is arranging steps in logical order — a core concept in programming. Every program is a sequence of instructions. Practice with daily routines: "What are the steps to brush your teeth?" This teaches algorithmic thinking. Emphasize that order matters: you cannot add toothpaste after brushing!'
  ),

  // Age 7-8
  q('t10', 'technology', [7, 8], 'Coding Basics',
    'In coding, what does a LOOP do?',
    ['Deletes everything', 'Repeats an action multiple times', 'Turns off the computer', 'Changes colors'],
    1,
    'A loop repeats an action over and over! For example, "jump 5 times" is a loop that repeats the jump action.',
    'Video games use loops constantly. Every frame you see on screen is drawn inside a loop running 60 times per second!',
    'A loop is a programming structure that repeats code. Types: "for loop" (repeat a set number of times), "while loop" (repeat until a condition is met). Example: "for i in range(5): print(\'Hello\')" prints Hello 5 times. Use physical activities: "clap your hands 3 times" is a loop. This is fundamental to all programming.'
  ),
  q('t11', 'technology', [7, 8], 'Internet Safety',
    'What should you NEVER share with strangers online?',
    ['Your favorite color', 'Your home address and password', 'Your favorite animal', 'A funny joke'],
    1,
    'Never share personal information like your address, password, phone number, or full name with strangers online!',
    'There are over 5 billion internet users worldwide. Staying safe online is one of the most important digital skills!',
    'Digital citizenship includes: never sharing personal info (name, address, school, photos) with strangers; telling a trusted adult if something online makes them uncomfortable; understanding that not everything online is true; being kind in digital communication. Establish clear rules and regularly discuss online experiences.'
  ),
  q('t12', 'technology', [7, 8], 'How Computers Work',
    'What is the "brain" of a computer called?',
    ['Monitor', 'Keyboard', 'CPU (processor)', 'Mouse'],
    2,
    'The CPU (Central Processing Unit) is like the brain of a computer. It processes all the instructions and calculations!',
    'Modern CPUs can perform billions of calculations per second! That is faster than any human can think.',
    'Main computer components: CPU (processes instructions), RAM (temporary memory for active tasks), storage (hard drive/SSD for permanent data), motherboard (connects everything), GPU (graphics processing). The CPU fetches instructions from memory, decodes them, executes them, and stores results — billions of times per second.'
  ),
  q('t13', 'technology', [7, 8], 'Coding Basics',
    'What is a "bug" in a computer program?',
    ['An insect inside the computer', 'A mistake in the code', 'A type of computer', 'A game character'],
    1,
    'A bug is a mistake or error in a program that makes it not work correctly. Fixing bugs is called "debugging"!',
    'The term "bug" came from 1947 when a real moth got stuck in a computer at Harvard University, causing it to malfunction!',
    'Debugging is a critical skill in programming and life. The process: identify the problem, find where the error occurs, understand why it happens, fix it, and test. Encourage your child to see mistakes as learning opportunities. When something goes wrong, ask: "What went wrong? How can we fix it?" This builds resilience and problem-solving skills.'
  ),

  // Age 9-10
  q('t20', 'technology', [9, 10], 'Algorithms',
    'An algorithm is best described as:',
    ['A type of computer', 'A step-by-step set of instructions to solve a problem', 'A computer virus', 'A website address'],
    1,
    'An algorithm is a step-by-step set of instructions to solve a problem, like a recipe for cooking!',
    'Google\'s search algorithm processes over 8.5 billion searches per day, finding results in less than half a second!',
    'Algorithms are precise, unambiguous step-by-step procedures. Properties: they have a defined start/end, clear steps, produce a result, and finish in finite time. Examples: sorting algorithms (arranging numbers), search algorithms (finding items). Practice: write instructions for a daily task so precisely that a robot could follow them.'
  ),
  q('t21', 'technology', [9, 10], 'Binary Numbers',
    'Computers store all data using which two digits?',
    ['1 and 2', '0 and 1', 'A and B', '0 and 9'],
    1,
    'Computers use binary — only 0s and 1s! Each 0 or 1 is called a "bit." Eight bits together make a "byte."',
    'The word "Hello" in binary is: 01001000 01100101 01101100 01101100 01101111. That is 40 bits!',
    'Binary (base-2) uses only 0 and 1 because computers work with electrical signals: on (1) or off (0). Converting: binary 1010 = 1×8 + 0×4 + 1×2 + 0×1 = 10 in decimal. Practice: convert small numbers (1-15) between binary and decimal. Use flashcards with 1, 2, 4, 8 to show place values. This connects math to real computing.'
  ),
  q('t22', 'technology', [9, 10], 'Programming Logic',
    'In programming, what does an IF statement do?',
    ['Repeats code forever', 'Makes a decision based on a condition', 'Deletes files', 'Creates images'],
    1,
    'An IF statement makes a decision! For example: IF it is raining, THEN bring an umbrella. The computer checks the condition and decides what to do.',
    'Your brain uses "if-then" logic thousands of times a day. "If the light is red, then stop" is an IF statement!',
    'Conditional statements (if/else) allow programs to make decisions. Structure: IF (condition is true) THEN (do action A) ELSE (do action B). Example: IF age >= 13 THEN show_teen_content ELSE show_kid_content. Practice with real scenarios: "If it is cold, wear a jacket; else, wear a t-shirt." This is branching logic — programs follow different paths based on conditions.'
  ),

  // ===================== ENGINEERING =====================
  // Age 5-6
  q('e01', 'engineering', [5, 6], 'Building Structures',
    'What shape is the strongest for building?',
    ['Circle', 'Triangle', 'Square', 'Star'],
    1,
    'The triangle is the strongest shape! It does not collapse or change shape when you push on it.',
    'The Eiffel Tower in Paris is made of thousands of triangles! That is what makes it so strong.',
    'Triangles are inherently stable because their sides form a rigid structure — they cannot be deformed without changing the length of a side. Squares can be pushed into parallelograms. Build with toothpicks and marshmallows: make a square and a triangle, push on each to see which holds its shape. This is foundational to structural engineering.'
  ),
  q('e02', 'engineering', [5, 6], 'Building Structures',
    'What do builders use to stick bricks together?',
    ['Water', 'Paper', 'Cement', 'String'],
    2,
    'Cement (mixed into mortar) is used to stick bricks together. It gets very hard when it dries!',
    'The ancient Romans made a type of cement so strong that some of their buildings are still standing after 2,000 years!',
    'Mortar (cement + sand + water) acts as an adhesive between bricks, distributing weight evenly and providing stability. Different materials serve different construction purposes. Discuss building materials: wood (light, flexible), concrete (strong, heavy), steel (very strong, can bend). Build a simple block tower and discuss what makes it stable or unstable.'
  ),
  q('e03', 'engineering', [5, 6], 'Bridges',
    'What is the job of a bridge?',
    ['To look pretty', 'To help people cross over water or valleys', 'To hold up the sky', 'To stop cars'],
    1,
    'A bridge helps people, cars, and trains cross over things like rivers, valleys, or roads!',
    'The longest bridge in the world is in China — it is over 100 miles long!',
    'Bridges solve the problem of crossing obstacles. Basic types: beam bridges (simplest, flat surface on supports), arch bridges (curved, pushes weight outward), suspension bridges (hung from cables). Build bridges with paper and test how much weight they hold. Ask: "How can we make it stronger?" This teaches iterative design.'
  ),
  q('e04', 'engineering', [5, 6], 'Shapes in Engineering',
    'Wheels are which shape?',
    ['Square', 'Triangle', 'Circle', 'Rectangle'],
    2,
    'Wheels are circles! The round shape lets them roll smoothly and move things easily.',
    'The wheel was invented over 5,500 years ago. Before that, people used logs to roll heavy things!',
    'The wheel is one of the most important inventions in history. Circles roll smoothly because every point on the edge is the same distance from the center. Explore: try "rolling" a square vs a circle object. Why does only the circle roll smoothly? This introduces concepts of geometry in engineering.'
  ),

  // Age 7-8
  q('e10', 'engineering', [7, 8], 'Simple Machines',
    'A seesaw on a playground is an example of which simple machine?',
    ['Pulley', 'Lever', 'Wheel and axle', 'Inclined plane'],
    1,
    'A seesaw is a lever! A lever has a bar that tilts on a fixed point (called a fulcrum) to lift things.',
    'Your body is full of levers! Your forearm is a lever — the elbow is the fulcrum, muscles provide force, and your hand lifts objects.',
    'The six simple machines are: lever, pulley, wheel and axle, inclined plane, wedge, and screw. A lever multiplies force using a fulcrum. Three classes: 1st class (seesaw — fulcrum between effort and load), 2nd class (wheelbarrow — load between fulcrum and effort), 3rd class (fishing rod — effort between fulcrum and load).'
  ),
  q('e11', 'engineering', [7, 8], 'Simple Machines',
    'A ramp is an example of which simple machine?',
    ['Lever', 'Pulley', 'Inclined plane', 'Screw'],
    2,
    'A ramp is an inclined plane! It makes it easier to move heavy things up by spreading the effort over a longer distance.',
    'The ancient Egyptians may have used ramps to build the pyramids, moving huge stone blocks up gradual slopes!',
    'An inclined plane reduces the force needed to raise an object by increasing the distance over which the force is applied. Trade-off: less force but more distance. A screw is actually an inclined plane wrapped around a cylinder. Experiment: lift a heavy book straight up vs sliding it up a tilted board. Which feels easier?'
  ),
  q('e12', 'engineering', [7, 8], 'Design Process',
    'What is the FIRST step in the engineering design process?',
    ['Build it immediately', 'Identify the problem', 'Paint it', 'Test it'],
    1,
    'The first step is to identify the problem! Engineers always start by understanding what needs to be solved.',
    'Engineers often spend more time understanding the problem than actually building the solution!',
    'The Engineering Design Process: 1) Identify the problem, 2) Research, 3) Brainstorm solutions, 4) Choose the best solution, 5) Build a prototype, 6) Test and evaluate, 7) Improve and redesign. This is iterative — engineers often cycle back through steps. Practice with a challenge: "Design something to keep an egg from breaking when dropped."'
  ),
  q('e13', 'engineering', [7, 8], 'Materials',
    'Why is rubber used for car tires instead of wood?',
    ['It is cheaper', 'It is flexible and grips the road', 'It is prettier', 'It is heavier'],
    1,
    'Rubber is flexible, grips the road surface, and absorbs bumps — perfect for tires!',
    'Natural rubber comes from rubber trees. They are tapped like maple syrup trees, collecting white latex sap!',
    'Material selection is a core engineering skill. Properties to consider: strength, flexibility, weight, heat resistance, cost, durability. Rubber is elastic (returns to shape), has high friction (grips road), and absorbs impact. Compare materials: why is glass used for windows? (transparent, hard) Why steel for beams? (strong, rigid) This teaches material science basics.'
  ),

  // Age 9-10
  q('e20', 'engineering', [9, 10], 'Circuits',
    'In an electrical circuit, what does a switch do?',
    ['Provides power', 'Opens or closes the circuit path', 'Stores electricity', 'Produces light'],
    1,
    'A switch opens or closes the circuit. When open, electricity cannot flow (off). When closed, the circuit is complete (on)!',
    'The light switches in your house break and reconnect the circuit about 1 million times during their lifetime!',
    'A switch controls current flow by physically connecting or disconnecting the circuit. Types: toggle (flip up/down), push-button (momentary contact), rotary (twist). In circuit diagrams, an open switch has a gap in the line. Build a simple switch from two paper clips and a battery — touch clips together to light an LED.'
  ),
  q('e21', 'engineering', [9, 10], 'Renewable Energy',
    'Solar panels convert what type of energy into electricity?',
    ['Wind energy', 'Sound energy', 'Light energy from the Sun', 'Heat from the Earth'],
    2,
    'Solar panels convert light energy from the Sun directly into electricity using special materials called photovoltaic cells!',
    'In just one hour, the Sun sends enough energy to Earth to power the entire world for a whole year!',
    'Photovoltaic (PV) cells use the photovoltaic effect: photons from sunlight knock electrons loose in semiconductor materials (usually silicon), creating electrical current. Solar energy is renewable (never runs out), clean (no pollution), but intermittent (no sun at night). Discuss the pros and cons of different energy sources: solar, wind, hydro, fossil fuels.'
  ),
  q('e22', 'engineering', [9, 10], 'Robotics',
    'What are the three main components every robot needs?',
    ['Paint, glue, and tape', 'Sensors, a processor, and actuators', 'Wheels, eyes, and arms', 'Batteries, buttons, and screens'],
    1,
    'Every robot needs sensors (to detect the environment), a processor (the brain that makes decisions), and actuators (parts that move or act)!',
    'The word "robot" comes from a Czech word "robota" meaning forced labor. It was first used in a 1920 play!',
    'Robots follow a sense-think-act cycle: sensors gather data (cameras, touch sensors, infrared), the processor (computer/microcontroller) processes the data and makes decisions based on programming, and actuators carry out actions (motors, speakers, LEDs). Discuss examples: a Roomba senses obstacles, decides to turn, and drives its wheels.'
  ),

  // ===================== MATHEMATICS =====================
  // Age 5-6
  q('m01', 'mathematics', [5, 6], 'Counting',
    'How many legs does a spider have?',
    ['4', '6', '8', '10'],
    2,
    'A spider has 8 legs! Insects have 6 legs, but spiders are arachnids and always have 8.',
    'Spiders use their webs to count! They feel vibrations through different threads to know where their food is.',
    'Use animals for counting practice: dogs have 4 legs, insects have 6, spiders have 8, centipedes can have up to 354! Ask: "If we have 2 spiders, how many legs total?" (2 × 8 = 16). This introduces multiplication through concrete examples. Count legs in picture books or at the park.'
  ),
  q('m02', 'mathematics', [5, 6], 'Shapes',
    'How many sides does a triangle have?',
    ['2', '3', '4', '5'],
    1,
    'A triangle has 3 sides and 3 corners (vertices). "Tri" means three!',
    'The strongest structures in the world, like the Eiffel Tower, use triangles because they are the strongest shape!',
    'Basic shapes and their properties: triangle (3 sides), square (4 equal sides, 4 right angles), rectangle (4 sides, opposite sides equal), circle (no sides, no corners). Go on a "shape hunt" around your house or neighborhood. Ask: "What shape is the window? The clock? The stop sign?" This builds spatial awareness and geometry vocabulary.'
  ),
  q('m03', 'mathematics', [5, 6], 'Addition',
    'What is 3 + 4?',
    ['5', '6', '7', '8'],
    2,
    'Three plus four equals seven! You can count on your fingers: start at 3, count 4 more: 4, 5, 6, 7!',
    'The plus sign (+) was first used in a book in 1489, over 500 years ago!',
    'Addition strategies for beginners: counting all (count both groups from 1), counting on (start from the larger number and count up), using fingers, using objects (blocks, buttons). The commutative property: 3+4 = 4+3. Practice with real objects: "You have 3 apples and I give you 4 more. How many total?"'
  ),
  q('m04', 'mathematics', [5, 6], 'Patterns',
    'What number comes next: 2, 4, 6, 8, ___?',
    ['9', '10', '11', '12'],
    1,
    'Ten comes next! The pattern counts by 2s. This is called skip counting!',
    'Skip counting by 2s is actually the beginning of multiplication! 2, 4, 6, 8 is the same as 2×1, 2×2, 2×3, 2×4.',
    'Skip counting builds the foundation for multiplication. Practice skip counting by 2s, 5s, and 10s. Use physical objects: arrange pairs of socks (2, 4, 6...), stacks of 5 coins (5, 10, 15...). Number patterns also appear in nature: flower petals often come in patterns of 3, 5, 8, 13 (Fibonacci sequence).'
  ),
  q('m05', 'mathematics', [5, 6], 'Measurement',
    'Which is longer: a pencil or a school bus?',
    ['A pencil', 'A school bus', 'They are the same', 'Cannot tell'],
    1,
    'A school bus is much longer than a pencil! A bus is about 35 feet long, while a pencil is about 7 inches.',
    'The longest school bus ever made was 45 feet long and could carry 97 students!',
    'Measurement begins with comparison: longer/shorter, heavier/lighter, more/less. Then move to non-standard units ("How many pencils long is the table?") before standard units (inches, feet, centimeters). Practice: measure objects with hand spans, foot lengths, or paper clips. This builds intuitive understanding before formal measurement.'
  ),
  q('m06', 'mathematics', [5, 6], 'Counting',
    'What number comes after 19?',
    ['18', '21', '20', '29'],
    2,
    'Twenty (20) comes after 19! When we reach 19, the next number starts a new group of ten.',
    'The number system we use today (0-9) was invented in India over 1,500 years ago and brought to Europe by Arab traders!',
    'Place value is crucial: after 19, we go to 20 (two tens, zero ones). Practice counting beyond teens using a hundreds chart. Common struggles: teens are irregular in English (eleven, twelve vs. "oneteen, twoteen"). Use base-10 blocks: show that 20 is two rods of ten. This concept underpins all future math.'
  ),

  // Age 7-8
  q('m10', 'mathematics', [7, 8], 'Multiplication',
    'What is 6 × 4?',
    ['20', '22', '24', '28'],
    2,
    '6 × 4 = 24! Think of it as 6 groups of 4: 4 + 4 + 4 + 4 + 4 + 4 = 24.',
    'If you save 6 dollars every day for 4 days, you will have $24! Multiplication helps count things quickly.',
    'Multiplication is repeated addition. Strategies: skip counting (4, 8, 12, 16, 20, 24), grouping objects, arrays (6 rows of 4 dots). Key properties: commutative (6×4 = 4×6), associative ((2×3)×4 = 2×(3×4)), distributive (6×4 = 6×(2+2) = 12+12). Practice times tables daily with songs, games, or flashcards. Focus on patterns: 5s end in 0 or 5, 9s digits sum to 9.'
  ),
  q('m11', 'mathematics', [7, 8], 'Fractions',
    'If you eat half a pizza, what fraction did you eat?',
    ['1/4', '1/2', '1/3', '3/4'],
    1,
    'You ate 1/2 (one-half) of the pizza! A fraction shows a part of a whole.',
    'Pizza was one of the first foods used to teach fractions in schools! Sharing food fairly is all about fractions.',
    'A fraction represents a part of a whole: numerator (top, parts you have) / denominator (bottom, total equal parts). Half means dividing into 2 equal parts and taking 1. Use food for hands-on learning: cut an apple in halves, quarters. Compare fractions visually: which is bigger, 1/2 or 1/4? (Half a pizza vs a quarter). Build toward equivalent fractions: 1/2 = 2/4.'
  ),
  q('m12', 'mathematics', [7, 8], 'Geometry',
    'How many degrees are in a right angle?',
    ['45 degrees', '90 degrees', '180 degrees', '360 degrees'],
    1,
    'A right angle is exactly 90 degrees — it looks like the corner of a book or a door frame!',
    'Right angles are everywhere! The corners of most rooms, books, screens, and doors are all right angles.',
    'Angles measure rotation: right angle (90°), straight angle (180°), full turn (360°). Acute angles are less than 90°; obtuse angles are between 90° and 180°. Find angles at home: clock hands make different angles, corners of objects. Use two pencils as "arms" of an angle and physically show acute, right, and obtuse.'
  ),
  q('m13', 'mathematics', [7, 8], 'Time',
    'How many minutes are in one hour?',
    ['30 minutes', '60 minutes', '100 minutes', '45 minutes'],
    1,
    'There are 60 minutes in one hour! And there are 60 seconds in one minute.',
    'The ancient Babylonians chose 60 because it can be divided evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30!',
    'Time measurement: 60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day. Reading analog clocks: short hand = hours, long hand = minutes. Practice: "What time will it be in 30 minutes?" Use elapsed time problems in daily life: "The movie starts at 3:00 and lasts 90 minutes. When does it end?"'
  ),
  q('m14', 'mathematics', [7, 8], 'Subtraction',
    'What is 53 - 28?',
    ['23', '25', '35', '15'],
    1,
    '53 - 28 = 25! You can break it down: 53 - 20 = 33, then 33 - 8 = 25.',
    'Subtraction was the first math operation used in ancient trade. Merchants needed to calculate change!',
    'Multi-digit subtraction strategies: decomposition (break numbers apart: 53-28 = 53-20-8), regrouping/borrowing (traditional algorithm), counting up (28 + ? = 53, count: 28→30 is 2, 30→53 is 23, so 2+23=25), number line jumps. Practice with money: "You have 53 cents and spend 28 cents." Different strategies suit different children.'
  ),

  // Age 9-10
  q('m20', 'mathematics', [9, 10], 'Fractions and Decimals',
    'What is 3/4 as a decimal?',
    ['0.25', '0.50', '0.75', '0.34'],
    2,
    '3/4 as a decimal is 0.75! Divide the numerator (3) by the denominator (4): 3 ÷ 4 = 0.75.',
    'In ancient Egypt, fractions were always written with 1 on top (unit fractions). They wrote 3/4 as 1/2 + 1/4!',
    'Converting fractions to decimals: divide numerator by denominator. Common conversions to memorize: 1/4=0.25, 1/2=0.50, 3/4=0.75, 1/3≈0.33, 1/5=0.20. Decimals and fractions represent the same values in different forms. Practice: "Which is more, 0.6 or 3/5?" (They are equal!) Use money: $0.75 = 75/100 = 3/4 of a dollar.'
  ),
  q('m21', 'mathematics', [9, 10], 'Area and Perimeter',
    'What is the area of a rectangle that is 8 cm long and 5 cm wide?',
    ['13 cm²', '26 cm²', '40 cm²', '80 cm²'],
    2,
    'Area = length × width = 8 × 5 = 40 cm²! Area tells us how much space a flat shape covers.',
    'A football field has an area of about 5,351 square meters. That is about the size of 20 basketball courts!',
    'Area measures the space inside a 2D shape (in square units). Perimeter measures the distance around it. Rectangle: Area = l×w, Perimeter = 2(l+w). For this problem: Area = 8×5 = 40 cm², Perimeter = 2(8+5) = 26 cm. Practice: measure rooms at home and calculate area. "How many 1-foot tiles would cover this floor?"'
  ),
  q('m22', 'mathematics', [9, 10], 'Data and Graphs',
    'In a bar graph showing favorite fruits where apples has the tallest bar, what does this mean?',
    ['Apples are the biggest fruit', 'Most people chose apples', 'Apples are the healthiest', 'Apples cost the most'],
    1,
    'The tallest bar means apples were chosen by the most people! Bar graphs compare quantities visually.',
    'The first bar graph was created by William Playfair in 1786 to show trade data between countries!',
    'Graphs organize data visually for analysis. Types: bar graph (compare categories), line graph (show change over time), pie chart (show parts of a whole), pictograph (use pictures to represent data). Practice: survey family members on a topic (favorite color, pet, food) and create a bar graph together. Ask: "What can we learn from this graph?"'
  ),
  q('m23', 'mathematics', [9, 10], 'Pre-Algebra',
    'If 3 × n = 15, what is n?',
    ['3', '4', '5', '6'],
    2,
    'n = 5, because 3 × 5 = 15! Finding the unknown value is the beginning of algebra.',
    'The letter "x" became popular for unknowns because of a mistranslation of an Arabic math text!',
    'Variables represent unknown values. Solving equations means finding what value makes the equation true. Strategy: inverse operations. If 3×n=15, divide both sides by 3: n=15÷3=5. Check: 3×5=15 ✓. Use real problems: "You have 3 bags with equal candies, totaling 15. How many per bag?" This bridges arithmetic to algebraic thinking.'
  ),
  q('m24', 'mathematics', [9, 10], 'Division',
    'What is 144 ÷ 12?',
    ['10', '11', '12', '14'],
    2,
    '144 ÷ 12 = 12! This means 144 can be split into 12 equal groups of 12.',
    '144 is a very special number called a "gross" — and it is also a perfect square (12 × 12)!',
    'Division is splitting into equal groups or finding how many times one number fits into another. Strategies: repeated subtraction, partial quotients, long division algorithm. Relationship to multiplication: if 12×12=144, then 144÷12=12. Practice with real scenarios: "Share 144 stickers equally among 12 friends." Discuss remainders when division is not exact.'
  ),
];

export function getQuestionsForAge(age: Age, category?: STEMCategory): Question[] {
  return stemQuestions.filter(
    (q) =>
      age >= q.ageRange[0] &&
      age <= q.ageRange[1] &&
      (!category || q.category === category)
  );
}

export function getDailyQuestions(age: Age, category: STEMCategory, count: number = 5): Question[] {
  const available = getQuestionsForAge(age, category);
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getTopicsForAge(age: Age, category: STEMCategory): string[] {
  const questions = getQuestionsForAge(age, category);
  return [...new Set(questions.map((q) => q.topic))];
}

export function getCategoryInfo(category: STEMCategory): { name: string; icon: string; color: string; description: string } {
  const info: Record<STEMCategory, { name: string; icon: string; color: string; description: string }> = {
    science: {
      name: 'Science',
      icon: '🔬',
      color: '#22c55e',
      description: 'Discover how the world works through biology, chemistry, physics, and earth science!',
    },
    technology: {
      name: 'Technology',
      icon: '💻',
      color: '#3b82f6',
      description: 'Learn about computers, coding, the internet, and how digital tools shape our world!',
    },
    engineering: {
      name: 'Engineering',
      icon: '⚙️',
      color: '#f97316',
      description: 'Design, build, and solve problems like a real engineer!',
    },
    mathematics: {
      name: 'Mathematics',
      icon: '🔢',
      color: '#a855f7',
      description: 'Master numbers, patterns, shapes, and problem-solving!',
    },
  };
  return info[category];
}

export const parentLectureMaterials: Record<string, { title: string; ageRange: string; overview: string; keyPoints: string[]; activities: string[]; resources: string[] }> = {
  'Living Things': {
    title: 'Living vs Non-Living Things',
    ageRange: '5-6 years',
    overview: 'Children at this age are naturally curious about the world around them. This topic helps them categorize objects and understand the characteristics that define life.',
    keyPoints: [
      'Living things grow, reproduce, need food/energy, respond to stimuli, and are made of cells',
      'Non-living things do not grow on their own, do not need food, and do not reproduce',
      'Some things were once living (dead leaves, wooden furniture) — these are called "once living"',
      'Viruses are a tricky case — scientists debate whether they are truly alive!',
    ],
    activities: [
      'Nature walk: Collect items and sort them into living, non-living, and once-living',
      'Drawing activity: Draw a living thing and list what it needs to survive',
      'Garden project: Plant a seed and observe it growing over weeks',
    ],
    resources: ['National Geographic Kids: Life Science', 'PBS Kids: Nature Cat', 'SciShow Kids YouTube Channel'],
  },
  'Solar System': {
    title: 'Our Solar System',
    ageRange: '7-8 years',
    overview: 'The solar system captures children\'s imagination like few other topics. Learning about planets, the Sun, and space phenomena builds scientific curiosity and wonder.',
    keyPoints: [
      '8 planets orbit our Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
      'Inner planets (Mercury-Mars) are rocky; outer planets (Jupiter-Neptune) are gas/ice giants',
      'The Sun contains 99.86% of the solar system\'s mass',
      'Pluto was reclassified as a dwarf planet in 2006',
      'Distances in space are measured in astronomical units (AU) or light-years',
    ],
    activities: [
      'Scale model: Use fruits to show relative planet sizes (Sun=beach ball, Earth=pea, Jupiter=grapefruit)',
      'Planet report: Let your child research and present their favorite planet',
      'Night sky observation: Download a stargazing app and find planets together',
    ],
    resources: ['NASA Kids\' Club', 'National Geographic: Solar System 101', 'Crash Course Kids: Space'],
  },
  'Forces and Motion': {
    title: 'Forces and Motion',
    ageRange: '9-10 years',
    overview: 'Understanding forces and motion is fundamental to physics. Children can observe and test these concepts with everyday objects.',
    keyPoints: [
      'A force is a push or pull that can change an object\'s speed, direction, or shape',
      'Newton\'s First Law: Objects at rest stay at rest; objects in motion stay in motion (unless acted on by a force)',
      'Newton\'s Second Law: Force = Mass × Acceleration (heavier objects need more force)',
      'Newton\'s Third Law: Every action has an equal and opposite reaction',
      'Gravity, friction, air resistance, and magnetism are common forces',
    ],
    activities: [
      'Ramp experiment: Roll cars down ramps of different angles to explore gravity and friction',
      'Balloon rocket: Thread a string through a straw, tape a balloon to the straw, and release',
      'Friction test: Slide objects on different surfaces (carpet, tile, ice) to compare friction',
    ],
    resources: ['PhET Interactive Simulations (Forces)', 'Bill Nye the Science Guy: Motion', 'Khan Academy: Physics'],
  },
  'Coding Basics': {
    title: 'Introduction to Coding',
    ageRange: '7-8 years',
    overview: 'Coding teaches logical thinking, problem-solving, and creativity. Children this age can understand basic concepts through visual, block-based programming.',
    keyPoints: [
      'Code is a set of instructions that tells a computer what to do',
      'Sequence: Instructions must be in the correct order',
      'Loops: Repeat actions without rewriting instructions',
      'Conditionals: Make decisions based on conditions (if/then/else)',
      'Debugging: Finding and fixing errors is a normal, important part of coding',
    ],
    activities: [
      'Scratch Jr (ages 5-7) or Scratch (ages 8+): Free visual programming from MIT',
      'Unplugged coding: Write instructions for a family member to navigate a room blindfolded',
      'Code.org Hour of Code: Free guided coding activities with fun themes',
    ],
    resources: ['Scratch (scratch.mit.edu)', 'Code.org', 'Khan Academy: Computer Programming'],
  },
  'Simple Machines': {
    title: 'Simple Machines',
    ageRange: '7-8 years',
    overview: 'Simple machines are fundamental tools that make work easier by changing the direction or magnitude of force. They are everywhere in daily life.',
    keyPoints: [
      'Six simple machines: lever, pulley, wheel and axle, inclined plane, wedge, screw',
      'They reduce effort needed by trading force for distance (mechanical advantage)',
      'Complex machines (bicycle, crane) are combinations of simple machines',
      'Mechanical advantage = output force / input force',
    ],
    activities: [
      'Simple machine hunt: Find examples of each machine type around the house',
      'Build a lever: Use a ruler and a pencil as a fulcrum. Test lifting different weights',
      'Pulley system: Thread rope over a dowel to create a simple pulley for lifting objects',
    ],
    resources: ['Museum of Science & Industry virtual exhibits', 'STEM Engineering YouTube channels', 'Simple Machines physics simulations'],
  },
};
