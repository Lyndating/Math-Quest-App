/*
  Question data is kept separate from the app logic so new Year 5-6 packs can
  be added by teachers or parents without touching the quiz engine.
*/
window.MATH_QUESTIONS = [
  {
    topic: "Fractions",
    packs: ["mixed"],
    question: "Which fraction is equivalent to 3/4?",
    answers: ["6/8", "5/8", "7/12", "9/16"],
    correct: 0,
    explanation: "Multiplying the top and bottom of 3/4 by 2 gives 6/8."
  },
  {
    topic: "Fractions",
    packs: ["mixed", "number"],
    question: "What is 2/5 of 35?",
    answers: ["7", "12", "14", "17"],
    correct: 2,
    explanation: "One fifth of 35 is 7, so two fifths is 14."
  },
  {
    topic: "Fractions",
    packs: ["mixed"],
    question: "Add 1/3 + 1/6.",
    answers: ["1/9", "1/2", "2/6", "2/9"],
    correct: 1,
    explanation: "1/3 is the same as 2/6, and 2/6 + 1/6 = 3/6 = 1/2."
  },
  {
    topic: "Decimals",
    packs: ["mixed", "number"],
    question: "Which number is the same as 4.70?",
    answers: ["4.7", "47", "4.07", "470"],
    correct: 0,
    explanation: "A zero at the end of a decimal does not change its value."
  },
  {
    topic: "Decimals",
    packs: ["mixed", "number"],
    question: "What is 6.25 + 1.4?",
    answers: ["7.29", "7.65", "7.45", "8.05"],
    correct: 1,
    explanation: "Line up the decimal points: 6.25 + 1.40 = 7.65."
  },
  {
    topic: "Decimals",
    packs: ["mixed", "number"],
    question: "Round 8.746 to the nearest tenth.",
    answers: ["8.7", "8.8", "8.75", "9.0"],
    correct: 0,
    explanation: "The hundredths digit is 4, so keep the tenths digit. The nearest tenth is 8.7."
  },
  {
    topic: "Place Value",
    packs: ["mixed", "number"],
    question: "In 58,392, what is the value of the 8?",
    answers: ["8", "80", "800", "8,000"],
    correct: 3,
    explanation: "The 8 is in the thousands place, so it is worth 8,000."
  },
  {
    topic: "Multiples",
    packs: ["mixed", "number"],
    question: "Which number is a common multiple of 6 and 8?",
    answers: ["14", "18", "24", "30"],
    correct: 2,
    explanation: "24 is in both the 6 times table and the 8 times table."
  },
  {
    topic: "Factors",
    packs: ["number"],
    question: "Which pair are both factors of 36?",
    answers: ["5 and 9", "4 and 9", "7 and 12", "8 and 10"],
    correct: 1,
    explanation: "36 can be divided evenly by both 4 and 9."
  },
  {
    topic: "Operations",
    packs: ["mixed", "number"],
    question: "Calculate 48 x 6.",
    answers: ["248", "278", "288", "308"],
    correct: 2,
    explanation: "48 x 6 = 40 x 6 + 8 x 6 = 240 + 48 = 288."
  },
  {
    topic: "Operations",
    packs: ["mixed", "number"],
    question: "What is 936 divided by 9?",
    answers: ["94", "104", "106", "114"],
    correct: 1,
    explanation: "9 x 104 = 936, so 936 divided by 9 is 104."
  },
  {
    topic: "Order",
    packs: ["number"],
    question: "What is 7 + 3 x 5?",
    answers: ["50", "22", "35", "20"],
    correct: 1,
    explanation: "Multiplication comes first: 3 x 5 = 15, then 7 + 15 = 22."
  },
  {
    topic: "Percentages",
    packs: ["mixed", "number"],
    question: "What is 25% of 80?",
    answers: ["15", "20", "25", "40"],
    correct: 1,
    explanation: "25% is one quarter, and one quarter of 80 is 20."
  },
  {
    topic: "Money",
    packs: ["mixed"],
    question: "Mia buys 3 notebooks for $2.50 each. How much does she spend?",
    answers: ["$5.50", "$6.50", "$7.50", "$8.00"],
    correct: 2,
    explanation: "3 x $2.50 = $7.50."
  },
  {
    topic: "Time",
    packs: ["mixed", "space"],
    question: "A movie starts at 3:25 pm and lasts 95 minutes. When does it finish?",
    answers: ["4:40 pm", "5:00 pm", "5:10 pm", "5:20 pm"],
    correct: 1,
    explanation: "95 minutes is 1 hour 35 minutes. 3:25 pm + 1:35 = 5:00 pm."
  },
  {
    topic: "Measurement",
    packs: ["mixed", "space"],
    question: "How many millilitres are in 2.5 litres?",
    answers: ["25 ml", "250 ml", "2,500 ml", "25,000 ml"],
    correct: 2,
    explanation: "1 litre is 1,000 ml, so 2.5 litres is 2,500 ml."
  },
  {
    topic: "Perimeter",
    packs: ["mixed", "space"],
    question: "A rectangle is 9 cm long and 4 cm wide. What is its perimeter?",
    answers: ["13 cm", "26 cm", "36 cm", "40 cm"],
    correct: 1,
    explanation: "Perimeter is all sides: 9 + 4 + 9 + 4 = 26 cm."
  },
  {
    topic: "Area",
    packs: ["mixed", "space"],
    question: "What is the area of a rectangle that is 7 m by 5 m?",
    answers: ["12 m2", "24 m2", "35 m2", "49 m2"],
    correct: 2,
    explanation: "Area of a rectangle is length x width: 7 x 5 = 35 m2."
  },
  {
    topic: "Angles",
    packs: ["mixed", "space"],
    question: "Which angle is obtuse?",
    answers: ["45 degrees", "90 degrees", "120 degrees", "180 degrees"],
    correct: 2,
    explanation: "An obtuse angle is greater than 90 degrees but less than 180 degrees."
  },
  {
    topic: "Geometry",
    packs: ["space"],
    question: "How many lines of symmetry does a square have?",
    answers: ["1", "2", "4", "8"],
    correct: 2,
    explanation: "A square has 4 lines of symmetry: two diagonals, vertical and horizontal."
  },
  {
    topic: "Coordinates",
    packs: ["mixed", "space"],
    question: "On a grid, point A is at (3, 6). Which number tells you how far across?",
    answers: ["3", "6", "9", "36"],
    correct: 0,
    explanation: "The first coordinate, 3, tells you the horizontal position."
  },
  {
    topic: "Data",
    packs: ["mixed"],
    question: "The scores are 6, 8, 8, 10. What is the mean?",
    answers: ["7", "8", "9", "10"],
    correct: 1,
    explanation: "Add the scores to get 32, then divide by 4. The mean is 8."
  },
  {
    topic: "Probability",
    packs: ["mixed"],
    question: "A bag has 3 red marbles and 1 blue marble. What is the chance of picking blue?",
    answers: ["1 out of 2", "1 out of 3", "1 out of 4", "3 out of 4"],
    correct: 2,
    explanation: "There are 4 marbles altogether and 1 is blue."
  },
  {
    topic: "Patterns",
    packs: ["number"],
    question: "Find the next number: 4, 9, 14, 19, ...",
    answers: ["20", "22", "24", "29"],
    correct: 2,
    explanation: "The pattern adds 5 each time, so the next number is 24."
  },
  {
    topic: "Algebra",
    packs: ["mixed", "number"],
    question: "If n + 7 = 19, what is n?",
    answers: ["10", "11", "12", "13"],
    correct: 2,
    explanation: "Subtract 7 from 19. n = 12."
  },
  {
    topic: "Algebra",
    packs: ["number"],
    question: "Which expression means '5 more than twice x'?",
    answers: ["5x + 2", "2x + 5", "x + 10", "2 + 5x"],
    correct: 1,
    explanation: "Twice x is 2x, and 5 more is 2x + 5."
  },
  {
    topic: "Word Problem",
    packs: ["mixed"],
    question: "A class has 28 students. Three quarters brought lunch from home. How many students is that?",
    answers: ["7", "14", "21", "24"],
    correct: 2,
    explanation: "One quarter of 28 is 7, so three quarters is 21."
  },
  {
    topic: "Word Problem",
    packs: ["mixed"],
    question: "Lila reads 18 pages each night for 6 nights. How many pages does she read?",
    answers: ["96", "104", "108", "118"],
    correct: 2,
    explanation: "18 x 6 = 108 pages."
  },
  {
    topic: "Scale",
    packs: ["space"],
    question: "A map scale says 1 cm = 5 km. How far is 4 cm on the map?",
    answers: ["9 km", "20 km", "25 km", "40 km"],
    correct: 1,
    explanation: "4 x 5 km = 20 km."
  },
  {
    topic: "Angles",
    packs: ["space"],
    question: "The angles in a triangle add up to how many degrees?",
    answers: ["90 degrees", "120 degrees", "180 degrees", "360 degrees"],
    correct: 2,
    explanation: "Every triangle has angles that add to 180 degrees."
  },
  {
    topic: "Measurement",
    packs: ["space"],
    question: "How many grams are in 3.2 kilograms?",
    answers: ["32 g", "320 g", "3,200 g", "32,000 g"],
    correct: 2,
    explanation: "1 kilogram is 1,000 grams, so 3.2 kilograms is 3,200 grams."
  },
  {
    topic: "Area",
    packs: ["space"],
    question: "A square has sides of 8 cm. What is its area?",
    answers: ["16 cm2", "32 cm2", "48 cm2", "64 cm2"],
    correct: 3,
    explanation: "Area of a square is side x side: 8 x 8 = 64 cm2."
  },
  {
    topic: "Volume",
    packs: ["space"],
    question: "A cube has side length 3 cm. What is its volume?",
    answers: ["9 cm3", "18 cm3", "27 cm3", "36 cm3"],
    correct: 2,
    explanation: "Volume of a cube is side x side x side: 3 x 3 x 3 = 27 cm3."
  }
];
