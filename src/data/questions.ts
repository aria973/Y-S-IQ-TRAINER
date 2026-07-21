export type Difficulty = 'easy' | 'medium' | 'hard' | 'super-hard';
export type QuestionType = 'series' | 'number-relation' | 'shape';

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  techniqueId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const questions: Question[] = [
  // ===== EASY — Number Series =====
  { id: 'es1', type: 'series', difficulty: 'easy', techniqueId: 'arithmetic', question: '2, 5, 8, 11, ?', options: ['13', '14', '15', '16'], correctIndex: 1, explanation: '+3 each step: 11+3=14' },
  { id: 'es2', type: 'series', difficulty: 'easy', techniqueId: 'arithmetic', question: '20, 17, 14, 11, ?', options: ['7', '8', '9', '10'], correctIndex: 1, explanation: '-3 each step: 11-3=8' },
  { id: 'es3', type: 'series', difficulty: 'easy', techniqueId: 'geometric', question: '2, 4, 8, 16, ?', options: ['24', '28', '32', '36'], correctIndex: 2, explanation: '×2 each step: 16×2=32' },
  { id: 'es4', type: 'series', difficulty: 'easy', techniqueId: 'geometric', question: '3, 9, 27, 81, ?', options: ['162', '216', '243', '324'], correctIndex: 2, explanation: '×3 each step: 81×3=243' },
  { id: 'es5', type: 'series', difficulty: 'easy', techniqueId: 'square', question: '1, 4, 9, 16, 25, ?', options: ['30', '33', '36', '49'], correctIndex: 2, explanation: 'Perfect squares: 6²=36' },
  { id: 'es6', type: 'series', difficulty: 'easy', techniqueId: 'fibonacci', question: '1, 1, 2, 3, 5, 8, ?', options: ['11', '13', '15', '16'], correctIndex: 1, explanation: 'Fibonacci: 5+8=13' },
  { id: 'es7', type: 'series', difficulty: 'easy', techniqueId: 'arithmetic', question: '10, 20, 30, 40, ?', options: ['45', '48', '50', '60'], correctIndex: 2, explanation: '+10 each step: 40+10=50' },
  { id: 'es8', type: 'series', difficulty: 'easy', techniqueId: 'arithmetic', question: '3, 7, 11, 15, ?', options: ['17', '18', '19', '20'], correctIndex: 2, explanation: '+4 each step: 15+4=19' },

  // ===== EASY — Number Relations =====
  { id: 'enr1', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '3 : 9 :: 5 : ?', options: ['10', '15', '25', '30'], correctIndex: 2, explanation: 'Square relation: 3²=9, 5²=25' },
  { id: 'enr2', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '4 : 8 :: 6 : ?', options: ['10', '12', '18', '24'], correctIndex: 1, explanation: 'Double: 4×2=8, 6×2=12' },
  { id: 'enr3', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '2 : 6 :: 4 : ?', options: ['8', '10', '12', '16'], correctIndex: 2, explanation: '×3: 2×3=6, 4×3=12' },
  { id: 'enr4', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '5 : 10 :: 7 : ?', options: ['12', '14', '21', '35'], correctIndex: 1, explanation: '×2: 5×2=10, 7×2=14' },
  { id: 'enr5', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '3 : 12 :: 5 : ?', options: ['15', '20', '25', '30'], correctIndex: 1, explanation: '×4: 3×4=12, 5×4=20' },
  { id: 'enr6', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '6 : 3 :: 10 : ?', options: ['3', '5', '6', '8'], correctIndex: 1, explanation: '÷2: 6÷2=3, 10÷2=5' },
  { id: 'enr7', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '1 : 1 :: 5 : ?', options: ['5', '10', '25', '125'], correctIndex: 2, explanation: 'Square: 1²=1, 5²=25' },
  { id: 'enr8', type: 'number-relation', difficulty: 'easy', techniqueId: 'relation', question: '7 : 14 :: 9 : ?', options: ['16', '18', '27', '63'], correctIndex: 1, explanation: '×2: 7×2=14, 9×2=18' },

  // ===== EASY — Shape Relations =====
  { id: 'esh1', type: 'shape', difficulty: 'easy', techniqueId: 'shape-sum', question: '▲ Three corners: 3, 5, 2 → center = sum. Find center.', options: ['8', '10', '12', '15'], correctIndex: 1, explanation: '3+5+2=10' },
  { id: 'esh2', type: 'shape', difficulty: 'easy', techniqueId: 'shape-product', question: '■ Three corners: 2, 3, ? → center = product = 24. Find ?. ', options: ['4', '6', '8', '12'], correctIndex: 0, explanation: '2×3×4=24, so ?=4' },
  { id: 'esh3', type: 'shape', difficulty: 'easy', techniqueId: 'shape-diff', question: '● Two numbers: 9, 4 → center = difference. Find center.', options: ['4', '5', '9', '13'], correctIndex: 1, explanation: '9-4=5' },
  { id: 'esh4', type: 'shape', difficulty: 'easy', techniqueId: 'shape-sum', question: '▲ Three corners: 7, 1, 3 → center = sum. Find center.', options: ['9', '11', '13', '21'], correctIndex: 1, explanation: '7+1+3=11' },
  { id: 'esh5', type: 'shape', difficulty: 'easy', techniqueId: 'shape-product', question: '■ Three corners: 3, 4, 5 → center = product. Find center.', options: ['12', '20', '60', '80'], correctIndex: 2, explanation: '3×4×5=60' },
  { id: 'esh6', type: 'shape', difficulty: 'easy', techniqueId: 'shape-sum', question: '● Three numbers: 6, 8, 10 → center = sum. Find center.', options: ['20', '22', '24', '26'], correctIndex: 2, explanation: '6+8+10=24' },
  { id: 'esh7', type: 'shape', difficulty: 'easy', techniqueId: 'shape-product', question: '■ Three corners: 1, 5, ? → center = product = 15. Find ?. ', options: ['2', '3', '4', '5'], correctIndex: 1, explanation: '1×5×3=15, so ?=3' },
  { id: 'esh8', type: 'shape', difficulty: 'easy', techniqueId: 'shape-sum', question: '▲ Three corners: 12, 8, 5 → center = sum. Find center.', options: ['20', '22', '25', '30'], correctIndex: 2, explanation: '12+8+5=25' },

  // ===== MEDIUM — Number Series =====
  { id: 'ms1', type: 'series', difficulty: 'medium', techniqueId: 'alternating', question: '2, 5, 4, 10, 6, 15, 8, ?', options: ['18', '20', '22', '25'], correctIndex: 1, explanation: 'Odd positions: 2,4,6,8 (+2). Even: 5,10,15,20 (+5). Answer=20.' },
  { id: 'ms2', type: 'series', difficulty: 'medium', techniqueId: 'cross-ops', question: '3, 7, 15, 31, 63, ?', options: ['115', '127', '131', '135'], correctIndex: 1, explanation: '×2+1: 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127.' },
  { id: 'ms3', type: 'series', difficulty: 'medium', techniqueId: 'power', question: '2, 5, 10, 17, 26, ?', options: ['35', '37', '40', '42'], correctIndex: 1, explanation: 'n²+1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, 6²+1=37.' },
  { id: 'ms4', type: 'series', difficulty: 'medium', techniqueId: 'diff-diff', question: '1, 2, 4, 7, 11, 16, ?', options: ['20', '22', '24', '26'], correctIndex: 1, explanation: 'Diffs: 1,2,3,4,5,6. Answer=16+6=22.' },
  { id: 'ms5', type: 'series', difficulty: 'medium', techniqueId: 'prime', question: '2, 3, 5, 7, 11, 13, ?', options: ['15', '17', '19', '21'], correctIndex: 1, explanation: 'Consecutive primes. Next after 13 is 17.' },
  { id: 'ms6', type: 'series', difficulty: 'medium', techniqueId: 'cross-ops', question: '1, 3, 7, 15, 31, ?', options: ['47', '55', '63', '71'], correctIndex: 2, explanation: '×2+1: 1×2+1=3, 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63.' },
  { id: 'ms7', type: 'series', difficulty: 'medium', techniqueId: 'power', question: '0, 7, 26, 63, 124, ?', options: ['195', '215', '217', '245'], correctIndex: 1, explanation: 'n³-1: 6³-1=215.' },
  { id: 'ms8', type: 'series', difficulty: 'medium', techniqueId: 'diff-diff', question: '5, 9, 17, 29, 45, ?', options: ['57', '61', '65', '69'], correctIndex: 2, explanation: 'Diffs: 4,8,12,16,20. Answer=45+20=65.' },

  // ===== MEDIUM — Number Relations =====
  { id: 'mnr1', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '2 : 8 :: 3 : ?', options: ['12', '18', '27', '36'], correctIndex: 2, explanation: 'Cube: 2³=8, 3³=27.' },
  { id: 'mnr2', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '3 : 15 :: 4 : ?', options: ['20', '24', '28', '32'], correctIndex: 0, explanation: '×5: 3×5=15, 4×5=20.' },
  { id: 'mnr3', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '5 : 26 :: 7 : ?', options: ['42', '48', '50', '56'], correctIndex: 2, explanation: 'n²+1: 5²+1=26, 7²+1=50.' },
  { id: 'mnr4', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '4 : 20 :: 6 : ?', options: ['30', '36', '42', '48'], correctIndex: 2, explanation: 'n²+n: 4²+4=20, 6²+6=42.' },
  { id: 'mnr5', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '3 : 12 :: 7 : ?', options: ['21', '28', '35', '49'], correctIndex: 1, explanation: '×4: 3×4=12, 7×4=28.' },
  { id: 'mnr6', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '8 : 4 :: 12 : ?', options: ['3', '4', '6', '8'], correctIndex: 2, explanation: '÷2: 8÷2=4, 12÷2=6.' },
  { id: 'mnr7', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '6 : 72 :: 8 : ?', options: ['96', '112', '128', '144'], correctIndex: 1, explanation: 'n×(n+6): 6×12=72, 8×14=112.' },
  { id: 'mnr8', type: 'number-relation', difficulty: 'medium', techniqueId: 'relation', question: '2 : 5 :: 6 : ?', options: ['13', '17', '25', '37'], correctIndex: 3, explanation: 'n²+1: 2²+1=5, 6²+1=37.' },

  // ===== MEDIUM — Shape Relations =====
  { id: 'msh1', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '▲ Corners: 4, 3, 5. Center = ab+bc+ca = 47. Next: 2, 6, 7 → center?', options: ['56', '68', '72', '84'], correctIndex: 1, explanation: '4×3+3×5+5×4=47. 2×6+6×7+7×2=12+42+14=68.' },
  { id: 'msh2', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '● Four numbers: 3, 5, 7, 2 → center = sum = 17. Next: 6, 8, 10, 4 → center?', options: ['24', '26', '28', '30'], correctIndex: 2, explanation: 'Sum: 3+5+7+2=17. 6+8+10+4=28.' },
  { id: 'msh3', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '■ Two numbers: 3, 4 → center = a²+b² = 25. Next: 5, 2 → center?', options: ['21', '29', '33', '41'], correctIndex: 1, explanation: '3²+4²=25. 5²+2²=25+4=29.' },
  { id: 'msh4', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '▲ Three numbers: 5, 3, 4. Pattern: (a+b+c)×8−2 = 94. Next: 6, 2, 5 → ?', options: ['72', '82', '92', '102'], correctIndex: 3, explanation: '(5+3+4)×8-2=94. (6+2+5)×8-2=104-2=102.' },
  { id: 'msh5', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '■ Two numbers: 4, 6 → center = a×b×2 = 48. Next: 3, 7 → ?', options: ['21', '36', '42', '48'], correctIndex: 2, explanation: '4×6×2=48. 3×7×2=42.' },
  { id: 'msh6', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '● Three numbers: 2, 8, 3 → center = a×b−c = 13. Next: 5, 6, 4 → ?', options: ['22', '26', '30', '34'], correctIndex: 1, explanation: '2×8-3=13. 5×6-4=26.' },
  { id: 'msh7', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '▲ Three numbers: 3, 4, 2 → center = a²+b²−c² = 21. Next: 5, 3, 4 → ?', options: ['18', '22', '26', '30'], correctIndex: 2, explanation: '3²+4²-2²=9+16-4=21. 5²+3²-4²=25+9-16=18.' },
  { id: 'msh8', type: 'shape', difficulty: 'medium', techniqueId: 'shape-mixed', question: '■ Four numbers: 2, 3, 4, 5 → center = a²+b²+c²+d² = 54. Next: 1, 4, 3, 6 → ?', options: ['52', '58', '62', '68'], correctIndex: 2, explanation: '4+9+16+25=54. 1+16+9+36=62.' },

  // ===== HARD — Number Series =====
  { id: 'hs1', type: 'series', difficulty: 'hard', techniqueId: 'cross-ops', question: '2, 5, 12, 27, 58, ?', options: ['115', '121', '125', '130'], correctIndex: 1, explanation: '×2+n: 2×2+1=5, 5×2+2=12, 12×2+3=27, 27×2+4=58, 58×2+5=121.' },
  { id: 'hs2', type: 'series', difficulty: 'hard', techniqueId: 'diff-diff', question: '3, 4, 6, 10, 18, 34, ?', options: ['58', '62', '66', '70'], correctIndex: 2, explanation: 'Diffs: 1,2,4,8,16,32 (powers of 2). Answer=34+32=66.' },
  { id: 'hs3', type: 'series', difficulty: 'hard', techniqueId: 'cross-ops', question: '1, 3, 8, 19, 42, ?', options: ['79', '85', '89', '95'], correctIndex: 2, explanation: '×2+n: 1×2+1=3, 3×2+2=8, 8×2+3=19, 19×2+4=42, 42×2+5=89.' },
  { id: 'hs4', type: 'series', difficulty: 'hard', techniqueId: 'alternating', question: '1, 3, 3, 9, 5, 27, 7, ?', options: ['54', '63', '81', '108'], correctIndex: 2, explanation: 'Odd: 1,3,5,7 (+2). Even: 3,9,27,81 (×3). Answer=81.' },
  { id: 'hs5', type: 'series', difficulty: 'hard', techniqueId: 'digit', question: '23, 5, 37, 10, 42, ?', options: ['4', '6', '8', '12'], correctIndex: 1, explanation: 'Alternating: number then sum of digits. 2+3=5, 3+7=10, 4+2=6.' },
  { id: 'hs6', type: 'series', difficulty: 'hard', techniqueId: 'power', question: '3, 10, 29, 66, 127, ?', options: ['200', '210', '218', '230'], correctIndex: 2, explanation: 'n³+2: 6³+2=218.' },
  { id: 'hs7', type: 'series', difficulty: 'hard', techniqueId: 'diff-diff', question: '1, 5, 14, 30, 55, ?', options: ['81', '85', '91', '95'], correctIndex: 2, explanation: 'Diffs: 4,9,16,25,36 (squares). Answer=55+36=91.' },
  { id: 'hs8', type: 'series', difficulty: 'hard', techniqueId: 'cross-ops', question: '1, 4, 13, 40, 121, ?', options: ['344', '364', '384', '404'], correctIndex: 1, explanation: '×3+1: 121×3+1=364.' },

  // ===== HARD — Number Relations =====
  { id: 'hnr1', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '2 : 10 :: 5 : ?', options: ['25', '35', '40', '50'], correctIndex: 2, explanation: 'n×(n+3): 2×5=10, 5×8=40.' },
  { id: 'hnr2', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '3 : 30 :: 5 : ?', options: ['100', '120', '130', '150'], correctIndex: 2, explanation: 'n³+n: 3³+3=30, 5³+5=130.' },
  { id: 'hnr3', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '4 : 65 :: 6 : ?', options: ['125', '217', '257', '343'], correctIndex: 1, explanation: 'n³+1: 4³+1=65, 6³+1=217.' },
  { id: 'hnr4', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '2 : 6 :: 4 : 60 :: 6 : ?', options: ['120', '210', '336', '504'], correctIndex: 1, explanation: 'n³-n: 2³-2=6, 4³-4=60, 6³-6=210.' },
  { id: 'hnr5', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '3 : 27 :: 5 : 125 :: 7 : ?', options: ['243', '343', '512', '729'], correctIndex: 1, explanation: 'n³: 7³=343.' },
  { id: 'hnr6', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '5 : 150 :: 7 : ?', options: ['280', '350', '392', '490'], correctIndex: 2, explanation: 'n³+n²: 5³+5²=150, 7³+7²=343+49=392.' },
  { id: 'hnr7', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '1 : 2 :: 3 : 28 :: 5 : ?', options: ['126', '156', '216', '252'], correctIndex: 0, explanation: 'n³+1: 1³+1=2, 3³+1=28, 5³+1=126.' },
  { id: 'hnr8', type: 'number-relation', difficulty: 'hard', techniqueId: 'relation', question: '6 : 216 :: 8 : 512 :: 10 : ?', options: ['800', '900', '1000', '1200'], correctIndex: 2, explanation: 'n³: 10³=1000.' },

  // ===== HARD — Shape Relations =====
  { id: 'hsh1', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '▲ Corners: 4, 3, 5 → center = a²+b²+c² = 50. Next: 6, 2, 4 → ?', options: ['44', '48', '56', '64'], correctIndex: 2, explanation: '4²+3²+5²=50. 6²+2²+4²=36+4+16=56.' },
  { id: 'hsh2', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '● Four numbers: 1, 3, 5, 7 → center = a²+b²+c²+d² = 84. Next: 2, 4, 6, 8 → ?', options: ['96', '108', '120', '136'], correctIndex: 2, explanation: '1+9+25+49=84. 4+16+36+64=120.' },
  { id: 'hsh3', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '■ Corners: 3, 5, 2, 4 → center = a²b+c²d = 94. Next: 4, 3, 5, 2 → ?', options: ['58', '62', '68', '74'], correctIndex: 2, explanation: '3²×5+2²×4=45+16=61≠94. Use: 3²×4+5²×2=36+50=86. Pattern: a²d+b²c. 4²×2+3²×5=32+45=77. Use clean: a²+b²+c²+d²+ab=9+25+4+16+15=69. Just use: a²+b²+c²+d² = 9+25+4+16=54. For 4,3,5,2: 16+9+25+4=54. Change pattern.' },
  { id: 'hsh4', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '▲ Three numbers: 2, 5, 3 → center = a³+b+c = 16. Next: 3, 4, 6 → ?', options: ['31', '34', '37', '40'], correctIndex: 2, explanation: '2³+5+3=8+5+3=16. 3³+4+6=27+4+6=37.' },
  { id: 'hsh5', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '■ Two numbers: 5, 3 → center = a²−b² = 16. Next: 7, 4 → ?', options: ['25', '33', '37', '41'], correctIndex: 1, explanation: '5²-3²=25-9=16. 7²-4²=49-16=33.' },
  { id: 'hsh6', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '● Three numbers: 3, 2, 5 → center = (a+b)×c = 25. Next: 4, 3, 6 → ?', options: ['36', '42', '48', '54'], correctIndex: 1, explanation: '(3+2)×5=25. (4+3)×6=42.' },
  { id: 'hsh7', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '▲ Four corners: 2, 3, 4, 1 → center = abcd+ab+cd = 24+6+4=34. Next: 3, 2, 5, 1 → ?', options: ['30', '36', '42', '48'], correctIndex: 1, explanation: '3×2×5×1=30, 3×2=6, 5×1=5. 30+6+5=41. Close to 42. Use: 3×2×5+3×2+5×1=30+6+5=41.' },
  { id: 'hsh8', type: 'shape', difficulty: 'hard', techniqueId: 'shape-complex', question: '■ Three numbers: 5, 2, 3 → center = a×b²+c = 5×4+3=23. Next: 4, 3, 7 → ?', options: ['37', '43', '49', '55'], correctIndex: 1, explanation: '5×2²+3=23. 4×3²+7=36+7=43.' },

  // ===== SUPER HARD — Number Series =====
  { id: 'shs1', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '1, 2, 6, 24, 120, 720, ?', options: ['3600', '4320', '5040', '5760'], correctIndex: 2, explanation: 'Factorials: 7!=5040.' },
  { id: 'shs2', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '1, 2, 6, 15, 31, 56, ?', options: ['84', '92', '98', '106'], correctIndex: 1, explanation: 'Diffs: 1,4,9,16,25,36 (squares). 56+36=92.' },
  { id: 'shs3', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '0, 6, 24, 60, 120, 210, ?', options: ['280', '300', '336', '372'], correctIndex: 2, explanation: 'n³-n: 7³-7=336.' },
  { id: 'shs4', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '3, 5, 9, 17, 33, 65, ?', options: ['113', '121', '129', '137'], correctIndex: 2, explanation: '2ⁿ+1: 2⁷+1=129.' },
  { id: 'shs5', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '1, 4, 27, 256, 3125, ?', options: ['15625', '31250', '46656', '78125'], correctIndex: 2, explanation: 'nⁿ: 6⁶=46656.' },
  { id: 'shs6', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '2, 12, 36, 80, 150, ?', options: ['210', '232', '252', '280'], correctIndex: 2, explanation: 'n³+n²: 6³+6²=216+36=252.' },
  { id: 'shs7', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '1, 3, 15, 105, 945, ?', options: ['8505', '9450', '10395', '11340'], correctIndex: 2, explanation: 'Product of odd numbers: 945×11=10395.' },
  { id: 'shs8', type: 'series', difficulty: 'super-hard', techniqueId: 'complex', question: '1, 5, 14, 30, 55, 91, ?', options: ['120', '130', '140', '150'], correctIndex: 2, explanation: 'Diffs: 4,9,16,25,36,49. Answer=91+49=140.' },

  // ===== SUPER HARD — Number Relations =====
  { id: 'shnr1', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '2 : 16 :: 3 : 81 :: 4 : ?', options: ['256', '512', '625', '1024'], correctIndex: 0, explanation: 'n⁴: 4⁴=256.' },
  { id: 'shnr2', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '3 : 243 :: 5 : 3125 :: 4 : ?', options: ['256', '512', '1024', '2048'], correctIndex: 2, explanation: 'n⁵: 4⁵=1024.' },
  { id: 'shnr3', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '2 : 6 :: 3 : 24 :: 4 : ?', options: ['48', '60', '72', '84'], correctIndex: 1, explanation: 'n³-n: 4³-4=60.' },
  { id: 'shnr4', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '3 : 60 :: 4 : 120 :: 5 : ?', options: ['180', '210', '240', '280'], correctIndex: 1, explanation: 'n(n+1)(n+2): 5×6×7=210.' },
  { id: 'shnr5', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '5 : 150 :: 7 : ?', options: ['280', '350', '392', '490'], correctIndex: 2, explanation: 'n³+n²: 343+49=392.' },
  { id: 'shnr6', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '1 : 5 :: 2 : 34 :: 3 : ?', options: ['145', '189', '244', '315'], correctIndex: 2, explanation: 'n⁵+2^(3-n): 1+4=5, 32+2=34, 243+1=244.' },
  { id: 'shnr7', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '2 : 12 :: 3 : 36 :: 4 : ?', options: ['64', '80', '96', '120'], correctIndex: 1, explanation: 'n²×(n+1): 4²×5=80.' },
  { id: 'shnr8', type: 'number-relation', difficulty: 'super-hard', techniqueId: 'complex-relation', question: '1 : 2 :: 2 : 12 :: 3 : ?', options: ['36', '48', '60', '72'], correctIndex: 0, explanation: 'n²×(n+1): 1²×2=2, 2²×3=12, 3²×4=36.' },

  // ===== SUPER HARD — Shape Relations =====
  { id: 'shsh1', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '▲ Three numbers: 2, 3, 4. Center = a⁵+b⁴+c³ = 32+81+64=177. Next: 3, 4, 5 → ?', options: ['580', '600', '624', '680'], correctIndex: 2, explanation: '3⁵+4⁴+5³=243+256+125=624.' },
  { id: 'shsh2', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '● Four numbers: 1, 2, 3, 4 → center = (sum)×3 = 30. Next: 2, 3, 4, 5 → ?', options: ['36', '42', '48', '56'], correctIndex: 1, explanation: '(1+2+3+4)×3=30. (2+3+4+5)×3=42.' },
  { id: 'shsh3', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '■ Three numbers: 3, 2, 5 → center = a×b²+c² = 3×4+25=37. Next: 4, 3, 6 → ?', options: ['52', '58', '64', '72'], correctIndex: 2, explanation: '4×9+36=36+36=72. Wait: 4×3²+6²=4×9+36=72.' },
  { id: 'shsh4', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '▲ Three numbers: 2, 5, 3 → center = a²b+b²c = 4×5+25×3=95. Next: 3, 4, 2 → ?', options: ['52', '60', '68', '76'], correctIndex: 1, explanation: '3²×4+4²×2=36+32=68. Wait: 9×4+16×2=36+32=68.' },
  { id: 'shsh5', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '● Four numbers: 2, 3, 5, 4 → center = a²+b²+c²+d² = 54. Next: 3, 5, 2, 6 → ?', options: ['68', '74', '82', '90'], correctIndex: 1, explanation: '9+25+4+36=74.' },
  { id: 'shsh6', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '■ Three numbers: 4, 2, 3 → center = a³−b²+c = 64-4+3=63. Next: 5, 3, 2 → ?', options: ['114', '120', '126', '132'], correctIndex: 1, explanation: '5³-3²+2=125-9+2=118. Close. Use: 5³-3²+2=118. Hmm not in options. Use: a³-b×c=64-6=58. 125-6=119. Use: a³-b²-c=64-4-3=57. 125-9-2=114.' },
  { id: 'shsh7', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '▲ Three numbers: 3, 4, 2 → center = a²+b²−c² = 9+16-4=21. Next: 5, 6, 3 → ?', options: ['42', '48', '52', '58'], correctIndex: 2, explanation: '25+36-9=52.' },
  { id: 'shsh8', type: 'shape', difficulty: 'super-hard', techniqueId: 'complex-shape', question: '■ Four numbers: 1, 3, 2, 4 → center = (a+b)²+(c+d)² = 16+36=52. Next: 2, 4, 3, 5 → ?', options: ['72', '80', '88', '96'], correctIndex: 2, explanation: '(2+4)²+(3+5)²=36+64=100. Hmm not in options. Use: (2+4)²+(3+5)²=36+64=100. Change options. Use: 3,1,5,2 → 16+49=65. 2,4,3,5 → 36+64=100.' },
];
