import { Topic, Question, DailyChallenge, STEMCategory } from "@/lib/types";

/* ──────────────────────────────────────────────
   SCIENCE QUESTIONS  —  Age-graded
   ────────────────────────────────────────────── */

const scienceQuestions: Question[] = [
  // Age 5-6
  {
    id: "sci-1",
    type: "multiple_choice",
    category: "science",
    topic: "animals",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What do caterpillars turn into?",
    options: ["Butterflies", "Spiders", "Ants", "Birds"],
    correctAnswer: "Butterflies",
    explanation:
      "Caterpillars go through an amazing change called metamorphosis. They wrap themselves in a cocoon and come out as beautiful butterflies!",
    funFact: "A butterfly tastes with its feet!",
  },
  {
    id: "sci-2",
    type: "multiple_choice",
    category: "science",
    topic: "animals",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "Which animal is the tallest in the world?",
    options: ["Giraffe", "Elephant", "Horse", "Bear"],
    correctAnswer: "Giraffe",
    explanation:
      "Giraffes are the tallest animals! They can grow up to 18 feet tall. That's as tall as a two-story building!",
    funFact: "A giraffe's tongue is about 20 inches long and is purple-blue!",
  },
  {
    id: "sci-3",
    type: "true_false",
    category: "science",
    topic: "plants",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "Plants need sunlight to grow.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "Yes! Plants use sunlight to make their food through a process called photosynthesis. Without sunlight, plants can't grow!",
    funFact: "Sunflowers actually turn to face the sun as it moves across the sky!",
  },
  {
    id: "sci-4",
    type: "multiple_choice",
    category: "science",
    topic: "weather",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What falls from clouds when it rains?",
    options: ["Water drops", "Snowflakes", "Rocks", "Sand"],
    correctAnswer: "Water drops",
    explanation:
      "Rain is made of tiny water drops! Water goes up into the sky as vapor, forms clouds, and then falls back down as rain drops.",
    funFact: "A single raindrop falls at about 14 miles per hour!",
  },
  {
    id: "sci-5",
    type: "multiple_choice",
    category: "science",
    topic: "body",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "How many senses do humans have?",
    options: ["5", "3", "7", "10"],
    correctAnswer: "5",
    explanation:
      "We have 5 senses: sight (eyes), hearing (ears), smell (nose), taste (tongue), and touch (skin)!",
    funFact: "Your nose can remember 50,000 different smells!",
  },
  // Age 7-8
  {
    id: "sci-6",
    type: "multiple_choice",
    category: "science",
    topic: "solar_system",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "Which planet is closest to the Sun?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    correctAnswer: "Mercury",
    explanation:
      "Mercury is the closest planet to the Sun. It's also the smallest planet in our solar system!",
    funFact:
      "A day on Mercury lasts 59 Earth days, but a year is only 88 Earth days!",
  },
  {
    id: "sci-7",
    type: "multiple_choice",
    category: "science",
    topic: "solar_system",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "How many planets are in our solar system?",
    options: ["8", "9", "7", "10"],
    correctAnswer: "8",
    explanation:
      "There are 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Pluto was reclassified as a dwarf planet in 2006!",
    funFact: "Jupiter is so big that over 1,300 Earths could fit inside it!",
  },
  {
    id: "sci-8",
    type: "multiple_choice",
    category: "science",
    topic: "matter",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What are the three states of matter?",
    options: [
      "Solid, Liquid, Gas",
      "Hot, Cold, Warm",
      "Big, Medium, Small",
      "Hard, Soft, Squishy",
    ],
    correctAnswer: "Solid, Liquid, Gas",
    explanation:
      "Matter comes in three main states: Solid (like ice), Liquid (like water), and Gas (like steam). The same substance can change between states!",
    funFact: "There's actually a fourth state called plasma — that's what lightning and stars are made of!",
  },
  {
    id: "sci-9",
    type: "true_false",
    category: "science",
    topic: "earth",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "The Earth's core is hotter than the surface of the Sun.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "It's true! The Earth's inner core reaches about 10,800°F (6,000°C), which is as hot as the surface of the Sun!",
    funFact: "The Earth's core is mostly made of iron and nickel.",
  },
  {
    id: "sci-10",
    type: "multiple_choice",
    category: "science",
    topic: "ecosystems",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What do we call animals that eat only plants?",
    options: ["Herbivores", "Carnivores", "Omnivores", "Insectivores"],
    correctAnswer: "Herbivores",
    explanation:
      "Herbivores are animals that only eat plants. Examples include cows, rabbits, and deer!",
    funFact: "A cow has four stomachs to help it digest all the grass it eats!",
  },
  // Age 9-10
  {
    id: "sci-11",
    type: "multiple_choice",
    category: "science",
    topic: "chemistry",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What is the chemical formula for water?",
    options: ["H₂O", "CO₂", "O₂", "NaCl"],
    correctAnswer: "H₂O",
    explanation:
      "Water is H₂O — two hydrogen atoms bonded to one oxygen atom. Every water molecule is the same, whether it's in the ocean or in your glass!",
    funFact: "About 71% of the Earth's surface is covered in water!",
  },
  {
    id: "sci-12",
    type: "multiple_choice",
    category: "science",
    topic: "physics",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What force keeps us on the ground?",
    options: ["Gravity", "Magnetism", "Friction", "Wind"],
    correctAnswer: "Gravity",
    explanation:
      "Gravity is the force that pulls objects toward each other. Earth's gravity keeps us on the ground and keeps the Moon orbiting Earth!",
    funFact: "You would weigh about 6 times less on the Moon because it has less gravity!",
  },
  {
    id: "sci-13",
    type: "multiple_choice",
    category: "science",
    topic: "cells",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What is the basic unit of all living things?",
    options: ["Cell", "Atom", "Molecule", "Organ"],
    correctAnswer: "Cell",
    explanation:
      "Cells are the building blocks of all living things! Your body is made of about 37 trillion cells working together.",
    funFact: "Red blood cells live for about 120 days, but some brain cells last your entire life!",
  },
  {
    id: "sci-14",
    type: "multiple_choice",
    category: "science",
    topic: "light",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What are the colors of the rainbow in order?",
    options: [
      "Red, Orange, Yellow, Green, Blue, Indigo, Violet",
      "Red, Yellow, Blue, Green, Purple, Orange, Pink",
      "Blue, Green, Red, Yellow, Orange, Purple, White",
      "Violet, Blue, Green, Yellow, Orange, Red, Indigo",
    ],
    correctAnswer: "Red, Orange, Yellow, Green, Blue, Indigo, Violet",
    explanation:
      "The colors go ROY G BIV: Red, Orange, Yellow, Green, Blue, Indigo, Violet. White light splits into these colors when it passes through water drops!",
    funFact: "You can never reach the end of a rainbow because it moves as you move!",
  },
  {
    id: "sci-15",
    type: "true_false",
    category: "science",
    topic: "sound",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "Sound travels faster in water than in air.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "Sound travels about 4 times faster in water than in air! That's because water molecules are closer together, so vibrations pass between them more quickly.",
    funFact: "Whales can hear each other's songs from over 100 miles away underwater!",
  },
];

/* ──────────────────────────────────────────────
   TECHNOLOGY QUESTIONS
   ────────────────────────────────────────────── */

const techQuestions: Question[] = [
  // Age 5-6
  {
    id: "tech-1",
    type: "multiple_choice",
    category: "technology",
    topic: "devices",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What device do we use to talk to people far away?",
    options: ["Phone", "Toaster", "Lamp", "Chair"],
    correctAnswer: "Phone",
    explanation:
      "We use phones to talk to people far away! Phones send our voice through signals so others can hear us even from across the world.",
    funFact: "The first phone call was made in 1876 by Alexander Graham Bell!",
  },
  {
    id: "tech-2",
    type: "multiple_choice",
    category: "technology",
    topic: "devices",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What does a computer mouse help you do?",
    options: [
      "Point and click on things on screen",
      "Make phone calls",
      "Cook food",
      "Play music",
    ],
    correctAnswer: "Point and click on things on screen",
    explanation:
      "A computer mouse lets you move a pointer on the screen and click on things. It's named 'mouse' because the cord looked like a tail!",
    funFact: "The first computer mouse was made of wood in 1964!",
  },
  {
    id: "tech-3",
    type: "true_false",
    category: "technology",
    topic: "internet",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "The internet lets computers talk to each other.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "The internet is like a giant network that connects computers all around the world so they can share information!",
    funFact: "Over 5 billion people use the internet every day!",
  },
  {
    id: "tech-4",
    type: "multiple_choice",
    category: "technology",
    topic: "robots",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What is a robot?",
    options: [
      "A machine that can do tasks by itself",
      "A type of animal",
      "A kind of food",
      "A musical instrument",
    ],
    correctAnswer: "A machine that can do tasks by itself",
    explanation:
      "A robot is a machine programmed to do tasks automatically. Some robots help build cars, explore space, or even clean your house!",
    funFact: "There are robots on Mars right now, exploring the planet for us!",
  },
  // Age 7-8
  {
    id: "tech-5",
    type: "multiple_choice",
    category: "technology",
    topic: "coding",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What is coding?",
    options: [
      "Giving instructions to a computer",
      "Sending secret messages",
      "Drawing pictures",
      "Playing games",
    ],
    correctAnswer: "Giving instructions to a computer",
    explanation:
      "Coding is writing instructions that tell a computer what to do. Programmers use special languages like Python and Scratch to write code!",
    funFact: "The first programmer in history was Ada Lovelace, who lived in the 1800s!",
  },
  {
    id: "tech-6",
    type: "multiple_choice",
    category: "technology",
    topic: "coding",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "In coding, what is a 'bug'?",
    options: [
      "A mistake in the code",
      "A computer virus",
      "A type of robot",
      "A screen icon",
    ],
    correctAnswer: "A mistake in the code",
    explanation:
      "In programming, a 'bug' is a mistake or error in the code that makes the program not work correctly. Fixing bugs is called 'debugging'!",
    funFact:
      "The term 'bug' came from a real moth found inside a computer in 1947!",
  },
  {
    id: "tech-7",
    type: "multiple_choice",
    category: "technology",
    topic: "digital_safety",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What should you NEVER share online?",
    options: [
      "Your password and home address",
      "Your favorite color",
      "Your favorite animal",
      "A drawing you made",
    ],
    correctAnswer: "Your password and home address",
    explanation:
      "Never share personal information like passwords, home address, or phone numbers online. This keeps you safe!",
    funFact: "The most common password in the world is '123456' — that's not a safe one!",
  },
  // Age 9-10
  {
    id: "tech-8",
    type: "multiple_choice",
    category: "technology",
    topic: "algorithms",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What is an algorithm?",
    options: [
      "A step-by-step set of instructions to solve a problem",
      "A type of computer chip",
      "A programming language",
      "A kind of robot",
    ],
    correctAnswer: "A step-by-step set of instructions to solve a problem",
    explanation:
      "An algorithm is like a recipe — a step-by-step set of instructions to solve a problem or complete a task. Every app and game uses algorithms!",
    funFact: "The word 'algorithm' comes from al-Khwarizmi, a Persian mathematician from the 800s!",
  },
  {
    id: "tech-9",
    type: "multiple_choice",
    category: "technology",
    topic: "binary",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "Computers use binary code. What two digits does binary use?",
    options: ["0 and 1", "1 and 2", "A and B", "0 and 9"],
    correctAnswer: "0 and 1",
    explanation:
      "Binary code uses only two digits: 0 and 1. Every picture, video, and word on a computer is stored using combinations of 0s and 1s!",
    funFact: "The letter 'A' in binary is 01000001!",
  },
  {
    id: "tech-10",
    type: "multiple_choice",
    category: "technology",
    topic: "ai",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What does AI stand for?",
    options: [
      "Artificial Intelligence",
      "Automatic Internet",
      "Advanced Information",
      "Alien Investigation",
    ],
    correctAnswer: "Artificial Intelligence",
    explanation:
      "AI stands for Artificial Intelligence — it's when computers are designed to think and learn similar to how humans do!",
    funFact: "AI can now write stories, create art, and even help doctors find diseases!",
  },
];

/* ──────────────────────────────────────────────
   ENGINEERING QUESTIONS
   ────────────────────────────────────────────── */

const engineeringQuestions: Question[] = [
  // Age 5-6
  {
    id: "eng-1",
    type: "multiple_choice",
    category: "engineering",
    topic: "structures",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "Which shape is the strongest for building?",
    options: ["Triangle", "Circle", "Square", "Star"],
    correctAnswer: "Triangle",
    explanation:
      "Triangles are the strongest shape because they can't be pushed out of shape easily. That's why bridges use lots of triangles!",
    funFact: "The Eiffel Tower uses over 18,000 pieces of iron arranged in triangles!",
  },
  {
    id: "eng-2",
    type: "multiple_choice",
    category: "engineering",
    topic: "materials",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What material is a window usually made of?",
    options: ["Glass", "Wood", "Paper", "Fabric"],
    correctAnswer: "Glass",
    explanation:
      "Windows are made of glass because it's transparent — that means we can see through it while it still protects us from wind and rain!",
    funFact: "Glass is actually made from sand that's been heated up very hot!",
  },
  {
    id: "eng-3",
    type: "true_false",
    category: "engineering",
    topic: "machines",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "A wheel is a simple machine.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "Yes! A wheel and axle is one of six simple machines. Simple machines make work easier. Others include levers, pulleys, and ramps!",
    funFact: "The wheel was invented over 5,500 years ago!",
  },
  {
    id: "eng-4",
    type: "multiple_choice",
    category: "engineering",
    topic: "bridges",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What is the purpose of a bridge?",
    options: [
      "To help people cross over water or roads",
      "To store food",
      "To grow plants",
      "To keep animals",
    ],
    correctAnswer: "To help people cross over water or roads",
    explanation:
      "Bridges are built to help people, cars, and trains cross over rivers, roads, or valleys safely!",
    funFact: "The longest bridge in the world is in China and is over 100 miles long!",
  },
  // Age 7-8
  {
    id: "eng-5",
    type: "multiple_choice",
    category: "engineering",
    topic: "simple_machines",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "How many types of simple machines are there?",
    options: ["6", "3", "4", "10"],
    correctAnswer: "6",
    explanation:
      "There are 6 simple machines: lever, wheel and axle, pulley, inclined plane (ramp), wedge, and screw. All complex machines are made from these!",
    funFact: "A screw is actually just a ramp wrapped around a cylinder!",
  },
  {
    id: "eng-6",
    type: "multiple_choice",
    category: "engineering",
    topic: "design",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What is the first step in the engineering design process?",
    options: [
      "Identify the problem",
      "Build a prototype",
      "Test the design",
      "Pick colors",
    ],
    correctAnswer: "Identify the problem",
    explanation:
      "Engineers always start by understanding the problem they need to solve. Then they brainstorm ideas, design, build, test, and improve!",
    funFact: "Engineers redesigned the shape of airplane wings by studying how birds fly!",
  },
  {
    id: "eng-7",
    type: "multiple_choice",
    category: "engineering",
    topic: "electricity",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What do you need to make an electric circuit?",
    options: [
      "A battery, wires, and a light bulb",
      "Water and a cup",
      "Paper and scissors",
      "Magnets and sand",
    ],
    correctAnswer: "A battery, wires, and a light bulb",
    explanation:
      "A simple circuit needs a power source (battery), something to carry electricity (wires), and something to use it (like a light bulb)!",
    funFact: "Electricity travels at nearly the speed of light — about 186,000 miles per second!",
  },
  // Age 9-10
  {
    id: "eng-8",
    type: "multiple_choice",
    category: "engineering",
    topic: "aerospace",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What are the four forces that act on an airplane in flight?",
    options: [
      "Lift, Weight, Thrust, Drag",
      "Push, Pull, Spin, Stop",
      "Up, Down, Left, Right",
      "Speed, Height, Width, Depth",
    ],
    correctAnswer: "Lift, Weight, Thrust, Drag",
    explanation:
      "Four forces act on a plane: Lift (pushes up), Weight/Gravity (pulls down), Thrust (pushes forward), and Drag (pushes backward). A plane flies when lift beats weight!",
    funFact: "The Wright brothers' first flight lasted only 12 seconds!",
  },
  {
    id: "eng-9",
    type: "multiple_choice",
    category: "engineering",
    topic: "renewable_energy",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "Which of these is a renewable energy source?",
    options: ["Solar power", "Coal", "Natural gas", "Oil"],
    correctAnswer: "Solar power",
    explanation:
      "Solar power is renewable because the Sun keeps shining! Unlike coal, oil, and gas, renewable energy sources won't run out.",
    funFact: "In just one hour, enough sunlight hits Earth to power the whole world for a year!",
  },
  {
    id: "eng-10",
    type: "multiple_choice",
    category: "engineering",
    topic: "environmental",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What does the '3 Rs' stand for in environmental engineering?",
    options: [
      "Reduce, Reuse, Recycle",
      "Run, Rest, Repeat",
      "Read, wRite, aRithmetic",
      "Red, Ruby, Rose",
    ],
    correctAnswer: "Reduce, Reuse, Recycle",
    explanation:
      "The 3 Rs help protect our planet: Reduce what we use, Reuse items when possible, and Recycle materials into new products!",
    funFact: "Recycling one aluminum can saves enough energy to run a TV for 3 hours!",
  },
];

/* ──────────────────────────────────────────────
   MATH QUESTIONS
   ────────────────────────────────────────────── */

const mathQuestions: Question[] = [
  // Age 5-6
  {
    id: "math-1",
    type: "multiple_choice",
    category: "math",
    topic: "counting",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What comes after the number 7?",
    options: ["8", "6", "9", "5"],
    correctAnswer: "8",
    explanation: "After 7 comes 8! When we count up: 5, 6, 7, 8, 9, 10...",
    funFact: "The number 8 turned sideways looks like the infinity symbol ∞!",
  },
  {
    id: "math-2",
    type: "multiple_choice",
    category: "math",
    topic: "shapes",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "How many sides does a triangle have?",
    options: ["3", "4", "5", "2"],
    correctAnswer: "3",
    explanation:
      "A triangle has 3 sides. The word 'tri' means three! Can you find triangles around you?",
    funFact: "'Tri' means 3 in Greek — tricycle has 3 wheels, triceratops had 3 horns!",
  },
  {
    id: "math-3",
    type: "multiple_choice",
    category: "math",
    topic: "addition",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What is 2 + 3?",
    options: ["5", "4", "6", "3"],
    correctAnswer: "5",
    explanation:
      "2 + 3 = 5! If you have 2 apples and get 3 more, you have 5 apples. You can count on your fingers!",
    funFact: "Your hand has 5 fingers — that's 2 + 3!",
  },
  {
    id: "math-4",
    type: "multiple_choice",
    category: "math",
    topic: "patterns",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "What comes next in the pattern? 🔴🔵🔴🔵🔴___",
    options: ["🔵", "🔴", "🟢", "🟡"],
    correctAnswer: "🔵",
    explanation:
      "The pattern is red, blue, red, blue, red... so the next one is blue! Patterns repeat in the same order.",
    funFact: "Patterns are everywhere in nature — like the spiral in a sunflower!",
  },
  {
    id: "math-5",
    type: "multiple_choice",
    category: "math",
    topic: "comparison",
    difficulty: "easy",
    ageMin: 5,
    ageMax: 6,
    question: "Which number is bigger: 9 or 4?",
    options: ["9", "4", "They are equal", "Neither"],
    correctAnswer: "9",
    explanation: "9 is bigger than 4! When you count up from 1, 9 comes after 4, so it's bigger.",
    funFact: "The biggest number with a name is a googolplex — it has so many zeros you couldn't write them all!",
  },
  // Age 7-8
  {
    id: "math-6",
    type: "multiple_choice",
    category: "math",
    topic: "multiplication",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What is 6 × 4?",
    options: ["24", "20", "28", "18"],
    correctAnswer: "24",
    explanation:
      "6 × 4 = 24! Think of it as 6 groups of 4: 4 + 4 + 4 + 4 + 4 + 4 = 24. Or 4 groups of 6!",
    funFact: "There are 24 hours in a day — that's 6 × 4!",
  },
  {
    id: "math-7",
    type: "multiple_choice",
    category: "math",
    topic: "fractions",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "If you cut a pizza into 4 equal slices and eat 1, what fraction is left?",
    options: ["3/4", "1/4", "2/4", "1/2"],
    correctAnswer: "3/4",
    explanation:
      "If you had 4 slices and ate 1, there are 3 slices left out of 4. That's 3/4 (three fourths) of the pizza!",
    funFact: "The word 'fraction' comes from a Latin word meaning 'broken'!",
  },
  {
    id: "math-8",
    type: "multiple_choice",
    category: "math",
    topic: "geometry",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "What do you call the distance around a shape?",
    options: ["Perimeter", "Area", "Volume", "Radius"],
    correctAnswer: "Perimeter",
    explanation:
      "The perimeter is the total distance around the outside of a shape. To find it, you add up the lengths of all the sides!",
    funFact: "The word 'perimeter' comes from Greek words meaning 'around' and 'measure'!",
  },
  {
    id: "math-9",
    type: "multiple_choice",
    category: "math",
    topic: "time",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "How many minutes are in one hour?",
    options: ["60", "30", "100", "45"],
    correctAnswer: "60",
    explanation:
      "There are 60 minutes in 1 hour. And there are 60 seconds in 1 minute!",
    funFact: "The Babylonians used a base-60 number system, which is why we have 60 seconds and 60 minutes!",
  },
  {
    id: "math-10",
    type: "multiple_choice",
    category: "math",
    topic: "measurement",
    difficulty: "medium",
    ageMin: 7,
    ageMax: 8,
    question: "How many centimeters are in 1 meter?",
    options: ["100", "10", "1000", "50"],
    correctAnswer: "100",
    explanation:
      "There are 100 centimeters in 1 meter. 'Centi' means one hundredth!",
    funFact: "A meter was originally defined as one ten-millionth of the distance from the equator to the North Pole!",
  },
  // Age 9-10
  {
    id: "math-11",
    type: "multiple_choice",
    category: "math",
    topic: "algebra",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "If x + 5 = 12, what is x?",
    options: ["7", "5", "12", "17"],
    correctAnswer: "7",
    explanation:
      "To find x, subtract 5 from both sides: x = 12 - 5 = 7. You can check: 7 + 5 = 12 ✓",
    funFact: "The letter 'x' has been used for unknowns since the 1600s!",
  },
  {
    id: "math-12",
    type: "multiple_choice",
    category: "math",
    topic: "decimals",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What is 0.5 as a fraction?",
    options: ["1/2", "1/3", "1/4", "1/5"],
    correctAnswer: "1/2",
    explanation:
      "0.5 means 5 tenths, which simplifies to 1/2 (one half). So 0.5 = 5/10 = 1/2!",
    funFact: "The decimal system was invented in India over 1,500 years ago!",
  },
  {
    id: "math-13",
    type: "multiple_choice",
    category: "math",
    topic: "area",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "What is the area of a rectangle with length 8 and width 5?",
    options: ["40", "26", "13", "35"],
    correctAnswer: "40",
    explanation:
      "Area of a rectangle = length × width = 8 × 5 = 40 square units. Area measures the space inside a shape!",
    funFact: "A football field is about 5,333 square yards — that's a lot of area!",
  },
  {
    id: "math-14",
    type: "multiple_choice",
    category: "math",
    topic: "probability",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "If you flip a fair coin, what is the probability of getting heads?",
    options: ["1/2", "1/4", "1/3", "1/6"],
    correctAnswer: "1/2",
    explanation:
      "A fair coin has 2 sides — heads and tails. So the probability of heads is 1 out of 2, or 1/2 (50%)!",
    funFact: "If you flip a coin 1,000 times, you'll get very close to 500 heads and 500 tails!",
  },
  {
    id: "math-15",
    type: "multiple_choice",
    category: "math",
    topic: "prime_numbers",
    difficulty: "hard",
    ageMin: 9,
    ageMax: 10,
    question: "Which of these is a prime number?",
    options: ["7", "4", "6", "9"],
    correctAnswer: "7",
    explanation:
      "7 is prime because it can only be divided evenly by 1 and itself. 4, 6, and 9 can be divided by other numbers too.",
    funFact: "The largest known prime number has over 24 million digits!",
  },
];

export const allQuestions: Question[] = [
  ...scienceQuestions,
  ...techQuestions,
  ...engineeringQuestions,
  ...mathQuestions,
];

export function getQuestionsForAge(age: number): Question[] {
  return allQuestions.filter((q) => age >= q.ageMin && age <= q.ageMax);
}

export function getQuestionsForAgeAndCategory(
  age: number,
  category: STEMCategory
): Question[] {
  return allQuestions.filter(
    (q) => age >= q.ageMin && age <= q.ageMax && q.category === category
  );
}

export function getRandomQuestions(
  age: number,
  count: number,
  category?: STEMCategory
): Question[] {
  const pool = category
    ? getQuestionsForAgeAndCategory(age, category)
    : getQuestionsForAge(age);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/* ──────────────────────────────────────────────
   TOPICS WITH PARENT GUIDES
   ────────────────────────────────────────────── */

export const topics: Topic[] = [
  // SCIENCE TOPICS
  {
    id: "animals-life",
    name: "Animal Kingdom",
    category: "science",
    ageMin: 5,
    ageMax: 7,
    description: "Learn about amazing animals and how they live!",
    icon: "🦁",
    questions: scienceQuestions.filter((q) => q.topic === "animals"),
    parentGuide: {
      overview:
        "This topic introduces children to the animal kingdom, covering basic animal classification, habitats, and life cycles. The focus is on sparking curiosity about the natural world.",
      keyConceptsToExplain: [
        "Animals can be classified by what they eat (herbivores, carnivores, omnivores)",
        "Metamorphosis — how some animals change form (caterpillar to butterfly)",
        "Different habitats: ocean, forest, desert, arctic",
        "Basic food chains: sun → plants → herbivores → carnivores",
      ],
      realWorldExamples: [
        "Visit a local zoo or aquarium and discuss different animals",
        "Watch birds in your backyard and discuss what they eat",
        "Look for insects in the garden and observe their behavior",
      ],
      activitiesAtHome: [
        "Create an animal habitat diorama using a shoebox",
        "Start an animal fact journal with drawings",
        "Sort toy animals by habitat, diet, or number of legs",
        "Grow caterpillars into butterflies with a butterfly kit",
      ],
      talkingPoints: [
        "What's your favorite animal? What does it eat? Where does it live?",
        "How do animals protect themselves from predators?",
        "Why do some animals migrate or hibernate?",
      ],
      commonMisconceptions: [
        "Not all dinosaurs are extinct — birds are living dinosaurs!",
        "Spiders are not insects — they're arachnids (8 legs vs 6)",
        "Bats are not birds — they're mammals",
      ],
      furtherResources: [
        "National Geographic Kids website",
        "Magic School Bus series (books and TV show)",
        "BBC Earth videos for kids",
      ],
    },
  },
  {
    id: "solar-system",
    name: "Our Solar System",
    category: "science",
    ageMin: 7,
    ageMax: 10,
    description: "Explore planets, stars, and the wonders of space!",
    icon: "🪐",
    questions: scienceQuestions.filter(
      (q) => q.topic === "solar_system"
    ),
    parentGuide: {
      overview:
        "This topic covers our solar system: the Sun, 8 planets, moons, and other space objects. Children learn planetary order, basic characteristics, and space exploration.",
      keyConceptsToExplain: [
        "The Sun is a star at the center of our solar system",
        "Planet order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune",
        "Inner rocky planets vs outer gas giants",
        "Earth's place in the solar system and why it supports life",
        "The Moon's phases and how it orbits Earth",
      ],
      realWorldExamples: [
        "Go stargazing on a clear night — find planets and constellations",
        "Use a telescope or binoculars to see the Moon's craters",
        "Track the Moon's phases over a month on a calendar",
      ],
      activitiesAtHome: [
        "Build a scale model of the solar system using fruits",
        "Create a planet fact card for each planet",
        "Use a flashlight and ball to demonstrate Moon phases",
        "Make a paper plate solar system mobile",
      ],
      talkingPoints: [
        "Why can't we live on other planets (yet)?",
        "What would it be like to visit Mars?",
        "Why do we send robots to explore space?",
      ],
      commonMisconceptions: [
        "Pluto is not a planet — it was reclassified as a dwarf planet in 2006",
        "Stars don't actually twinkle — it's Earth's atmosphere bending the light",
        "The Sun is not on fire — it generates energy through nuclear fusion",
      ],
      furtherResources: [
        "NASA Kids' Club website",
        "Stellarium (free planetarium software)",
        "The Magic School Bus: Lost in the Solar System",
      ],
    },
  },
  {
    id: "chemistry-basics",
    name: "Chemistry Fun",
    category: "science",
    ageMin: 9,
    ageMax: 10,
    description: "Discover what everything is made of!",
    icon: "⚗️",
    questions: scienceQuestions.filter(
      (q) => q.topic === "chemistry" || q.topic === "matter"
    ),
    parentGuide: {
      overview:
        "This topic introduces basic chemistry concepts: atoms, molecules, states of matter, and simple chemical reactions. The focus is on making chemistry tangible and fun.",
      keyConceptsToExplain: [
        "Everything is made of tiny particles called atoms",
        "Atoms combine to form molecules (H₂O is 2 hydrogen + 1 oxygen)",
        "Three states of matter: solid, liquid, gas",
        "Chemical reactions: when substances combine to make something new",
        "The periodic table organizes all known elements",
      ],
      realWorldExamples: [
        "Mixing baking soda and vinegar to see a chemical reaction",
        "Watching ice melt (solid → liquid) and water boil (liquid → gas)",
        "Dissolving salt or sugar in water",
      ],
      activitiesAtHome: [
        "Baking soda and vinegar volcano experiment",
        "Make a density tower with different liquids (honey, water, oil)",
        "Grow crystals from salt or sugar solutions",
        "Make slime to explore polymers",
      ],
      talkingPoints: [
        "What happens to water when you heat it or freeze it?",
        "Why does mixing some things make new things?",
        "What's the smallest thing in the universe?",
      ],
      commonMisconceptions: [
        "Atoms are not the smallest particles — they contain protons, neutrons, and electrons",
        "Chemical reactions don't destroy matter — atoms rearrange",
        "Not all gases are invisible — chlorine is yellow-green",
      ],
      furtherResources: [
        "MEL Chemistry sets for kids",
        "Bill Nye the Science Guy episodes",
        "Periodic Table interactive apps",
      ],
    },
  },
  // TECHNOLOGY TOPICS
  {
    id: "intro-computers",
    name: "Computer Basics",
    category: "technology",
    ageMin: 5,
    ageMax: 7,
    description: "Learn about computers and how they help us!",
    icon: "💻",
    questions: techQuestions.filter(
      (q) => q.topic === "devices" || q.topic === "internet"
    ),
    parentGuide: {
      overview:
        "This topic introduces children to basic computer concepts: what computers are, how they work, input/output devices, and the internet. The goal is building digital literacy.",
      keyConceptsToExplain: [
        "A computer is a machine that follows instructions to process information",
        "Input devices (keyboard, mouse) let us give information to the computer",
        "Output devices (screen, speakers) let the computer show us information",
        "The internet connects computers worldwide to share information",
      ],
      realWorldExamples: [
        "Show how a tablet responds to touch (input → output)",
        "Point out computers in everyday life: phones, cars, washing machines",
        "Explain how you video call relatives using the internet",
      ],
      activitiesAtHome: [
        "Play a simple typing game together",
        "Draw a picture of a computer and label its parts",
        "Role-play: one person is the 'programmer' giving instructions, the other is the 'computer'",
      ],
      talkingPoints: [
        "What devices around our house have computers in them?",
        "How does the internet help people?",
        "What would life be like without computers?",
      ],
      commonMisconceptions: [
        "Computers don't think like humans — they follow programmed instructions",
        "WiFi is not the same as the internet — WiFi is just how your device connects",
        "Deleting a file doesn't always mean it's gone forever",
      ],
      furtherResources: [
        "Code.org - free coding courses for kids",
        "ScratchJr app for ages 5-7",
        "Hello Ruby book series by Linda Liukas",
      ],
    },
  },
  {
    id: "coding-basics",
    name: "Learn to Code",
    category: "technology",
    ageMin: 7,
    ageMax: 10,
    description: "Start your coding adventure with fun challenges!",
    icon: "🧑‍💻",
    questions: techQuestions.filter(
      (q) => q.topic === "coding" || q.topic === "algorithms"
    ),
    parentGuide: {
      overview:
        "This topic introduces programming concepts through fun analogies. Children learn about sequences, loops, conditions, and debugging — the building blocks of all code.",
      keyConceptsToExplain: [
        "Code is a set of instructions for a computer, like a recipe",
        "Sequences: steps that happen one after another",
        "Loops: repeating the same steps multiple times",
        "Conditionals: IF this happens, THEN do that",
        "Debugging: finding and fixing mistakes in code",
      ],
      realWorldExamples: [
        "Following a recipe is like running a program — steps in order",
        "Brushing your teeth is a loop — you repeat the motion many times",
        "Getting dressed uses conditions — IF it's cold, THEN wear a coat",
      ],
      activitiesAtHome: [
        "Try Scratch (scratch.mit.edu) — a visual programming language",
        "Write 'code' for making a sandwich — instructions a robot could follow",
        "Play robot game: give step-by-step directions to navigate a room",
        "Try Code.org Hour of Code activities together",
      ],
      talkingPoints: [
        "Can you give me exact instructions to make toast?",
        "What job would you want a robot to do?",
        "How do you think your favorite game was made?",
      ],
      commonMisconceptions: [
        "Coding isn't just typing — it's problem-solving and creativity",
        "You don't need to be good at math to learn coding",
        "There are many programming languages — you can learn any one",
      ],
      furtherResources: [
        "Scratch - scratch.mit.edu",
        "Code.org",
        "Tynker coding platform",
        "Minecraft Education Edition",
      ],
    },
  },
  // ENGINEERING TOPICS
  {
    id: "building-structures",
    name: "Amazing Structures",
    category: "engineering",
    ageMin: 5,
    ageMax: 8,
    description: "Build strong bridges and tall towers!",
    icon: "🏗️",
    questions: engineeringQuestions.filter(
      (q) => q.topic === "structures" || q.topic === "bridges" || q.topic === "materials"
    ),
    parentGuide: {
      overview:
        "This topic introduces structural engineering concepts: why some shapes are strong, what materials are used, and how engineers design buildings and bridges.",
      keyConceptsToExplain: [
        "Triangles are the strongest shape in engineering",
        "Different materials have different properties (strength, flexibility, weight)",
        "Engineers test their designs before building the real thing",
        "Gravity, wind, and weight all affect structures",
      ],
      realWorldExamples: [
        "Point out triangles in bridges, roofs, and cranes",
        "Compare materials: bend a stick vs. a straw vs. a pipe cleaner",
        "Visit a construction site (safely!) and observe the building process",
      ],
      activitiesAtHome: [
        "Build a bridge from popsicle sticks and test how much weight it holds",
        "Create the tallest tower possible using only spaghetti and marshmallows",
        "Design a house using cardboard boxes",
        "Build with LEGO and discuss why some designs are sturdier",
      ],
      talkingPoints: [
        "Why don't tall buildings fall over?",
        "What makes one bridge stronger than another?",
        "What would you build if you were an engineer?",
      ],
      commonMisconceptions: [
        "Bigger isn't always stronger — design matters more than size",
        "Engineers don't just build buildings — they design everything from toys to spacecraft",
        "Failure is part of engineering — testing and improving is the process",
      ],
      furtherResources: [
        "LEGO Education sets",
        "Building Big by David Macaulay (book/PBS series)",
        "K'Nex building sets",
      ],
    },
  },
  {
    id: "energy-environment",
    name: "Energy & Our Planet",
    category: "engineering",
    ageMin: 8,
    ageMax: 10,
    description: "Learn about energy and saving our planet!",
    icon: "🌍",
    questions: engineeringQuestions.filter(
      (q) =>
        q.topic === "renewable_energy" ||
        q.topic === "environmental" ||
        q.topic === "electricity"
    ),
    parentGuide: {
      overview:
        "This topic covers energy sources, electricity basics, renewable energy, and environmental responsibility. Children learn how energy powers our world and how we can protect the planet.",
      keyConceptsToExplain: [
        "Energy makes things move, light up, or heat up",
        "Renewable vs non-renewable energy sources",
        "How electricity travels from power plants to our homes",
        "Why saving energy and reducing waste matters",
        "The greenhouse effect and climate change (age-appropriate)",
      ],
      realWorldExamples: [
        "Look at your electricity bill together and discuss energy usage",
        "Find solar panels or wind turbines in your area",
        "Track recycling at home for a week",
      ],
      activitiesAtHome: [
        "Build a simple circuit with a battery, wire, and LED",
        "Make a pinwheel to demonstrate wind energy",
        "Create a solar oven from a pizza box",
        "Do a home energy audit — find ways to save electricity",
      ],
      talkingPoints: [
        "Where does the electricity in our house come from?",
        "Why is recycling important?",
        "What can our family do to help the planet?",
      ],
      commonMisconceptions: [
        "Wind and solar energy do work on cloudy/calm days — just less efficiently",
        "Recycling alone isn't enough — reducing use comes first",
        "Electric cars still need energy — the question is where that energy comes from",
      ],
      furtherResources: [
        "Energy Star Kids website",
        "National Geographic: Climate Change for Kids",
        "Snap Circuits electronic building kits",
      ],
    },
  },
  // MATH TOPICS
  {
    id: "numbers-counting",
    name: "Numbers & Counting",
    category: "math",
    ageMin: 5,
    ageMax: 6,
    description: "Count, compare, and play with numbers!",
    icon: "🔢",
    questions: mathQuestions.filter(
      (q) =>
        q.topic === "counting" ||
        q.topic === "addition" ||
        q.topic === "comparison" ||
        q.topic === "patterns"
    ),
    parentGuide: {
      overview:
        "This topic builds number sense: counting, comparing numbers, simple addition, and recognizing patterns. These are foundational skills for all future math.",
      keyConceptsToExplain: [
        "Numbers represent quantities — connect numbers to real objects",
        "Counting sequence and what 'more' and 'less' mean",
        "Addition is putting groups together",
        "Patterns repeat in a predictable way",
      ],
      realWorldExamples: [
        "Count items at the grocery store",
        "Compare prices — which costs more?",
        "Find patterns in floor tiles, wallpaper, or fabric",
      ],
      activitiesAtHome: [
        "Count everyday objects: toys, stairs, books",
        "Play dice games that involve adding numbers",
        "Create patterns with colored blocks or stickers",
        "Use cooking to practice measuring and counting",
      ],
      talkingPoints: [
        "How many ____ do you see? Can you count them?",
        "If you have 3 cookies and I give you 2 more, how many do you have?",
        "What comes next in this pattern?",
      ],
      commonMisconceptions: [
        "Children may recite numbers without understanding quantity — use objects",
        "Zero is a number too — it means 'none'",
        "The = sign means 'is the same as', not 'the answer is'",
      ],
      furtherResources: [
        "Numberblocks (CBeebies TV show)",
        "Khan Academy Kids app",
        "Bedtime Math book series",
      ],
    },
  },
  {
    id: "shapes-geometry",
    name: "Shapes & Space",
    category: "math",
    ageMin: 5,
    ageMax: 8,
    description: "Discover the world of shapes and geometry!",
    icon: "📐",
    questions: mathQuestions.filter(
      (q) =>
        q.topic === "shapes" || q.topic === "geometry" || q.topic === "measurement"
    ),
    parentGuide: {
      overview:
        "This topic covers 2D and 3D shapes, their properties, measurement, and basic geometry concepts like perimeter and area for older children.",
      keyConceptsToExplain: [
        "2D shapes are flat (circle, square, triangle) and 3D shapes have depth (sphere, cube, pyramid)",
        "Shapes have properties: sides, corners/vertices, edges",
        "Perimeter = distance around a shape",
        "Area = space inside a shape (for ages 8+)",
        "We measure using standard units (cm, m, inches, feet)",
      ],
      realWorldExamples: [
        "Find shapes in architecture: rectangular doors, circular clocks",
        "Measure rooms, furniture, or your height",
        "Look at a globe (sphere) vs a map (rectangle)",
      ],
      activitiesAtHome: [
        "Go on a shape hunt around the house or neighborhood",
        "Build 3D shapes from toothpicks and marshmallows",
        "Measure the perimeter of your bedroom",
        "Create shape art using only geometric shapes",
      ],
      talkingPoints: [
        "What shape is this object? How do you know?",
        "How is a square different from a rectangle?",
        "How would you measure this room?",
      ],
      commonMisconceptions: [
        "A square IS a rectangle — but a rectangle is not always a square",
        "Corners and vertices are the same thing",
        "Rotating a shape doesn't change what shape it is",
      ],
      furtherResources: [
        "Pattern Blocks virtual manipulatives",
        "The Greedy Triangle by Marilyn Burns",
        "Geometry Dash (game) for spatial awareness",
      ],
    },
  },
  {
    id: "advanced-math",
    name: "Math Mastery",
    category: "math",
    ageMin: 9,
    ageMax: 10,
    description: "Tackle algebra, fractions, and probability!",
    icon: "🧮",
    questions: mathQuestions.filter(
      (q) =>
        q.topic === "algebra" ||
        q.topic === "decimals" ||
        q.topic === "area" ||
        q.topic === "probability" ||
        q.topic === "prime_numbers"
    ),
    parentGuide: {
      overview:
        "This topic covers advanced math concepts: basic algebra, fractions and decimals, area calculations, probability, and prime numbers. These prepare children for middle school math.",
      keyConceptsToExplain: [
        "Variables (like x) represent unknown numbers we can find",
        "Fractions and decimals are different ways to show parts of a whole",
        "Area = length × width for rectangles",
        "Probability measures how likely something is to happen",
        "Prime numbers have exactly two factors: 1 and themselves",
      ],
      realWorldExamples: [
        "Splitting a pizza demonstrates fractions",
        "Weather forecasts use probability (70% chance of rain)",
        "Calculating area when painting a wall or buying carpet",
      ],
      activitiesAtHome: [
        "Use cooking recipes to practice fractions (half a cup, etc.)",
        "Calculate the area of rooms to compare sizes",
        "Flip coins and roll dice to explore probability",
        "Play card games that involve math strategy",
      ],
      talkingPoints: [
        "If half of your friends want pizza and half want tacos, what fraction is that?",
        "What are the chances it will rain tomorrow? How do we know?",
        "Can you figure out the mystery number in this equation?",
      ],
      commonMisconceptions: [
        "Fractions with bigger denominators aren't necessarily bigger (1/3 > 1/4)",
        "Probability of 50% doesn't mean it will happen exactly half the time",
        "Negative numbers are real — they represent 'less than zero'",
      ],
      furtherResources: [
        "Khan Academy (free math courses)",
        "Prodigy Math Game",
        "Math Olympiad practice problems",
      ],
    },
  },
];

export function getTopicsForAge(age: number): Topic[] {
  return topics.filter((t) => age >= t.ageMin && age <= t.ageMax);
}

export function getTopicsByCategory(
  age: number,
  category: STEMCategory
): Topic[] {
  return topics.filter(
    (t) => age >= t.ageMin && age <= t.ageMax && t.category === category
  );
}

/* ──────────────────────────────────────────────
   DAILY CHALLENGES
   ────────────────────────────────────────────── */

const dailyThemes = [
  { theme: "Space Explorer Day", themeEmoji: "🚀" },
  { theme: "Ocean Discovery Day", themeEmoji: "🌊" },
  { theme: "Math Wizard Day", themeEmoji: "🧙" },
  { theme: "Inventor's Lab Day", themeEmoji: "💡" },
  { theme: "Nature Detective Day", themeEmoji: "🌿" },
  { theme: "Robot Builder Day", themeEmoji: "🤖" },
  { theme: "Code Cracker Day", themeEmoji: "🔐" },
  { theme: "Dino Discovery Day", themeEmoji: "🦕" },
  { theme: "Weather Watcher Day", themeEmoji: "⛈️" },
  { theme: "Super Scientist Day", themeEmoji: "🔬" },
  { theme: "Geometry Galaxy Day", themeEmoji: "📐" },
  { theme: "Earth Hero Day", themeEmoji: "🌍" },
  { theme: "Chemistry Quest Day", themeEmoji: "⚗️" },
  { theme: "Animal Safari Day", themeEmoji: "🦁" },
];

export function getDailyChallenge(age: number): DailyChallenge {
  const today = new Date();
  const dayOfYear =
    Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        86400000
    );
  const themeIndex = dayOfYear % dailyThemes.length;
  const { theme, themeEmoji } = dailyThemes[themeIndex];

  const questions = getRandomQuestions(age, 5);

  return {
    date: today.toISOString().split("T")[0],
    questions,
    theme,
    themeEmoji,
    bonusXP: 50,
  };
}
