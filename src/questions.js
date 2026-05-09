/*
  Quest metadata and question banks.
  Each focused topic has 18 questions so the app can serve:
  20 minutes = 12 questions, 25 minutes = 15 questions, 30 minutes = 18 questions.
*/
(function () {
  "use strict";

  var NUMBER_TOPICS = [
    "place-value-rounding",
    "addition-subtraction",
    "multiplication-division",
    "order-operations",
    "fractions-add-subtract",
    "fractions-multiply-divide",
    "fractions-converting",
    "fractions-decimals",
    "decimals-add-subtract",
    "decimals-multiplication",
    "decimals-division",
    "factoring",
    "exponents",
    "integers-algebra"
  ];

  var SHAPE_TOPICS = [
    "measurement",
    "geometry",
    "data-graphing"
  ];

  window.MATH_QUESTS = [
    { id: "mixed", kind: "catalogue", badge: "Mix", label: "Rainbow Mix", summary: "A sparkling mix across every Year 5-6 topic." },
    { id: "number", kind: "catalogue", badge: "Num", label: "Number Power", summary: "Operations, fractions, decimals, factors and algebra." },
    { id: "space", kind: "catalogue", badge: "Geo", label: "Shape Lab", summary: "Measurement, geometry, data and graphing skills." },
    { id: "place-value-rounding", kind: "topic", badge: "PV", label: "Place Value & Rounding", summary: "Read, compare and round larger numbers." },
    { id: "addition-subtraction", kind: "topic", badge: "+-", label: "Addition & Subtraction", summary: "Fluent sums, differences and word problems." },
    { id: "multiplication-division", kind: "topic", badge: "x/", label: "Multiplication & Division", summary: "Times, sharing, remainders and factors." },
    { id: "order-operations", kind: "topic", badge: "()", label: "Order of Operations", summary: "Use brackets and operation order confidently." },
    { id: "fractions-add-subtract", kind: "topic", badge: "F+", label: "Fractions - Add/Subtract", summary: "Same and related denominators." },
    { id: "fractions-multiply-divide", kind: "topic", badge: "Fx", label: "Fractions - Multiply/Divide", summary: "Find parts, multiply and divide fractions." },
    { id: "fractions-converting", kind: "topic", badge: "F=", label: "Fractions - Converting", summary: "Mixed, improper and simplified fractions." },
    { id: "fractions-decimals", kind: "topic", badge: "0.", label: "Fractions vs Decimals", summary: "Convert and compare common values." },
    { id: "decimals-add-subtract", kind: "topic", badge: "D+", label: "Decimals - Add/Subtract", summary: "Line up decimals and calculate." },
    { id: "decimals-multiplication", kind: "topic", badge: "Dx", label: "Decimals - Multiplication", summary: "Scale decimals by whole numbers and tenths." },
    { id: "decimals-division", kind: "topic", badge: "D/", label: "Decimals - Division", summary: "Share decimals and divide by powers of 10." },
    { id: "measurement", kind: "topic", badge: "Me", label: "Measurement", summary: "Units, perimeter, area, volume and time." },
    { id: "geometry", kind: "topic", badge: "Sh", label: "Geometry", summary: "Angles, symmetry, shapes and coordinates." },
    { id: "factoring", kind: "topic", badge: "Fa", label: "Factoring", summary: "Factors, multiples, primes and divisibility." },
    { id: "exponents", kind: "topic", badge: "E2", label: "Exponents", summary: "Squares, cubes and powers of 10." },
    { id: "data-graphing", kind: "topic", badge: "Da", label: "Data & Graphing", summary: "Mean, range, charts and probability." },
    { id: "integers-algebra", kind: "topic", badge: "Al", label: "Integers & Algebra", summary: "Negative numbers, equations and patterns." }
  ];

  var TOPIC_ROWS = {
    "place-value-rounding": [
      ["In 58,392, what is the value of the 8?", "8,000", ["80", "800", "80,000"], "The 8 is in the thousands place."],
      ["In 704,215, what is the value of the 7?", "700,000", ["70,000", "7,000", "700"], "The 7 is in the hundred-thousands place."],
      ["Which number has a 6 in the ten-thousands place?", "263,481", ["26,481", "620,481", "204,681"], "In 263,481, the 6 is worth 60,000."],
      ["What is 430,000 + 7,000 + 90 + 2?", "437,092", ["430,792", "437,902", "470,092"], "Add each place value part together."],
      ["Which is the greatest number?", "91,205", ["90,999", "91,025", "90,250"], "Compare from the leftmost digit."],
      ["Which is the smallest number?", "38,406", ["38,460", "38,640", "39,046"], "38,406 has the fewest tens and ones after 38,000."],
      ["Round 48,672 to the nearest thousand.", "49,000", ["48,000", "48,700", "50,000"], "672 is 500 or more, so round up."],
      ["Round 125,499 to the nearest thousand.", "125,000", ["126,000", "120,000", "125,500"], "499 is less than 500, so keep 125 thousand."],
      ["Round 7,846 to the nearest hundred.", "7,800", ["7,900", "8,000", "7,850"], "The tens digit is 4, so round down."],
      ["Round 63,581 to the nearest ten.", "63,580", ["63,600", "63,500", "64,000"], "The ones digit is 1, so the tens stay the same."],
      ["Which number is 10 times larger than 4,506?", "45,060", ["450.6", "4,516", "405,600"], "Multiplying by 10 shifts each digit one place left."],
      ["Which number is one tenth of 92,000?", "9,200", ["920", "92", "920,000"], "Dividing by 10 shifts each digit one place right."],
      ["Write 5,000 + 600 + 30 + 8 as one number.", "5,638", ["56,308", "5,683", "5,368"], "Combine the thousands, hundreds, tens and ones."],
      ["What digit is in the hundreds place in 482,913?", "9", ["2", "1", "8"], "The hundreds place is the third digit from the right."],
      ["Round 3,487,120 to the nearest million.", "3,000,000", ["3,500,000", "4,000,000", "3,487,000"], "487,120 is less than half a million."],
      ["Round 9,650 to the nearest thousand.", "10,000", ["9,000", "9,600", "9,700"], "650 is 500 or more, so round up."],
      ["Which number is closest to 5,000?", "4,980", ["4,899", "5,120", "5,205"], "4,980 is only 20 away from 5,000."],
      ["What is the expanded form of 24,706?", "20,000 + 4,000 + 700 + 6", ["20,000 + 400 + 70 + 6", "2,000 + 4,000 + 700 + 6", "24,000 + 706"], "Each digit is written by its place value."]
    ],
    "addition-subtraction": [
      ["Calculate 4,836 + 2,719.", "7,555", ["7,445", "6,555", "7,545"], "Add ones, tens, hundreds and thousands carefully."],
      ["Calculate 12,408 + 6,957.", "19,365", ["18,365", "19,255", "19,465"], "Regroup across the place values."],
      ["Calculate 8,004 - 2,758.", "5,246", ["5,346", "6,246", "5,256"], "Regroup from the thousands and hundreds."],
      ["Calculate 31,000 - 14,675.", "16,325", ["17,325", "16,425", "15,325"], "Subtract each place value after regrouping."],
      ["A library has 3,275 fiction books and 2,486 non-fiction books. How many books is that?", "5,761", ["5,661", "5,751", "6,761"], "Add the two collections."],
      ["A school raised $9,450 and spent $3,875. How much was left?", "$5,575", ["$5,675", "$6,575", "$5,475"], "Subtract the amount spent from the amount raised."],
      ["What is 6,500 more than 28,740?", "35,240", ["34,240", "35,140", "36,240"], "28,740 + 6,500 = 35,240."],
      ["What is 4,250 less than 19,600?", "15,350", ["14,350", "15,450", "16,350"], "19,600 - 4,250 = 15,350."],
      ["Find the missing number: 3,418 + ? = 8,000.", "4,582", ["4,682", "5,582", "4,572"], "Subtract 3,418 from 8,000."],
      ["Find the missing number: ? - 2,675 = 5,300.", "7,975", ["7,875", "8,975", "7,965"], "Add 2,675 and 5,300."],
      ["Estimate 5,892 + 3,104 to the nearest thousand.", "9,000", ["8,000", "10,000", "8,500"], "5,892 rounds to 6,000 and 3,104 rounds to 3,000."],
      ["Estimate 14,289 - 6,711 to the nearest thousand.", "7,000", ["8,000", "6,000", "9,000"], "14,289 rounds to 14,000 and 6,711 to 7,000."],
      ["Calculate 487 + 356 + 129.", "972", ["962", "982", "872"], "Add the three numbers in parts."],
      ["A bus travels 186 km, then 247 km, then 95 km. How far altogether?", "528 km", ["518 km", "538 km", "428 km"], "Add all three distances."],
      ["Maya had 1,250 points and lost 375. How many points remain?", "875", ["775", "885", "975"], "1,250 - 375 = 875."],
      ["What is the difference between 10,000 and 6,428?", "3,572", ["3,682", "4,572", "3,562"], "Difference means subtract."],
      ["Calculate 75,030 + 8,907.", "83,937", ["82,937", "83,827", "84,937"], "Line up the place values."],
      ["Calculate 60,204 - 8,999.", "51,205", ["52,205", "51,305", "50,205"], "Subtracting 8,999 is one more than subtracting 9,000."]
    ],
    "multiplication-division": [
      ["Calculate 48 x 6.", "288", ["248", "278", "308"], "48 x 6 = 40 x 6 + 8 x 6."],
      ["Calculate 37 x 8.", "296", ["286", "304", "276"], "37 x 8 = 30 x 8 + 7 x 8."],
      ["Calculate 124 x 5.", "620", ["600", "625", "520"], "124 x 5 = 620."],
      ["Calculate 26 x 14.", "364", ["354", "374", "264"], "26 x 10 plus 26 x 4 equals 364."],
      ["Calculate 312 x 3.", "936", ["906", "939", "836"], "Multiply each place by 3."],
      ["What is 936 divided by 9?", "104", ["94", "106", "114"], "9 x 104 = 936."],
      ["What is 728 divided by 8?", "91", ["81", "89", "98"], "8 x 91 = 728."],
      ["What is 675 divided by 5?", "135", ["125", "145", "130"], "675 divided by 5 is 135."],
      ["A pack has 24 stickers. How many stickers are in 7 packs?", "168", ["158", "148", "178"], "24 x 7 = 168."],
      ["144 pencils are shared equally into 12 boxes. How many per box?", "12", ["10", "11", "14"], "144 divided by 12 equals 12."],
      ["What is the remainder when 58 is divided by 6?", "4", ["2", "3", "5"], "6 x 9 = 54, and 58 - 54 = 4."],
      ["What is 15 x 16?", "240", ["230", "250", "260"], "15 x 16 = 15 x 10 + 15 x 6."],
      ["What is 420 divided by 7?", "60", ["56", "70", "63"], "7 x 60 = 420."],
      ["What is 18 x 25?", "450", ["425", "475", "350"], "25 x 18 = 25 x 20 - 25 x 2."],
      ["A theatre has 16 rows of 18 seats. How many seats?", "288", ["268", "278", "298"], "16 x 18 = 288."],
      ["A rope is 156 cm long and cut into 6 equal pieces. Each piece is?", "26 cm", ["24 cm", "25 cm", "28 cm"], "156 divided by 6 = 26."],
      ["Which multiplication matches 9 groups of 32?", "9 x 32", ["32 divided by 9", "32 - 9", "9 + 32"], "Groups of means multiplication."],
      ["What is 1,200 divided by 30?", "40", ["30", "36", "400"], "30 x 40 = 1,200."]
    ],
    "order-operations": [
      ["What is 7 + 3 x 5?", "22", ["50", "35", "20"], "Multiplication comes before addition."],
      ["What is (7 + 3) x 5?", "50", ["22", "35", "45"], "Do the brackets first."],
      ["What is 24 divided by 6 + 8?", "12", ["10", "16", "2"], "Divide first, then add."],
      ["What is 24 divided by (6 + 2)?", "3", ["4", "6", "12"], "Do the brackets first: 6 + 2 = 8."],
      ["What is 5 x 4 - 6?", "14", ["-10", "20", "10"], "Multiply first, then subtract."],
      ["What is 5 x (4 - 6)?", "-10", ["14", "10", "20"], "Brackets first: 4 - 6 = -2."],
      ["What is 18 - 2 x 7?", "4", ["112", "16", "28"], "2 x 7 = 14, then 18 - 14 = 4."],
      ["What is (18 - 2) x 7?", "112", ["4", "98", "126"], "Brackets first: 16 x 7."],
      ["What is 9 + 16 divided by 4?", "13", ["6.25", "25", "10"], "Divide first: 16 divided by 4 = 4."],
      ["What is (9 + 16) divided by 5?", "5", ["13", "25", "4"], "Brackets first: 25 divided by 5."],
      ["What is 6 + 2 x 9 - 4?", "20", ["68", "32", "14"], "Multiply first, then work left to right."],
      ["What is 6 x 2 + 9 divided by 3?", "15", ["7", "21", "12"], "6 x 2 = 12 and 9 divided by 3 = 3."],
      ["What is 30 - (12 divided by 3)?", "26", ["6", "14", "18"], "12 divided by 3 = 4, then 30 - 4."],
      ["What is (30 - 12) divided by 3?", "6", ["26", "14", "9"], "30 - 12 = 18, then divide by 3."],
      ["What is 4 squared + 6?", "22", ["40", "16", "28"], "4 squared is 16, then add 6."],
      ["What is 3 x 5 squared?", "75", ["225", "30", "45"], "Square 5 first, then multiply by 3."],
      ["What is (3 x 5) squared?", "225", ["75", "30", "45"], "Brackets first: 15 squared = 225."],
      ["What is 100 divided by 10 x 2?", "20", ["5", "10", "200"], "Division and multiplication go left to right."]
    ],
    "fractions-add-subtract": [
      ["Add 1/3 + 1/6.", "1/2", ["1/9", "2/6", "2/9"], "1/3 is 2/6, then 2/6 + 1/6 = 3/6 = 1/2."],
      ["Add 2/5 + 1/5.", "3/5", ["3/10", "1/5", "2/10"], "The denominators match, so add the numerators."],
      ["Subtract 5/8 - 1/8.", "1/2", ["4/16", "6/8", "3/8"], "5/8 - 1/8 = 4/8 = 1/2."],
      ["Add 3/10 + 4/10.", "7/10", ["7/20", "1/10", "12/10"], "Same denominator, so add 3 + 4."],
      ["Subtract 7/12 - 5/12.", "1/6", ["2/12", "2/24", "1/12"], "7/12 - 5/12 = 2/12 = 1/6."],
      ["Add 1/4 + 1/2.", "3/4", ["2/6", "1/6", "2/4"], "1/2 is 2/4, then add 1/4."],
      ["Add 2/3 + 1/6.", "5/6", ["3/9", "1/2", "4/6"], "2/3 is 4/6, then add 1/6."],
      ["Subtract 3/4 - 1/8.", "5/8", ["2/4", "1/8", "4/8"], "3/4 is 6/8, and 6/8 - 1/8 = 5/8."],
      ["Add 5/12 + 1/6.", "7/12", ["6/18", "1/2", "5/18"], "1/6 is 2/12."],
      ["Subtract 2/3 - 1/4.", "5/12", ["1/3", "1/12", "6/12"], "2/3 is 8/12 and 1/4 is 3/12."],
      ["Add 1 1/4 + 2 1/4.", "3 1/2", ["3 2/8", "3 1/4", "2 1/2"], "Add whole numbers and fractions."],
      ["Subtract 4 3/5 - 1 1/5.", "3 2/5", ["3 4/5", "2 2/5", "3 1/5"], "Subtract whole numbers and fifths."],
      ["Add 2/7 + 3/7.", "5/7", ["5/14", "1/7", "6/7"], "Same denominator, so add numerators."],
      ["Subtract 9/10 - 3/5.", "3/10", ["6/5", "6/10", "1/10"], "3/5 is 6/10."],
      ["Add 1/8 + 3/4.", "7/8", ["4/12", "1/2", "5/8"], "3/4 is 6/8."],
      ["Subtract 5/6 - 1/3.", "1/2", ["4/3", "4/6", "2/3"], "1/3 is 2/6, so 5/6 - 2/6 = 3/6."],
      ["Add 3/5 + 1/10.", "7/10", ["4/15", "2/5", "6/10"], "3/5 is 6/10."],
      ["Subtract 1 - 3/8.", "5/8", ["3/8", "4/8", "1/8"], "1 whole is 8/8."]
    ],
    "fractions-multiply-divide": [
      ["What is 2/5 of 35?", "14", ["7", "12", "17"], "One fifth of 35 is 7, so two fifths is 14."],
      ["What is 3/4 of 28?", "21", ["14", "18", "24"], "One quarter is 7, so three quarters is 21."],
      ["Calculate 1/2 x 18.", "9", ["8", "10", "36"], "Half of 18 is 9."],
      ["Calculate 2/3 x 15.", "10", ["8", "12", "9"], "One third of 15 is 5, so two thirds is 10."],
      ["Calculate 3/5 x 20.", "12", ["8", "15", "10"], "One fifth of 20 is 4, so three fifths is 12."],
      ["Calculate 1/4 x 32.", "8", ["6", "10", "12"], "A quarter of 32 is 8."],
      ["Calculate 2/7 x 21.", "6", ["3", "7", "14"], "One seventh of 21 is 3, so two sevenths is 6."],
      ["Calculate 5/6 x 24.", "20", ["18", "22", "15"], "One sixth is 4, so five sixths is 20."],
      ["Calculate 1/2 x 3/4.", "3/8", ["3/6", "4/6", "1/8"], "Multiply numerators and denominators."],
      ["Calculate 2/3 x 3/5.", "2/5", ["6/15", "5/8", "1/5"], "6/15 simplifies to 2/5."],
      ["Calculate 4/9 x 3/4.", "1/3", ["12/36", "7/13", "4/12"], "12/36 simplifies to 1/3."],
      ["Calculate 1/5 divided by 2.", "1/10", ["2/5", "1/7", "2/10"], "Dividing by 2 halves the fraction."],
      ["Calculate 3/4 divided by 3.", "1/4", ["3/12", "1/3", "9/4"], "Sharing three quarters into 3 equal parts gives 1/4."],
      ["Calculate 2 divided by 1/2.", "4", ["1", "2", "3"], "There are four halves in 2 wholes."],
      ["Calculate 3 divided by 1/3.", "9", ["6", "3", "12"], "There are nine thirds in 3 wholes."],
      ["Calculate 5/8 divided by 5.", "1/8", ["5/40", "1/5", "1/13"], "Five eighths shared into 5 parts gives one eighth each."],
      ["A recipe uses 3/4 cup of flour. How much for half the recipe?", "3/8 cup", ["1/4 cup", "3/4 cup", "1 1/2 cups"], "Half of 3/4 is 3/8."],
      ["A ribbon is 2/3 m. You use half. How much did you use?", "1/3 m", ["2/6 m", "1/2 m", "2/3 m"], "Half of 2/3 is 1/3."]
    ],
    "fractions-converting": [
      ["Convert 7/4 to a mixed number.", "1 3/4", ["2 1/4", "1 1/4", "3/4"], "7 divided by 4 is 1 remainder 3."],
      ["Convert 11/5 to a mixed number.", "2 1/5", ["1 6/5", "2 2/5", "3 1/5"], "11 divided by 5 is 2 remainder 1."],
      ["Convert 13/3 to a mixed number.", "4 1/3", ["3 1/3", "4 2/3", "5 1/3"], "13 divided by 3 is 4 remainder 1."],
      ["Convert 2 1/3 to an improper fraction.", "7/3", ["5/3", "6/3", "8/3"], "2 wholes are 6/3, plus 1/3 makes 7/3."],
      ["Convert 3 2/5 to an improper fraction.", "17/5", ["15/5", "11/5", "18/5"], "3 wholes are 15/5, plus 2/5."],
      ["Convert 4 3/8 to an improper fraction.", "35/8", ["32/8", "19/8", "36/8"], "4 wholes are 32/8, plus 3/8."],
      ["Simplify 6/8.", "3/4", ["2/4", "6/4", "1/2"], "Divide top and bottom by 2."],
      ["Simplify 12/18.", "2/3", ["3/4", "6/9", "1/3"], "Divide top and bottom by 6."],
      ["Simplify 15/25.", "3/5", ["5/3", "1/5", "5/10"], "Divide top and bottom by 5."],
      ["Which fraction is equivalent to 3/4?", "6/8", ["5/8", "7/12", "9/16"], "Multiply top and bottom by 2."],
      ["Which fraction is equivalent to 2/3?", "8/12", ["4/9", "6/8", "10/12"], "Multiply top and bottom by 4."],
      ["Which fraction is equivalent to 5/6?", "10/12", ["5/12", "15/18", "6/5"], "10/12 simplifies to 5/6."],
      ["What is 9/3 as a whole number?", "3", ["6", "9", "12"], "9 divided by 3 is 3."],
      ["What is 16/4 as a whole number?", "4", ["2", "8", "12"], "16 divided by 4 is 4."],
      ["Convert 1 5/6 to an improper fraction.", "11/6", ["6/11", "7/6", "12/6"], "1 whole is 6/6, plus 5/6."],
      ["Convert 19/6 to a mixed number.", "3 1/6", ["2 5/6", "3 2/6", "4 1/6"], "19 divided by 6 is 3 remainder 1."],
      ["Simplify 21/28.", "3/4", ["7/9", "1/4", "4/3"], "Divide top and bottom by 7."],
      ["Which is 2 wholes written as quarters?", "8/4", ["2/4", "4/8", "6/4"], "Each whole has 4 quarters, so 2 wholes has 8 quarters."]
    ],
    "fractions-decimals": [
      ["Which decimal equals 1/2?", "0.5", ["0.2", "0.25", "0.75"], "One half is five tenths."],
      ["Which decimal equals 1/4?", "0.25", ["0.4", "0.2", "0.75"], "One quarter is twenty-five hundredths."],
      ["Which decimal equals 3/4?", "0.75", ["0.34", "0.7", "0.25"], "Three quarters is seventy-five hundredths."],
      ["Which decimal equals 1/5?", "0.2", ["0.15", "0.5", "0.25"], "One fifth is two tenths."],
      ["Which decimal equals 3/10?", "0.3", ["0.03", "3.0", "0.13"], "Tenths become the first decimal place."],
      ["Which fraction equals 0.6?", "3/5", ["6/100", "1/6", "6/5"], "0.6 is 6/10, which simplifies to 3/5."],
      ["Which fraction equals 0.08?", "8/100", ["8/10", "8/1", "80/10"], "0.08 means eight hundredths."],
      ["Which fraction equals 0.125?", "1/8", ["1/4", "1/5", "1/2"], "One eighth is 0.125."],
      ["Which is greater: 0.7 or 2/3?", "0.7", ["2/3", "They are equal", "Cannot tell"], "2/3 is about 0.666, so 0.7 is greater."],
      ["Which is smaller: 0.4 or 1/2?", "0.4", ["1/2", "They are equal", "Cannot tell"], "1/2 is 0.5."],
      ["Order from smallest to largest: 0.25, 1/2, 0.75.", "0.25, 1/2, 0.75", ["1/2, 0.25, 0.75", "0.75, 1/2, 0.25", "0.25, 0.75, 1/2"], "Convert 1/2 to 0.5."],
      ["What is 7/10 as a decimal?", "0.7", ["0.07", "7.0", "0.17"], "Seven tenths is 0.7."],
      ["What is 9/100 as a decimal?", "0.09", ["0.9", "9.00", "0.009"], "Nine hundredths is 0.09."],
      ["What is 0.45 as a fraction?", "45/100", ["45/10", "4/5", "5/45"], "0.45 means forty-five hundredths."],
      ["Which is equal to 0.50?", "1/2", ["1/5", "5/100", "50/10"], "0.50 is the same as 0.5."],
      ["Which is equal to 0.75?", "75/100", ["75/10", "7/5", "3/5"], "0.75 means seventy-five hundredths."],
      ["Which decimal is closest to 1/3?", "0.33", ["0.3", "0.5", "0.13"], "One third is about 0.333."],
      ["Which fraction is closest to 0.2?", "1/5", ["1/2", "2/5", "1/10"], "One fifth equals 0.2."]
    ],
    "decimals-add-subtract": [
      ["What is 6.25 + 1.4?", "7.65", ["7.29", "7.45", "8.05"], "Line up the decimal points: 1.4 is 1.40."],
      ["What is 3.8 + 2.45?", "6.25", ["5.85", "6.15", "6.35"], "3.80 + 2.45 = 6.25."],
      ["What is 9.6 - 4.25?", "5.35", ["5.45", "4.35", "5.25"], "9.60 - 4.25 = 5.35."],
      ["What is 12.05 - 3.7?", "8.35", ["9.35", "8.45", "7.35"], "3.7 is 3.70."],
      ["What is 0.75 + 0.6?", "1.35", ["0.81", "1.25", "1.45"], "0.75 + 0.60 = 1.35."],
      ["What is 5.04 + 0.89?", "5.93", ["5.83", "5.95", "4.93"], "Add hundredths, tenths and ones."],
      ["What is 8.5 - 2.75?", "5.75", ["6.25", "5.25", "5.85"], "8.50 - 2.75 = 5.75."],
      ["What is 14.2 + 3.08?", "17.28", ["17.10", "17.18", "18.28"], "14.20 + 3.08 = 17.28."],
      ["What is 20 - 6.45?", "13.55", ["14.55", "13.45", "12.55"], "20.00 - 6.45 = 13.55."],
      ["What is 4.006 + 1.32?", "5.326", ["5.338", "4.326", "5.236"], "Write 1.32 as 1.320."],
      ["What is 10.1 - 0.09?", "10.01", ["10.09", "10.19", "9.01"], "10.10 - 0.09 = 10.01."],
      ["What is 7.77 + 0.23?", "8.00", ["7.90", "8.10", "7.100"], "77 hundredths plus 23 hundredths makes 1 whole."],
      ["What is 15.5 - 8.08?", "7.42", ["7.52", "6.42", "7.58"], "15.50 - 8.08 = 7.42."],
      ["What is 2.305 + 0.7?", "3.005", ["2.375", "3.105", "2.1005"], "0.7 is 0.700."],
      ["What is 6.9 + 4.75?", "11.65", ["10.65", "11.55", "11.75"], "6.90 + 4.75 = 11.65."],
      ["What is 18.04 - 9.99?", "8.05", ["8.15", "9.05", "7.95"], "18.04 - 10 + 0.01 = 8.05."],
      ["Mia spends $3.75 and $2.80. How much altogether?", "$6.55", ["$5.55", "$6.45", "$6.65"], "Add the two amounts of money."],
      ["A rope is 9.5 m long. 2.35 m is cut off. How much remains?", "7.15 m", ["7.25 m", "6.15 m", "7.05 m"], "9.50 - 2.35 = 7.15."]
    ],
    "decimals-multiplication": [
      ["What is 0.6 x 4?", "2.4", ["0.24", "2.0", "24"], "Six tenths four times is 24 tenths."],
      ["What is 1.2 x 5?", "6", ["5.2", "0.6", "60"], "12 tenths times 5 is 60 tenths."],
      ["What is 3.5 x 2?", "7", ["5.5", "6.5", "0.7"], "Double 3.5."],
      ["What is 2.4 x 3?", "7.2", ["6.2", "7.4", "72"], "24 tenths times 3 is 72 tenths."],
      ["What is 0.25 x 8?", "2", ["0.2", "1", "20"], "Eight quarters make 2 wholes."],
      ["What is 4.6 x 10?", "46", ["4.60", "0.46", "460"], "Multiplying by 10 shifts digits one place left."],
      ["What is 7.25 x 10?", "72.5", ["725", "7.250", "0.725"], "Move the decimal one place right."],
      ["What is 3.08 x 100?", "308", ["30.8", "3,080", "0.308"], "Move the decimal two places right."],
      ["What is 1.5 x 6?", "9", ["7.5", "8", "90"], "1.5 x 6 = 9."],
      ["What is 0.4 x 0.5?", "0.2", ["0.02", "2.0", "0.9"], "Four tenths of one half is two tenths."],
      ["What is 2.5 x 4?", "10", ["8", "9", "100"], "Four lots of 2.5 make 10."],
      ["What is 6.3 x 3?", "18.9", ["18.3", "19.9", "189"], "63 tenths times 3 is 189 tenths."],
      ["What is 0.75 x 4?", "3", ["2.5", "3.5", "30"], "Four lots of three quarters make 3."],
      ["What is 9.9 x 2?", "19.8", ["18.8", "20.8", "198"], "Double 9.9."],
      ["What is 12.5 x 8?", "100", ["90", "96", "1,000"], "12.5 x 4 = 50, then double to 100."],
      ["What is 0.08 x 10?", "0.8", ["0.008", "8", "0.18"], "Move the decimal one place right."],
      ["What is 5.5 x 0?", "0", ["5.5", "1", "55"], "Any number multiplied by 0 is 0."],
      ["A notebook costs $2.50. What do 6 cost?", "$15.00", ["$12.50", "$14.00", "$16.00"], "2.50 x 6 = 15.00."]
    ],
    "decimals-division": [
      ["What is 4.8 divided by 4?", "1.2", ["0.12", "1.4", "12"], "48 tenths divided by 4 is 12 tenths."],
      ["What is 7.5 divided by 5?", "1.5", ["1.25", "2.5", "15"], "75 tenths divided by 5 is 15 tenths."],
      ["What is 9.6 divided by 3?", "3.2", ["2.3", "3.6", "32"], "96 tenths divided by 3 is 32 tenths."],
      ["What is 6.4 divided by 8?", "0.8", ["8", "0.08", "1.8"], "64 tenths divided by 8 is 8 tenths."],
      ["What is 12.5 divided by 5?", "2.5", ["2.0", "3.5", "25"], "125 tenths divided by 5 is 25 tenths."],
      ["What is 3.6 divided by 10?", "0.36", ["36", "0.036", "3.06"], "Dividing by 10 moves the decimal one place left."],
      ["What is 45.2 divided by 10?", "4.52", ["452", "0.452", "45.02"], "Move the decimal one place left."],
      ["What is 8.9 divided by 100?", "0.089", ["0.89", "89", "0.0089"], "Move the decimal two places left."],
      ["What is 250 divided by 100?", "2.5", ["25", "0.25", "2500"], "Move the decimal two places left."],
      ["What is 0.6 divided by 2?", "0.3", ["0.12", "3", "0.03"], "Half of six tenths is three tenths."],
      ["What is 1.2 divided by 4?", "0.3", ["3", "0.03", "0.4"], "12 tenths shared by 4 is 3 tenths."],
      ["What is 10.5 divided by 3?", "3.5", ["3.05", "4.5", "35"], "105 tenths divided by 3 is 35 tenths."],
      ["What is 2.25 divided by 9?", "0.25", ["2.5", "0.5", "0.025"], "225 hundredths divided by 9 is 25 hundredths."],
      ["What is 15 divided by 0.5?", "30", ["7.5", "15.5", "3"], "There are thirty halves in 15."],
      ["What is 6 divided by 0.25?", "24", ["12", "18", "6.25"], "There are four quarters in each whole."],
      ["A 4.8 m ribbon is cut into 6 equal pieces. Each piece is?", "0.8 m", ["0.6 m", "1.2 m", "8 m"], "4.8 divided by 6 = 0.8."],
      ["$18.75 is shared by 5 friends. Each gets?", "$3.75", ["$3.50", "$4.75", "$2.75"], "18.75 divided by 5 = 3.75."],
      ["What is 0.09 divided by 3?", "0.03", ["0.3", "0.003", "3"], "Nine hundredths divided by 3 is three hundredths."]
    ],
    "measurement": [
      ["How many millilitres are in 2.5 litres?", "2,500 ml", ["25 ml", "250 ml", "25,000 ml"], "1 litre is 1,000 ml."],
      ["How many grams are in 3.2 kilograms?", "3,200 g", ["32 g", "320 g", "32,000 g"], "1 kg is 1,000 g."],
      ["How many centimetres are in 4.5 metres?", "450 cm", ["45 cm", "4,500 cm", "405 cm"], "1 metre is 100 centimetres."],
      ["A rectangle is 9 cm long and 4 cm wide. What is its perimeter?", "26 cm", ["13 cm", "36 cm", "40 cm"], "Add all sides: 9 + 4 + 9 + 4."],
      ["What is the area of a rectangle that is 7 m by 5 m?", "35 m2", ["12 m2", "24 m2", "49 m2"], "Area is length x width."],
      ["A square has sides of 8 cm. What is its area?", "64 cm2", ["16 cm2", "32 cm2", "48 cm2"], "8 x 8 = 64."],
      ["A cube has side length 3 cm. What is its volume?", "27 cm3", ["9 cm3", "18 cm3", "36 cm3"], "3 x 3 x 3 = 27."],
      ["A movie starts at 3:25 pm and lasts 95 minutes. When does it finish?", "5:00 pm", ["4:40 pm", "5:10 pm", "5:20 pm"], "95 minutes is 1 hour 35 minutes."],
      ["How many minutes are in 2 hours 15 minutes?", "135", ["115", "125", "150"], "2 hours is 120 minutes, plus 15."],
      ["A bottle holds 750 ml. How many litres is that?", "0.75 L", ["7.5 L", "0.075 L", "75 L"], "750 ml is 750/1000 litres."],
      ["A path is 1.8 km. How many metres is that?", "1,800 m", ["180 m", "18 m", "18,000 m"], "1 km is 1,000 m."],
      ["What is the perimeter of a regular pentagon with side 6 cm?", "30 cm", ["11 cm", "25 cm", "36 cm"], "A pentagon has 5 equal sides."],
      ["Find the area of a triangle with base 10 cm and height 6 cm.", "30 cm2", ["60 cm2", "16 cm2", "40 cm2"], "Triangle area is half of base x height."],
      ["A box is 5 cm by 4 cm by 3 cm. What is its volume?", "60 cm3", ["12 cm3", "47 cm3", "120 cm3"], "Volume is length x width x height."],
      ["Which is longest?", "1.2 km", ["900 m", "1,050 m", "1,150 m"], "1.2 km is 1,200 m."],
      ["Which is heaviest?", "2.1 kg", ["1,950 g", "2,050 g", "1.8 kg"], "2.1 kg is 2,100 g."],
      ["A tank has 6 L. You pour out 1,250 ml. How much remains?", "4.75 L", ["5.25 L", "4.25 L", "5.75 L"], "1,250 ml is 1.25 L; 6 - 1.25 = 4.75."],
      ["A train leaves at 8:45 am and arrives at 10:20 am. How long is the trip?", "1 hour 35 minutes", ["1 hour 25 minutes", "95 hours", "2 hours 35 minutes"], "From 8:45 to 10:20 is 95 minutes."]
    ],
    "geometry": [
      ["Which angle is obtuse?", "120 degrees", ["45 degrees", "90 degrees", "180 degrees"], "Obtuse angles are greater than 90 and less than 180 degrees."],
      ["The angles in a triangle add up to how many degrees?", "180 degrees", ["90 degrees", "120 degrees", "360 degrees"], "Every triangle has 180 degrees in total."],
      ["How many lines of symmetry does a square have?", "4", ["1", "2", "8"], "A square has vertical, horizontal and two diagonal lines."],
      ["How many sides does a hexagon have?", "6", ["5", "7", "8"], "Hex means six."],
      ["How many vertices does a cube have?", "8", ["6", "10", "12"], "A cube has 8 corners."],
      ["Which shape has exactly one pair of parallel sides?", "Trapezium", ["Square", "Rhombus", "Kite"], "A trapezium has one pair of parallel sides."],
      ["What type of triangle has all sides equal?", "Equilateral", ["Isosceles", "Scalene", "Right"], "Equilateral means all equal sides."],
      ["What is the missing angle in a triangle with 60 degrees and 50 degrees?", "70 degrees", ["60 degrees", "80 degrees", "90 degrees"], "Triangle angles total 180 degrees."],
      ["What is the missing angle on a straight line if one angle is 125 degrees?", "55 degrees", ["45 degrees", "65 degrees", "235 degrees"], "Angles on a straight line total 180 degrees."],
      ["On a grid, point A is at (3, 6). Which number tells how far across?", "3", ["6", "9", "36"], "The first coordinate is the horizontal position."],
      ["Reflect point (2, 5) over the vertical axis. What is the new x-value?", "-2", ["2", "5", "-5"], "Reflection over the vertical axis changes the sign of x."],
      ["Which solid has 6 square faces?", "Cube", ["Cone", "Cylinder", "Sphere"], "A cube has six square faces."],
      ["How many degrees are in a full turn?", "360 degrees", ["90 degrees", "180 degrees", "270 degrees"], "A complete turn is 360 degrees."],
      ["Which angle is a right angle?", "90 degrees", ["45 degrees", "100 degrees", "180 degrees"], "A right angle is exactly 90 degrees."],
      ["How many faces does a rectangular prism have?", "6", ["4", "8", "12"], "A rectangular prism has 6 faces."],
      ["A regular octagon has how many sides?", "8", ["6", "7", "10"], "Oct means eight."],
      ["Which quadrant contains (-3, 4)?", "Quadrant II", ["Quadrant I", "Quadrant III", "Quadrant IV"], "Negative x and positive y is Quadrant II."],
      ["A shape is translated 4 right and 2 up. What happens to (1, 3)?", "(5, 5)", ["(3, 7)", "(-3, 1)", "(5, 1)"], "Add 4 to x and 2 to y."]
    ],
    "factoring": [
      ["Which pair are both factors of 36?", "4 and 9", ["5 and 9", "7 and 12", "8 and 10"], "36 divides evenly by both 4 and 9."],
      ["Which numbers are factors of 24?", "3 and 8", ["5 and 6", "7 and 4", "10 and 2"], "3 x 8 = 24."],
      ["What is the greatest common factor of 18 and 24?", "6", ["3", "8", "12"], "6 is the largest number that divides both."],
      ["What is the greatest common factor of 20 and 30?", "10", ["5", "15", "20"], "10 divides both 20 and 30."],
      ["Which number is prime?", "29", ["21", "27", "33"], "29 has only 1 and 29 as factors."],
      ["Which number is composite?", "35", ["2", "13", "17"], "35 has factors 1, 5, 7 and 35."],
      ["Which is a common multiple of 6 and 8?", "24", ["14", "18", "30"], "24 is in both times tables."],
      ["What is the least common multiple of 4 and 6?", "12", ["8", "10", "24"], "12 is the first shared multiple."],
      ["Which number is divisible by 9?", "4,536", ["4,532", "4,538", "4,541"], "Its digits add to 18, a multiple of 9."],
      ["Which number is divisible by 3?", "732", ["731", "734", "736"], "7 + 3 + 2 = 12, a multiple of 3."],
      ["Which number is divisible by 5?", "1,245", ["1,242", "1,248", "1,249"], "Numbers ending in 0 or 5 are divisible by 5."],
      ["What are the prime factors of 12?", "2 x 2 x 3", ["2 x 6", "3 x 4", "1 x 12"], "Break 12 into prime numbers."],
      ["What are the prime factors of 30?", "2 x 3 x 5", ["3 x 10", "5 x 6", "2 x 15"], "2, 3 and 5 are all prime."],
      ["How many factors does 16 have?", "5", ["3", "4", "6"], "The factors are 1, 2, 4, 8 and 16."],
      ["Which is not a factor of 48?", "7", ["6", "8", "12"], "48 does not divide evenly by 7."],
      ["What is the least common multiple of 5 and 8?", "40", ["13", "20", "80"], "40 is the first number in both lists."],
      ["Which factor pair makes 72?", "8 and 9", ["7 and 9", "6 and 11", "5 and 14"], "8 x 9 = 72."],
      ["Which number has exactly two factors?", "19", ["1", "21", "25"], "A prime number has exactly two factors."]
    ],
    "exponents": [
      ["What is 4 squared?", "16", ["8", "12", "20"], "4 squared means 4 x 4."],
      ["What is 7 squared?", "49", ["14", "42", "56"], "7 x 7 = 49."],
      ["What is 3 cubed?", "27", ["9", "18", "30"], "3 cubed means 3 x 3 x 3."],
      ["What is 2 to the power of 5?", "32", ["10", "16", "25"], "2 x 2 x 2 x 2 x 2 = 32."],
      ["What is 10 squared?", "100", ["20", "1,000", "10"], "10 x 10 = 100."],
      ["What is 10 cubed?", "1,000", ["100", "30", "10,000"], "10 x 10 x 10 = 1,000."],
      ["What is 5 squared?", "25", ["10", "15", "125"], "5 x 5 = 25."],
      ["What is 6 squared?", "36", ["12", "18", "216"], "6 x 6 = 36."],
      ["What is 1 to the power of 8?", "1", ["0", "8", "18"], "One multiplied by itself stays 1."],
      ["What is 0 squared?", "0", ["1", "2", "10"], "0 x 0 = 0."],
      ["Which is equal to 2 squared?", "4", ["2", "6", "8"], "2 squared is 2 x 2."],
      ["Which is equal to 8 squared?", "64", ["16", "32", "72"], "8 x 8 = 64."],
      ["What is 9 squared?", "81", ["18", "72", "90"], "9 x 9 = 81."],
      ["What is 4 cubed?", "64", ["12", "16", "48"], "4 x 4 x 4 = 64."],
      ["Which is larger: 3 squared or 2 cubed?", "3 squared", ["2 cubed", "They are equal", "Cannot tell"], "3 squared is 9 and 2 cubed is 8."],
      ["What is 10 to the power of 4?", "10,000", ["1,000", "100", "40"], "A 1 followed by 4 zeros."],
      ["What is 2 cubed + 5?", "13", ["11", "15", "21"], "2 cubed is 8, then add 5."],
      ["What is 5 squared - 9?", "16", ["14", "25", "34"], "5 squared is 25, and 25 - 9 = 16."]
    ],
    "data-graphing": [
      ["The scores are 6, 8, 8, 10. What is the mean?", "8", ["7", "9", "10"], "Add to get 32, then divide by 4."],
      ["The numbers are 4, 7, 9, 10. What is the range?", "6", ["4", "7", "14"], "Range is highest minus lowest."],
      ["The numbers are 3, 5, 5, 8, 9. What is the mode?", "5", ["3", "6", "9"], "The mode appears most often."],
      ["The numbers are 2, 4, 6, 8, 10. What is the median?", "6", ["4", "5", "8"], "The median is the middle number."],
      ["A bar chart shows 12 cats and 9 dogs. How many pets altogether?", "21", ["3", "19", "22"], "Add the two bars."],
      ["A line graph rises from 15 to 23. How much did it increase?", "8", ["6", "15", "38"], "23 - 15 = 8."],
      ["A bag has 3 red marbles and 1 blue marble. Chance of blue?", "1 out of 4", ["1 out of 2", "1 out of 3", "3 out of 4"], "There are 4 marbles and 1 is blue."],
      ["A spinner has 4 equal colours. Chance of landing on green?", "1/4", ["1/2", "1/3", "3/4"], "One of the four sections is green."],
      ["If a coin is flipped once, chance of heads?", "1/2", ["1/4", "1/3", "2/3"], "A fair coin has two equal outcomes."],
      ["A tally has four groups of five and three extra. What is the total?", "23", ["20", "24", "18"], "4 x 5 + 3 = 23."],
      ["A pictograph key says one star = 5 votes. What do 6 stars mean?", "30 votes", ["11 votes", "25 votes", "35 votes"], "6 x 5 = 30."],
      ["Which graph is best for showing change over time?", "Line graph", ["Pie chart", "Tally chart", "Venn diagram"], "Line graphs show trends over time."],
      ["Which graph is best for comparing categories?", "Bar chart", ["Line graph", "Compass", "Number line"], "Bar charts compare amounts in groups."],
      ["The data are 10, 12, 14, 14, 20. What is the mode?", "14", ["10", "12", "20"], "14 appears twice."],
      ["The data are 5, 9, 11, 15. What is the mean?", "10", ["9", "11", "40"], "The total is 40, divided by 4."],
      ["If 8 out of 20 students chose art, what fraction chose art?", "2/5", ["8/12", "1/4", "4/5"], "8/20 simplifies to 2/5."],
      ["A pie chart has half shaded. What percentage is shaded?", "50%", ["25%", "75%", "100%"], "Half is 50 percent."],
      ["A survey has 18 yes and 7 no responses. How many responses?", "25", ["11", "24", "26"], "Add yes and no responses."]
    ],
    "integers-algebra": [
      ["If n + 7 = 19, what is n?", "12", ["10", "11", "13"], "Subtract 7 from both sides."],
      ["If x - 5 = 14, what is x?", "19", ["9", "18", "20"], "Add 5 to both sides."],
      ["If 3a = 24, what is a?", "8", ["6", "7", "9"], "Divide 24 by 3."],
      ["If y divided by 4 = 6, what is y?", "24", ["10", "18", "28"], "Multiply 6 by 4."],
      ["Which expression means '5 more than twice x'?", "2x + 5", ["5x + 2", "x + 10", "2 + 5x"], "Twice x is 2x, then add 5."],
      ["What is -3 + 8?", "5", ["-11", "-5", "11"], "Move 8 steps right from -3."],
      ["What is 4 - 9?", "-5", ["5", "-13", "13"], "Subtracting 9 from 4 passes below zero."],
      ["What is -6 - 2?", "-8", ["-4", "4", "8"], "Move 2 more steps left from -6."],
      ["What is -5 + -7?", "-12", ["12", "-2", "2"], "Two negative numbers add farther left."],
      ["What is 6 x -3?", "-18", ["18", "-9", "9"], "A positive times a negative is negative."],
      ["What is -24 divided by 6?", "-4", ["4", "-6", "6"], "A negative divided by a positive is negative."],
      ["Find the next number: 4, 9, 14, 19, ...", "24", ["20", "22", "29"], "The pattern adds 5 each time."],
      ["Find the rule: 3, 6, 12, 24, ...", "multiply by 2", ["add 2", "add 3", "multiply by 3"], "Each term doubles."],
      ["If p = 5, what is 3p + 2?", "17", ["15", "20", "10"], "3 x 5 + 2 = 17."],
      ["If m = 4, what is m squared + 1?", "17", ["9", "16", "18"], "4 squared is 16, then add 1."],
      ["Solve 2x + 3 = 11.", "4", ["3", "5", "7"], "Subtract 3, then divide by 2."],
      ["Solve 5 + b = -2.", "-7", ["7", "-3", "3"], "b must be 7 less than 0."],
      ["Which number is greater: -2 or -8?", "-2", ["-8", "They are equal", "Cannot tell"], "-2 is closer to zero, so it is greater."]
    ]
  };

  window.MATH_QUESTIONS = Object.keys(TOPIC_ROWS).reduce(function (questions, topicId) {
    var quest = findQuest(topicId);
    var packs = buildPacks(topicId);

    TOPIC_ROWS[topicId].forEach(function (row) {
      questions.push(makeQuestion(quest.label, packs, row[0], row[1], row[2], row[3]));
    });

    return questions;
  }, []);

  function findQuest(id) {
    return window.MATH_QUESTS.filter(function (quest) {
      return quest.id === id;
    })[0];
  }

  function buildPacks(topicId) {
    var packs = [topicId, "mixed"];
    if (NUMBER_TOPICS.indexOf(topicId) >= 0) packs.push("number");
    if (SHAPE_TOPICS.indexOf(topicId) >= 0) packs.push("space");
    return packs;
  }

  function makeQuestion(topic, packs, prompt, correct, distractors, explanation) {
    var correctText = String(correct);
    var answers = [correctText].concat(distractors.map(String).filter(function (answer) {
      return answer !== correctText;
    })).filter(function (answer, index, allAnswers) {
      return allAnswers.indexOf(answer) === index;
    }).slice(0, 4);

    while (answers.length < 4) {
      answers.push("Another answer " + answers.length);
    }

    var correctIndex = (prompt.length + correctText.length) % 4;
    answers.splice(0, 1);
    answers.splice(correctIndex, 0, correctText);

    return {
      topic: topic,
      packs: packs,
      question: prompt,
      answers: answers,
      correct: correctIndex,
      explanation: explanation
    };
  }
}());
