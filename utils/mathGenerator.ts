import { Question, Operator } from '../types';

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Word problem templates adapted for random operations
const wordProblemTemplates = [
  {
    template: "Ada {a} burung di pohon, datang lagi {b} burung. Berapa jumlah burung sekarang?",
    op: Operator.ADD
  },
  {
    template: "Pangeran punya {a} permen, diberikan {b} kepada Ruby. Sisa berapa permen Pangeran?",
    op: Operator.SUBTRACT
  },
  {
    template: "Ada {a} kotak harta karun. Tiap kotak isi {b} emas. Berapa total emasnya?",
    op: Operator.MULTIPLY
  },
  {
    template: "Ibu Ratu membagi {a} kue sama rata kepada {b} anak. Berapa kue yang diterima setiap anak?",
    op: Operator.DIVIDE
  }
];

export const generateQuestion = (level: number): Question => {
  let a = 0;
  let b = 0;
  let answer = 0;
  let text = "";
  let operator: Operator = Operator.ADD;
  
  // 15% chance of a word problem to keep it mostly about fast math, but mixed in
  const isWordProblem = Math.random() < 0.15;

  if (isWordProblem) {
    // Pick a random operation template suitable for the level difficulty
    // For simplicity in word problems, we keep numbers slightly smaller
    const templateIdx = getRandomInt(0, wordProblemTemplates.length - 1);
    const selected = wordProblemTemplates[templateIdx];
    operator = selected.op;
    
    if (selected.op === Operator.ADD) {
      a = getRandomInt(5 + level, 20 + level * 5);
      b = getRandomInt(5, 20);
      answer = a + b;
    } else if (selected.op === Operator.SUBTRACT) {
      a = getRandomInt(10 + level * 2, 30 + level * 5);
      b = getRandomInt(5, a - 5);
      answer = a - b;
    } else if (selected.op === Operator.MULTIPLY) {
      a = getRandomInt(2, 3 + Math.ceil(level / 2));
      b = getRandomInt(2, 5);
      answer = a * b;
    } else { // DIVIDE
      answer = getRandomInt(2, 5 + Math.floor(level / 3));
      b = getRandomInt(2, 4); // Small divisor for word problems
      a = answer * b;
    }
    
    text = selected.template.replace('{a}', a.toString()).replace('{b}', b.toString());
    
    return {
      id: Date.now().toString() + Math.random().toString(),
      text,
      answer,
      isWordProblem: true,
      operator,
      operandA: a,
      operandB: b
    };
  }

  // --- Pure Math Logic (Randomized Operations) ---
  
  // Randomly select an operation: 0=Add, 1=Sub, 2=Mult, 3=Div
  const opType = getRandomInt(0, 3);
  
  switch (opType) {
    case 0: // ADDITION (+)
      operator = Operator.ADD;
      // Difficulty scales with level
      if (level <= 2) {
        a = getRandomInt(5, 20);
        b = getRandomInt(5, 20);
      } else if (level <= 5) {
        a = getRandomInt(20, 100);
        b = getRandomInt(10, 50);
      } else {
        a = getRandomInt(100, 500);
        b = getRandomInt(50, 300);
      }
      answer = a + b;
      text = `${a} + ${b} = ?`;
      break;

    case 1: // SUBTRACTION (-)
      operator = Operator.SUBTRACT;
      if (level <= 2) {
        a = getRandomInt(10, 25);
        b = getRandomInt(1, a - 1);
      } else if (level <= 5) {
        a = getRandomInt(30, 99);
        b = getRandomInt(10, a - 5);
      } else {
        a = getRandomInt(100, 500);
        b = getRandomInt(50, a - 20);
      }
      answer = a - b;
      text = `${a} - ${b} = ?`;
      break;

    case 2: // MULTIPLICATION (x)
      operator = Operator.MULTIPLY;
      if (level <= 2) {
        // Very simple basics
        a = getRandomInt(1, 5);
        b = getRandomInt(1, 5);
      } else if (level <= 5) {
        // Tables up to 10
        a = getRandomInt(3, 9);
        b = getRandomInt(3, 9);
      } else {
        // Harder multiplication
        a = getRandomInt(5, 12);
        b = getRandomInt(5, 12);
      }
      answer = a * b;
      text = `${a} x ${b} = ?`;
      break;

    case 3: // DIVISION (:)
      operator = Operator.DIVIDE;
      // To ensure integer results: Generate Answer * Divisor = Dividend
      if (level <= 2) {
        // Answer 1-5, Divisor 2
        answer = getRandomInt(1, 5);
        b = 2; 
        a = answer * b;
      } else if (level <= 5) {
        // Answer 2-9, Divisor 2-5
        answer = getRandomInt(2, 9);
        b = getRandomInt(2, 5);
        a = answer * b;
      } else {
        // Harder division
        answer = getRandomInt(3, 12);
        b = getRandomInt(3, 10);
        a = answer * b;
      }
      text = `${a} : ${b} = ?`;
      break;
  }

  return {
    id: Date.now().toString() + Math.random().toString(),
    text,
    answer,
    isWordProblem: false,
    operator,
    operandA: a,
    operandB: b
  };
};