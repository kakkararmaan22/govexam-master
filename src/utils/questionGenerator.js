// GovExam Master - Dynamic Question Generator for all Practice Topics

// Helper to get random item from array
const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper to get random integer in range [min, max]
const randomRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Convert number to words for better TTS pronunciation
export const numberToWords = (num) => {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 
                 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  
  if (num === 0) return 'zero';
  if (num < 0) return 'minus ' + numberToWords(Math.abs(num));
  
  let words = '';
  
  if (Math.floor(num / 1000) > 0) {
    words += numberToWords(Math.floor(num / 1000)) + ' thousand ';
    num %= 1000;
  }
  
  if (Math.floor(num / 100) > 0) {
    words += numberToWords(Math.floor(num / 100)) + ' hundred ';
    num %= 100;
  }
  
  if (num > 0) {
    if (num < 20) {
      words += ones[num];
    } else {
      words += tens[Math.floor(num / 10)];
      if (num % 10 > 0) {
        words += ' ' + ones[num % 10];
      }
    }
  }
  
  return words.trim();
};

// 1. Tables Practice
export const generateTablesQuestion = (config, index = 0) => {
  const { mode, type, tables, startMultiplier, endMultiplier } = config;
  
  // Parse tables list
  let selectedTables = [17]; // default
  if (typeof tables === 'string') {
    if (tables.includes('-')) {
      const [start, end] = tables.split('-').map(Number);
      selectedTables = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    } else if (tables.includes(',')) {
      selectedTables = tables.split(',').map(Number).filter(n => !isNaN(n));
    } else {
      const single = parseInt(tables, 10);
      if (!isNaN(single)) selectedTables = [single];
    }
  } else if (Array.isArray(tables)) {
    selectedTables = tables;
  } else if (typeof tables === 'number') {
    selectedTables = [tables];
  }

  const startMult = parseInt(startMultiplier, 10) || 2;
  const endMult = parseInt(endMultiplier, 10) || 20;
  const totalMultipliers = endMult - startMult + 1;

  let table, multiplier;

  if (mode === 'sequential') {
    // Determine table and multiplier based on index
    const totalCombos = selectedTables.length * totalMultipliers;
    const currentIdx = index % totalCombos;
    const tableIdx = Math.floor(currentIdx / totalMultipliers);
    const multOffset = currentIdx % totalMultipliers;

    table = selectedTables[tableIdx];
    multiplier = startMult + multOffset;
  } else {
    // Random
    table = randomChoice(selectedTables);
    multiplier = randomRange(startMult, endMult);
  }

  const product = table * multiplier;
  const qType = type === 'mixed' ? randomChoice(['direct', 'missing', 'reverse']) : type;

  let questionText = '';
  let voiceText = '';
  let answer = '';

  if (qType === 'missing') {
    questionText = `${table} × ? = ${product}`;
    voiceText = `What number multiplied by ${numberToWords(table)} gives ${numberToWords(product)}?`;
    answer = multiplier.toString();
  } else if (qType === 'reverse') {
    questionText = `${product} ÷ ${table} = ?`;
    voiceText = `What is ${numberToWords(product)} divided by ${numberToWords(table)}?`;
    answer = multiplier.toString();
  } else {
    // direct
    questionText = `${table} × ${multiplier} = ?`;
    voiceText = `What is ${numberToWords(table)} multiplied by ${numberToWords(multiplier)}?`;
    answer = product.toString();
  }

  return {
    question: questionText,
    voiceText,
    answer,
    explanation: `Because ${table} times ${multiplier} equals ${product}.`
  };
};

// 2. Squares Practice
export const generateSquaresQuestion = (config, index = 0) => {
  const { mode, maxNumber } = config;
  const max = parseInt(maxNumber, 10) || 30;
  
  let num;
  if (mode === 'sequential') {
    num = (index % (max - 1)) + 2; // From 2 to max
  } else {
    num = randomRange(2, max);
  }

  const answer = (num * num).toString();
  return {
    question: `${num}² = ?`,
    voiceText: `What is the square of ${numberToWords(num)}?`,
    answer,
    explanation: `${num} multiplied by ${num} is ${answer}.`
  };
};

// 3. Cubes Practice
export const generateCubesQuestion = (config, index = 0) => {
  const { mode, maxNumber } = config;
  const max = parseInt(maxNumber, 10) || 15;
  
  let num;
  if (mode === 'sequential') {
    num = (index % (max - 1)) + 2; // From 2 to max
  } else {
    num = randomRange(2, max);
  }

  const answer = (num * num * num).toString();
  return {
    question: `${num}³ = ?`,
    voiceText: `What is the cube of ${numberToWords(num)}?`,
    answer,
    explanation: `${num} multiplied by itself three times is ${answer}.`
  };
};

// 4. Alphabet Position
export const generateAlphabetPositionQuestion = (config, index = 0) => {
  const { type } = config; // left, right, reverse, mixed
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  const selectedType = type === 'mixed' ? randomChoice(['left', 'right', 'reverse']) : type;
  const letterIdx = randomRange(0, 25);
  const letter = alphabet[letterIdx];
  const posFromLeft = letterIdx + 1;
  const posFromRight = 26 - letterIdx;

  let question = '';
  let voiceText = '';
  let answer = '';
  let explanation = '';

  if (selectedType === 'left') {
    question = `What is the position of letter '${letter}' from Left?`;
    voiceText = `What is the position of letter ${letter} from the left?`;
    answer = posFromLeft.toString();
    explanation = `${letter} is the ${posFromLeft}th letter of the alphabet.`;
  } else if (selectedType === 'right') {
    question = `What is the position of letter '${letter}' from Right?`;
    voiceText = `What is the position of letter ${letter} from the right?`;
    answer = posFromRight.toString();
    explanation = `Position from right = 27 - position from left (27 - ${posFromLeft} = ${posFromRight}).`;
  } else {
    // reverse
    question = `Which letter is at position ${posFromLeft}?`;
    voiceText = `Which letter is at position ${numberToWords(posFromLeft)}?`;
    answer = letter;
    explanation = `The ${posFromLeft}th letter of the alphabet is ${letter}.`;
  }

  return {
    question,
    voiceText,
    answer,
    explanation
  };
};

// 5. Equidistant Letter Pair
export const generateEquidistantPairQuestion = (config, index = 0) => {
  const { mode, difficulty } = config; // easy (gap<=5), medium (gap<=10), hard (gap<=20)
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  let maxGap = 5;
  if (difficulty === 'medium') maxGap = 10;
  if (difficulty === 'hard') maxGap = 20;

  // Let's generate a gap size
  const gap = mode === 'sequential' ? (index % (maxGap - 2)) + 3 : randomRange(3, maxGap);
  
  // Find a valid starting position
  const startIdx = randomRange(0, 25 - gap);
  const endIdx = startIdx + gap;

  const startChar = alphabet[startIdx];
  const endChar = alphabet[endIdx];

  // Randomly choose sub-question type:
  // 1. Missing pair inside: "B and ? , E and ?" (Answer: "C and D")
  // 2. Midpoint: "Which letter is exactly midway between A and E?" (Only if gap is even, meaning odd index difference)
  // 3. Solve starting midpoint: "Midway between ? and E is C" -> solve for ? (Answer: "A")
  
  const hasMidpoint = gap % 2 === 0;
  const qType = hasMidpoint ? randomChoice(['pair', 'midway', 'midway-solve']) : 'pair';

  let question = '';
  let voiceText = '';
  let answer = '';
  let explanation = '';

  if (qType === 'midway') {
    const midIdx = startIdx + (gap / 2);
    question = `Which letter is exactly midway between '${startChar}' and '${endChar}'?`;
    voiceText = `Which letter is exactly midway between ${startChar} and ${endChar}?`;
    answer = alphabet[midIdx];
    explanation = `${startChar}(${startIdx + 1}) and ${endChar}(${endIdx + 1}) have midpoint at position ${(startIdx + endIdx + 2) / 2} which is ${answer}.`;
  } else if (qType === 'midway-solve') {
    const midIdx = startIdx + (gap / 2);
    const midChar = alphabet[midIdx];
    const solveFirst = Math.random() > 0.5;

    if (solveFirst) {
      question = `Midway between ? and '${endChar}' is '${midChar}'.`;
      voiceText = `Midway between what letter and ${endChar} is ${midChar}?`;
      answer = startChar;
      explanation = `Since ${midChar} is midway, position is (${startChar} + ${endChar})/2, which gives ${startChar}.`;
    } else {
      question = `Midway between '${startChar}' and ? is '${midChar}'.`;
      voiceText = `Midway between ${startChar} and what letter is ${midChar}?`;
      answer = endChar;
      explanation = `Since ${midChar} is midway, position is (${startChar} + ${endChar})/2, which gives ${endChar}.`;
    }
  } else {
    // Missing equidistant pair
    // e.g. "B and ?, E and ?" -> answer "C and D"
    // B is startChar, E is endChar. The next inside is startChar+1 and endChar-1
    const pair1 = alphabet[startIdx + 1];
    const pair2 = alphabet[endIdx - 1];

    question = `'${startChar}' and ? , '${endChar}' and ?`;
    voiceText = `Find the missing equidistant letters inside the pair of ${startChar} and ${endChar}.`;
    answer = `${pair1} and ${pair2}`;
    explanation = `Moving one step inside from ${startChar} gives ${pair1}, and one step inside from ${endChar} gives ${pair2}.`;
  }

  return {
    question,
    voiceText,
    answer,
    explanation
  };
};

// 6. Number Series
export const generateNumberSeriesQuestion = (config) => {
  const { difficulty } = config; // easy, medium, hard
  
  let series = [];
  let nextVal = 0;
  let explanation = '';
  
  const type = difficulty || 'easy';

  if (type === 'easy') {
    const rule = randomChoice(['add', 'sub', 'mult', 'alt-add']);
    if (rule === 'add') {
      const step = randomRange(2, 9);
      const start = randomRange(1, 20);
      series = Array.from({ length: 5 }, (_, i) => start + i * step);
      nextVal = start + 5 * step;
      explanation = `Add ${step} to each term.`;
    } else if (rule === 'sub') {
      const step = randomRange(2, 8);
      const start = randomRange(50, 90);
      series = Array.from({ length: 5 }, (_, i) => start - i * step);
      nextVal = start - 5 * step;
      explanation = `Subtract ${step} from each term.`;
    } else if (rule === 'mult') {
      const factor = randomChoice([2, 3, 5]);
      const start = randomRange(1, 5);
      series = Array.from({ length: 4 }, (_, i) => start * Math.pow(factor, i));
      nextVal = start * Math.pow(factor, 4);
      explanation = `Multiply each term by ${factor}.`;
    } else {
      // alt-add
      const step1 = randomRange(2, 5);
      const step2 = randomRange(5, 8);
      const start = randomRange(5, 15);
      series = [start];
      for (let i = 1; i < 5; i++) {
        series.push(series[i - 1] + (i % 2 === 1 ? step1 : step2));
      }
      nextVal = series[4] + (5 % 2 === 1 ? step1 : step2);
      explanation = `Alternatingly add ${step1} and ${step2}.`;
    }
  } else if (type === 'medium') {
    const rule = randomChoice(['squares', 'cubes', 'double-diff', 'fibonacci']);
    if (rule === 'squares') {
      const start = randomRange(1, 10);
      const startSquare = randomRange(1, 4);
      series = [start];
      for (let i = 0; i < 4; i++) {
        series.push(series[i] + Math.pow(startSquare + i, 2));
      }
      nextVal = series[4] + Math.pow(startSquare + 4, 2);
      explanation = `Add consecutive squares: ${Array.from({ length: 5 }, (_, i) => Math.pow(startSquare + i, 2)).join(', ')}.`;
    } else if (rule === 'cubes') {
      const start = randomRange(1, 5);
      const startCube = randomRange(1, 3);
      series = [start];
      for (let i = 0; i < 4; i++) {
        series.push(series[i] + Math.pow(startCube + i, 3));
      }
      nextVal = series[4] + Math.pow(startCube + 4, 3);
      explanation = `Add consecutive cubes: ${Array.from({ length: 5 }, (_, i) => Math.pow(startCube + i, 3)).join(', ')}.`;
    } else if (rule === 'double-diff') {
      const diffStart = randomRange(2, 5);
      const diffDiff = randomRange(2, 4);
      const start = randomRange(10, 30);
      
      series = [start];
      let currentDiff = diffStart;
      for (let i = 0; i < 4; i++) {
        series.push(series[i] + currentDiff);
        currentDiff += diffDiff;
      }
      nextVal = series[4] + currentDiff;
      explanation = `The difference between terms increases by ${diffDiff} each time.`;
    } else {
      // fibonacci-like
      const n1 = randomRange(1, 6);
      const n2 = randomRange(2, 8);
      series = [n1, n2];
      for (let i = 2; i < 5; i++) {
        series.push(series[i - 1] + series[i - 2]);
      }
      nextVal = series[4] + series[3];
      explanation = `Each term is the sum of the two preceding terms (Fibonacci sequence).`;
    }
  } else {
    // hard
    const rule = randomChoice(['mult-add', 'prime-diff', 'complex']);
    if (rule === 'mult-add') {
      const factor = randomRange(2, 3);
      const step = randomChoice([-2, -1, 1, 2, 3]);
      const start = randomRange(2, 5);
      series = [start];
      for (let i = 0; i < 4; i++) {
        series.push(series[i] * factor + step);
      }
      nextVal = series[4] * factor + step;
      explanation = `Multiply by ${factor} and add/subtract ${Math.abs(step)}.`;
    } else if (rule === 'prime-diff') {
      const primes = [2, 3, 5, 7, 11, 13, 17, 19];
      const startIdx = randomRange(0, 3);
      const start = randomRange(10, 20);
      series = [start];
      for (let i = 0; i < 4; i++) {
        series.push(series[i] + primes[startIdx + i]);
      }
      nextVal = series[4] + primes[startIdx + 4];
      explanation = `Add consecutive prime numbers starting from ${primes[startIdx]}.`;
    } else {
      // complex alternate geometric
      const start = randomRange(1, 4);
      series = [start];
      for (let i = 1; i < 5; i++) {
        if (i % 2 === 1) {
          series.push(series[i - 1] * 2 + 1);
        } else {
          series.push(series[i - 1] * 3 - 1);
        }
      }
      nextVal = 5 % 2 === 1 ? series[4] * 2 + 1 : series[4] * 3 - 1;
      explanation = `Alternating rules: (term × 2 + 1) and (term × 3 - 1).`;
    }
  }

  const seriesStr = series.join('   ') + '   ?';
  const voiceStr = `Complete the number series: ${series.join(', ')}. What comes next?`;
  
  return {
    question: seriesStr,
    voiceText: voiceStr,
    answer: nextVal.toString(),
    explanation: `The series is: ${series.join(', ')}, and the next term is ${nextVal}. Rule: ${explanation}`
  };
};

// 7. Coding Decoding
export const generateCodingDecodingQuestion = () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const words = [
    'CAT', 'DOG', 'PEN', 'MUG', 'BAG', 'CUP', 'SUN', 'MAP', 'BUS', 'CAR',
    'BOOK', 'DESK', 'STAR', 'BLUE', 'RED', 'FISH', 'TREE', 'LION', 'BIRD',
    'KING', 'ROAD', 'COIN', 'LAMP', 'DOOR', 'WIND', 'GOLD', 'FIRE', 'CAMP'
  ];

  const word = randomChoice(words);
  const ruleType = randomChoice(['shift-1', 'shift-2', 'shift-minus-1', 'reverse']);
  
  let codedWord = '';
  let targetWord = randomChoice(words.filter(w => w !== word && w.length === word.length));
  if (!targetWord) targetWord = randomChoice(words.filter(w => w !== word));
  
  let targetAnswer = '';
  let ruleDesc = '';

  const encode = (str, shift) => {
    return str.split('').map(char => {
      const idx = alphabet.indexOf(char);
      const newIdx = (idx + shift + 26) % 26;
      return alphabet[newIdx];
    }).join('');
  };

  if (ruleType === 'shift-1') {
    codedWord = encode(word, 1);
    targetAnswer = encode(targetWord, 1);
    ruleDesc = 'Each letter is shifted forward by 1 (+1).';
  } else if (ruleType === 'shift-2') {
    codedWord = encode(word, 2);
    targetAnswer = encode(targetWord, 2);
    ruleDesc = 'Each letter is shifted forward by 2 (+2).';
  } else if (ruleType === 'shift-minus-1') {
    codedWord = encode(word, -1);
    targetAnswer = encode(targetWord, -1);
    ruleDesc = 'Each letter is shifted backward by 1 (-1).';
  } else {
    // Reverse spelling or opposite alphabet (A->Z, B->Y)
    const oppositeAlphabet = (str) => {
      return str.split('').map(char => {
        const idx = alphabet.indexOf(char);
        return alphabet[25 - idx];
      }).join('');
    };
    codedWord = oppositeAlphabet(word);
    targetAnswer = oppositeAlphabet(targetWord);
    ruleDesc = 'Each letter is replaced with its opposite letter in the alphabet (A to Z, B to Y, etc.).';
  }

  const question = `If ${word} is coded as ${codedWord}, how is ${targetWord} coded?`;
  const voiceText = `If ${word.split('').join(' ')} is coded as ${codedWord.split('').join(' ')}, how is ${targetWord.split('').join(' ')} coded?`;

  return {
    question,
    voiceText,
    answer: targetAnswer,
    explanation: `The coding rule is: ${ruleDesc}. Applying this to ${targetWord} gives ${targetAnswer}.`
  };
};

// 8. Blood Relations
export const generateBloodRelationsQuestion = () => {
  const maleNames = ['Amit', 'Rahul', 'Rohan', 'Vijay', 'Suresh', 'Vikram', 'Deepak'];
  const femaleNames = ['Neha', 'Priya', 'Sunita', 'Anjali', 'Kiran', 'Pooja', 'Meena'];
  
  const m1 = randomChoice(maleNames);
  const m2 = randomChoice(maleNames.filter(n => n !== m1));
  const f1 = randomChoice(femaleNames);
  const f2 = randomChoice(femaleNames.filter(n => n !== f1));

  const templates = [
    {
      q: `${m1} is the brother of ${f1}. ${f1} is the mother of ${m2}. How is ${m1} related to ${m2}?`,
      voice: `${m1} is the brother of ${f1}. ${f1} is the mother of ${m2}. How is ${m1} related to ${m2}?`,
      ans: 'Uncle',
      synonyms: ['maternal uncle', 'uncle', 'mama'],
      exp: `${m1} is brother of ${f1} (who is mother of ${m2}), which makes ${m1} the Maternal Uncle.`
    },
    {
      q: `${f1} is the sister of ${m1}. ${m1} is the father of ${f2}. How is ${f1} related to ${f2}?`,
      voice: `${f1} is the sister of ${m1}. ${m1} is the father of ${f2}. How is ${f1} related to ${f2}?`,
      ans: 'Aunt',
      synonyms: ['aunt', 'bua', 'paternal aunt'],
      exp: `${f1} is sister of ${m1} (who is father of ${f2}), which makes ${f1} the Aunt (Bua).`
    },
    {
      q: `${m1} is the father of ${m2}. ${m2} is the sister of ${f1}. How is ${m1} related to ${f1}?`,
      voice: `${m1} is the father of ${m2}. ${m2} is the sister of ${f1}. How is ${m1} related to ${f1}?`,
      ans: 'Father',
      synonyms: ['father', 'papa', 'dad'],
      exp: `${m1} is father of ${m2}, and ${m2} is sister of ${f1}. Thus ${m1} is also the Father of ${f1}.`
    },
    {
      q: `${f1} is the mother of ${m1}. ${m1} is the brother of ${m2}. How is ${f1} related to ${m2}?`,
      voice: `${f1} is the mother of ${m1}. ${m1} is the brother of ${m2}. How is ${f1} related to ${m2}?`,
      ans: 'Mother',
      synonyms: ['mother', 'mom', 'mummy'],
      exp: `${f1} is mother of ${m1}, and ${m1} is brother of ${m2}. Thus ${f1} is also the Mother of ${m2}.`
    },
    {
      q: `${m1} is the son of ${f1}. ${f1} is the wife of ${m2}. How is ${m2} related to ${m1}?`,
      voice: `${m1} is the son of ${f1}. ${f1} is the wife of ${m2}. How is ${m2} related to ${m1}?`,
      ans: 'Father',
      synonyms: ['father', 'dad', 'papa'],
      exp: `${m2} is husband of ${f1} (who is mother of ${m1}), which makes ${m2} the Father of ${m1}.`
    }
  ];

  const selected = randomChoice(templates);

  return {
    question: selected.q,
    voiceText: selected.voice,
    answer: selected.ans,
    synonyms: selected.synonyms,
    explanation: selected.exp
  };
};

// 9. Direction Sense
export const generateDirectionSenseQuestion = () => {
  const names = ['Rohan', 'Amit', 'Sunita', 'Kiran', 'Deepak', 'Anjali'];
  const name = randomChoice(names);
  
  const directions = ['North', 'East', 'South', 'West'];

  // Let's generate a random set of movements
  // Template 1: Facings after turnings
  // Template 2: Displacement and direction relative to start
  const type = randomChoice(['facing', 'relative']);

  if (type === 'facing') {
    const startDirIdx = randomRange(0, 3);
    const startDir = directions[startDirIdx];
    
    // Series of turns: right, left, right etc.
    const turns = [
      randomChoice(['right', 'left']),
      randomChoice(['right', 'left']),
      randomChoice(['right', 'left'])
    ];

    let currentDirIdx = startDirIdx;
    turns.forEach(turn => {
      if (turn === 'right') {
        currentDirIdx = (currentDirIdx + 1) % 4;
      } else {
        currentDirIdx = (currentDirIdx - 1 + 4) % 4;
      }
    });

    const finalDir = directions[currentDirIdx];
    const turnsText = `turns ${turns[0]}, walks 5m, then turns ${turns[1]} and walks 10m, and finally turns ${turns[2]} and walks 2m`;

    const question = `${name} starts walking towards ${startDir}. After walking 15m, he ${turnsText}. Which direction is he facing now?`;
    const voiceText = `${name} starts walking towards ${startDir}. After walking fifteen meters, he ${turnsText}. Which direction is he facing now?`;

    return {
      question,
      voiceText,
      answer: finalDir,
      explanation: `Starting from ${startDir}:\n- 1st turn (${turns[0]}) points him ${directions[(startDirIdx + (turns[0] === 'right' ? 1 : -1) + 4) % 4]}.\n- 2nd turn (${turns[1]}) points him ${directions[(startDirIdx + (turns[0] === 'right' ? 1 : -1) + (turns[1] === 'right' ? 1 : -1) + 4) % 4]}.\n- 3rd turn (${turns[2]}) points him ${finalDir}.`
    };
  } else {
    // Relative position
    // E.g. "A man walks 4km North, then turns right and walks 3km. How far and in which direction is he from his starting point?"
    // Let's keep it simple: North-East, South-West, etc.
    const d1 = randomChoice(['North', 'South']);
    const d2 = randomChoice(['East', 'West']);
    const dist1 = randomChoice([3, 6, 8, 5]);
    const dist2 = randomChoice([4, 8, 6, 12]);

    const pythagorean = Math.sqrt(dist1*dist1 + dist2*dist2);
    const isInt = Number.isInteger(pythagorean);
    const distAns = isInt ? pythagorean : parseFloat(pythagorean.toFixed(1));

    const finalDir = `${d1}-${d2}`;
    
    const question = `${name} walks ${dist1}km ${d1}, then turns ${d2 === 'East' ? 'right' : 'left'} and walks ${dist2}km. In which direction is he from the starting point?`;
    const voiceText = `${name} walks ${numberToWords(dist1)} kilometers ${d1}, then turns ${d2 === 'East' ? 'right' : 'left'} and walks ${numberToWords(dist2)} kilometers. In which direction is he from the starting point?`;

    return {
      question,
      voiceText,
      answer: `${d1}-${d2}`,
      synonyms: [finalDir.toLowerCase(), `${d1} ${d2}`.toLowerCase(), `${d1}${d2}`.toLowerCase()],
      explanation: `Walking ${dist1}km ${d1} and then ${dist2}km ${d2} places him in the ${d1}-${d2} direction relative to the start.`
    };
  }
};

// 10. Ranking & Order
export const generateRankingOrderQuestion = () => {
  const names = ['Rohan', 'Amit', 'Neha', 'Priya', 'Suresh', 'Anjali'];
  const name = randomChoice(names);
  
  const type = randomChoice(['total', 'position', 'shortest']);

  if (type === 'total') {
    const top = randomRange(5, 25);
    const bottom = randomRange(8, 30);
    const total = top + bottom - 1;

    const question = `In a class, ${name} is ranked ${top}th from the top and ${bottom}th from the bottom. How many students are there in the total class?`;
    const voiceText = `In a class, ${name} is ranked ${numberToWords(top)}th from the top and ${numberToWords(bottom)}th from the bottom. How many students are there in the total class?`;

    return {
      question,
      voiceText,
      answer: total.toString(),
      explanation: `Total students = Position from Top + Position from Bottom - 1 = ${top} + ${bottom} - 1 = ${total}. (We subtract 1 because ${name} is counted twice).`
    };
  } else if (type === 'position') {
    const total = randomRange(30, 60);
    const left = randomRange(10, total - 10);
    const right = total - left + 1;

    const question = `In a row of ${total} students, ${name} is ${left}th from the left end. What is his position from the right end?`;
    const voiceText = `In a row of ${numberToWords(total)} students, ${name} is ${numberToWords(left)}th from the left end. What is his position from the right end?`;

    return {
      question,
      voiceText,
      answer: right.toString(),
      explanation: `Position from Right = Total students - Position from Left + 1 = ${total} - ${left} + 1 = ${right}.`
    };
  } else {
    // comparison shortest / tallest
    const [p1, p2, p3, p4] = ['Amit', 'Rahul', 'Suresh', 'Vikram'];
    // A > B, B > C, C > D
    const question = `${p1} is taller than ${p2}. ${p2} is taller than ${p3}. ${p4} is shorter than ${p3}. Who is the shortest?`;
    const voiceText = `${p1} is taller than ${p2}. ${p2} is taller than ${p3}. ${p4} is shorter than ${p3}. Who is the shortest?`;

    return {
      question,
      voiceText,
      answer: p4,
      explanation: `Height order from tallest to shortest is: ${p1} > ${p2} > ${p3} > ${p4}. Therefore, ${p4} is the shortest.`
    };
  }
};

// Daily Challenge Generator: Returns a mix of 10 random topics
export const generateDailyChallenge = () => {
  const configs = [
    { topicId: 'tables', config: { mode: 'random', type: 'mixed', tables: '2-20', startMultiplier: 2, endMultiplier: 10 } },
    { topicId: 'squares', config: { mode: 'random', maxNumber: 40 } },
    { topicId: 'cubes', config: { mode: 'random', maxNumber: 20 } },
    { topicId: 'alphabet-position', config: { type: 'mixed' } },
    { topicId: 'equidistant-pair', config: { mode: 'random', difficulty: 'medium' } },
    { topicId: 'number-series', config: { difficulty: 'medium' } },
    { topicId: 'coding-decoding', config: {} },
    { topicId: 'blood-relations', config: {} },
    { topicId: 'direction-sense', config: {} },
    { topicId: 'ranking-order', config: {} }
  ];

  // Pick 5 random topics and generate a question for each
  const selectedConfigs = shuffleArray(configs).slice(0, 5);
  
  return selectedConfigs.map((item, idx) => {
    let q;
    switch (item.topicId) {
      case 'tables': q = generateTablesQuestion(item.config); break;
      case 'squares': q = generateSquaresQuestion(item.config); break;
      case 'cubes': q = generateCubesQuestion(item.config); break;
      case 'alphabet-position': q = generateAlphabetPositionQuestion(item.config); break;
      case 'equidistant-pair': q = generateEquidistantPairQuestion(item.config); break;
      case 'number-series': q = generateNumberSeriesQuestion(item.config); break;
      case 'coding-decoding': q = generateCodingDecodingQuestion(); break;
      case 'blood-relations': q = generateBloodRelationsQuestion(); break;
      case 'direction-sense': q = generateDirectionSenseQuestion(); break;
      case 'ranking-order': q = generateRankingOrderQuestion(); break;
      default: q = { question: '1+1=?', voiceText: 'what is one plus one', answer: '2' };
    }
    return {
      id: `dc-${idx}-${Date.now()}`,
      topicId: item.topicId,
      ...q
    };
  });
};

// General function to call correct generator
export const generateQuestion = (topicId, config = {}, index = 0) => {
  switch (topicId) {
    case 'tables-practice':
    case 'tables':
      return generateTablesQuestion(config, index);
    case 'squares-practice':
    case 'squares':
      return generateSquaresQuestion(config, index);
    case 'cubes-practice':
    case 'cubes':
      return generateCubesQuestion(config, index);
    case 'alphabet-position':
      return generateAlphabetPositionQuestion(config, index);
    case 'equidistant-pair':
      return generateEquidistantPairQuestion(config, index);
    case 'number-series':
      return generateNumberSeriesQuestion(config, index);
    case 'coding-decoding':
      return generateCodingDecodingQuestion(config, index);
    case 'blood-relations':
    case 'blood-relation':
      return generateBloodRelationsQuestion(config, index);
    case 'direction-sense':
      return generateDirectionSenseQuestion(config, index);
    case 'ranking-order':
      return generateRankingOrderQuestion(config, index);
    default:
      return {
        question: 'No topic selected',
        voiceText: 'No topic selected',
        answer: '',
        explanation: ''
      };
  }
};

// Fisher-Yates Shuffle Algorithm
export const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Generates the entire question pool based on topic settings
export const generateTopicPool = (topicId, config = {}) => {
  let pool = [];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  switch (topicId) {
    case 'tables-practice':
    case 'tables': {
      const { type, tables, startMultiplier, endMultiplier } = config;
      
      let selectedTables = [17];
      if (typeof tables === 'string') {
        if (tables.includes('-')) {
          const [start, end] = tables.split('-').map(Number);
          selectedTables = Array.from({ length: end - start + 1 }, (_, i) => start + i);
        } else if (tables.includes(',')) {
          selectedTables = tables.split(',').map(Number).filter(n => !isNaN(n));
        } else {
          const single = parseInt(tables, 10);
          if (!isNaN(single)) selectedTables = [single];
        }
      } else if (Array.isArray(tables)) {
        selectedTables = tables;
      } else if (typeof tables === 'number') {
        selectedTables = [tables];
      }

      const startMult = parseInt(startMultiplier, 10) || 2;
      const endMult = parseInt(endMultiplier, 10) || 20;

      for (const table of selectedTables) {
        for (let mult = startMult; mult <= endMult; mult++) {
          const qType = type === 'mixed' ? randomChoice(['direct', 'missing', 'reverse']) : type;
          const product = table * mult;
          let questionText = '', voiceText = '', answer = '';

          if (qType === 'missing') {
            questionText = `${table} × ? = ${product}`;
            voiceText = `What number multiplied by ${numberToWords(table)} gives ${numberToWords(product)}?`;
            answer = mult.toString();
          } else if (qType === 'reverse') {
            questionText = `${product} ÷ ${table} = ?`;
            voiceText = `What is ${numberToWords(product)} divided by ${numberToWords(table)}?`;
            answer = mult.toString();
          } else {
            questionText = `${table} × ${mult} = ?`;
            voiceText = `What is ${numberToWords(table)} multiplied by ${numberToWords(mult)}?`;
            answer = product.toString();
          }

          pool.push({
            question: questionText,
            voiceText,
            answer,
            explanation: `Because ${table} times ${mult} equals ${product}.`
          });
        }
      }
      break;
    }

    case 'squares-practice':
    case 'squares': {
      const max = parseInt(config.maxNumber, 10) || 20;
      for (let num = 1; num <= max; num++) {
        const answer = (num * num).toString();
        pool.push({
          question: `${num}² = ?`,
          voiceText: `What is the square of ${numberToWords(num)}?`,
          answer,
          explanation: `${num} multiplied by ${num} is ${answer}.`
        });
      }
      break;
    }

    case 'cubes-practice':
    case 'cubes': {
      const max = parseInt(config.maxNumber, 10) || 20;
      for (let num = 1; num <= max; num++) {
        const answer = (num * num * num).toString();
        pool.push({
          question: `${num}³ = ?`,
          voiceText: `What is the cube of ${numberToWords(num)}?`,
          answer,
          explanation: `${num} multiplied by itself three times is ${answer}.`
        });
      }
      break;
    }

    case 'alphabet-position': {
      const type = config.type || 'mixed';
      const letters = alphabet.split('');

      const generateLetterQuestions = (letter, qType) => {
        const letterIdx = alphabet.indexOf(letter);
        const posFromLeft = letterIdx + 1;
        const posFromRight = 26 - letterIdx;

        if (qType === 'left') {
          return {
            question: `What is the position of letter '${letter}' from Left?`,
            voiceText: `What is the position of letter ${letter} from the left?`,
            answer: posFromLeft.toString(),
            explanation: `${letter} is the ${posFromLeft}th letter of the alphabet.`
          };
        } else if (qType === 'right') {
          return {
            question: `What is the position of letter '${letter}' from Right?`,
            voiceText: `What is the position of letter ${letter} from the right?`,
            answer: posFromRight.toString(),
            explanation: `Position from right = 27 - position from left (27 - ${posFromLeft} = ${posFromRight}).`
          };
        } else {
          return {
            question: `Which letter is at position ${posFromLeft}?`,
            voiceText: `Which letter is at position ${numberToWords(posFromLeft)}?`,
            answer: letter,
            explanation: `The ${posFromLeft}th letter of the alphabet is ${letter}.`
          };
        }
      };

      if (type === 'left' || type === 'right' || type === 'reverse') {
        letters.forEach(letter => {
          pool.push(generateLetterQuestions(letter, type));
        });
      } else {
        // Mixed: Generate all 78 unique combinations
        letters.forEach(letter => {
          pool.push(generateLetterQuestions(letter, 'left'));
          pool.push(generateLetterQuestions(letter, 'right'));
          pool.push(generateLetterQuestions(letter, 'reverse'));
        });
      }
      break;
    }

    case 'equidistant-pair': {
      const difficulty = config.difficulty || 'medium';
      let maxGap = 5;
      if (difficulty === 'medium') maxGap = 10;
      if (difficulty === 'hard') maxGap = 20;

      for (let gap = 3; gap <= maxGap; gap++) {
        for (let startIdx = 0; startIdx <= 25 - gap; startIdx++) {
          const endIdx = startIdx + gap;
          const startChar = alphabet[startIdx];
          const endChar = alphabet[endIdx];

          const hasMidpoint = gap % 2 === 0;
          if (hasMidpoint) {
            const midIdx = startIdx + (gap / 2);
            pool.push({
              question: `Which letter is exactly midway between '${startChar}' and '${endChar}'?`,
              voiceText: `Which letter is exactly midway between ${startChar} and ${endChar}?`,
              answer: alphabet[midIdx],
              explanation: `${startChar}(${startIdx + 1}) and ${endChar}(${endIdx + 1}) have midpoint at position ${(startIdx + endIdx + 2) / 2} which is ${alphabet[midIdx]}.`
            });
            const midChar = alphabet[midIdx];
            pool.push({
              question: `Midway between ? and '${endChar}' is '${midChar}'.`,
              voiceText: `Midway between what letter and ${endChar} is ${midChar}?`,
              answer: startChar,
              explanation: `Since ${midChar} is midway, position is (${startChar} + ${endChar})/2, which gives ${startChar}.`
            });
          }

          const pair1 = alphabet[startIdx + 1];
          const pair2 = alphabet[endIdx - 1];
          pool.push({
            question: `'${startChar}' and ? , '${endChar}' and ?`,
            voiceText: `Find the missing equidistant letters inside the pair of ${startChar} and ${endChar}.`,
            answer: `${pair1} and ${pair2}`,
            explanation: `Moving one step inside from ${startChar} gives ${pair1}, and one step inside from ${endChar} gives ${pair2}.`
          });
        }
      }
      break;
    }

    case 'number-series': {
      const difficulty = config.difficulty || 'easy';
      const count = parseInt(config.questionCount, 10) || 15;
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        let q = null;
        let attempts = 0;
        do {
          q = generateNumberSeriesQuestion({ difficulty });
          attempts++;
        } while (seen.has(q.question) && attempts < 50);
        seen.add(q.question);
        pool.push(q);
      }
      break;
    }

    case 'coding-decoding': {
      const count = parseInt(config.questionCount, 10) || 15;
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        let q = null;
        let attempts = 0;
        do {
          q = generateCodingDecodingQuestion();
          attempts++;
        } while (seen.has(q.question) && attempts < 50);
        seen.add(q.question);
        pool.push(q);
      }
      break;
    }

    case 'blood-relations':
    case 'blood-relation': {
      const count = parseInt(config.questionCount, 10) || 15;
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        let q = null;
        let attempts = 0;
        do {
          q = generateBloodRelationsQuestion();
          attempts++;
        } while (seen.has(q.question) && attempts < 50);
        seen.add(q.question);
        pool.push(q);
      }
      break;
    }

    case 'direction-sense': {
      const count = parseInt(config.questionCount, 10) || 15;
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        let q = null;
        let attempts = 0;
        do {
          q = generateDirectionSenseQuestion();
          attempts++;
        } while (seen.has(q.question) && attempts < 50);
        seen.add(q.question);
        pool.push(q);
      }
      break;
    }

    case 'ranking-order': {
      const count = parseInt(config.questionCount, 10) || 15;
      const seen = new Set();
      for (let i = 0; i < count; i++) {
        let q = null;
        let attempts = 0;
        do {
          q = generateRankingOrderQuestion();
          attempts++;
        } while (seen.has(q.question) && attempts < 50);
        seen.add(q.question);
        pool.push(q);
      }
      break;
    }

    default:
      break;
  }

  // Shuffle pool if mode is random
  if (config.mode === 'random') {
    pool = shuffleArray(pool);
  }

  return pool;
};
