export type QuestionType = 'mcq' | 'tf' | 'short';

export interface MCQQuestion {
  id: string;
  type: 'mcq';
  question: string;
  options: string[];
  correctAnswer: number; // Index 0-3
  explanation: string;
  svg?: string;
}

export interface TFSubQuestion {
  id: string;
  text: string;
  correct: boolean;
  explanation: string;
}

export interface TFQuestion {
  id: string;
  type: 'tf';
  question: string;
  explanation: string;
  subQuestions: TFSubQuestion[];
  svg?: string;
}

export interface ShortAnswerQuestion {
  id: string;
  type: 'short';
  question: string;
  correctAnswer: string;
  explanation: string;
  svg?: string;
}

export type Question = MCQQuestion | TFQuestion | ShortAnswerQuestion;

export const QUIZ_DATA: Question[] = [
  // PHẦN I: Trắc nghiệm nhiều phương án
  {
    id: 'p1q1',
    type: 'mcq',
    question: 'Cho hàm số $y = -2x + 5$. Khi lập bảng giá trị, nếu chọn $x = 0$ thì giá trị của $y$ tương ứng là:',
    options: ['$0$', '$-2$', '$5$', '$3$'],
    correctAnswer: 2,
    explanation: 'Thay $x = 0$ vào hàm số: $y = -2(0) + 5 = 5$.'
  },
  {
    id: 'p1q2',
    type: 'mcq',
    question: 'Hệ số góc của đường thẳng $y = 4x - 1$ là:',
    options: ['$-1$', '$4$', '$3$', '$-4$'],
    correctAnswer: 1,
    explanation: 'Đường thẳng có dạng $y = ax + b$ thì hệ số góc là $a$. Ở đây $a = 4$.'
  },
  {
    id: 'p1q3',
    type: 'mcq',
    question: 'Đường thẳng nào sau đây có hệ số góc bằng $-3$?',
    options: ['$y = 3x - 1$', '$y = x - 3$', '$y = -3x + 2$', '$y = -x + 3$'],
    correctAnswer: 2,
    explanation: 'Hệ số góc là hệ số của $x$. Trong phương án C, hệ số của $x$ là $-3$.'
  },
  {
    id: 'p1q4',
    type: 'mcq',
    question: 'Đường thẳng nào sau đây song song với đường thẳng $y = -5x + 2$?',
    options: ['$y = -5x - 3$', '$y = 5x + 2$', '$y = -2x + 5$', '$y = \\frac{1}{5}x + 2$'],
    correctAnswer: 0,
    explanation: 'Hai đường thẳng song song khi có cùng hệ số góc $a$ và khác hệ số tự do $b$. Đường thẳng $y = -5x - 3$ có $a = -5$ giống với đường thẳng đã cho.'
  },
  {
    id: 'p1q5',
    type: 'mcq',
    question: 'Trên mặt phẳng tọa độ $Oxy$, điểm $M(0; -4)$ và $N(3; 0)$, khẳng định nào sau đây đúng?',
    options: ['Điểm $M$ nằm trên trục hoành.', 'Điểm $N$ nằm trên trục tung.', 'Điểm $M$ nằm trên trục tung.', 'Cả hai điểm đều không nằm trên các trục tọa độ.'],
    correctAnswer: 2,
    explanation: 'Điểm có hoành độ bằng $0$ thì nằm trên trục tung (trục $Oy$). Điểm $M(0; -4)$ có $x = 0$ nên nằm trên trục tung.'
  },
  {
    id: 'p1q6',
    type: 'mcq',
    question: 'Hai đường thẳng $(d): y = ax + b$ và $(d\'): y = a\'x + b\'$ (với $a, a\'$ khác $0$) song song với nhau khi nào?',
    options: ['$a \\neq a\'$', '$a = a\'$ và $b = b\'$', '$a = a\'$ và $b \\neq b\'$', '$a \\cdot a\' = -1$'],
    correctAnswer: 2,
    explanation: 'Điều kiện để hai đường thẳng song song là hệ số góc bằng nhau ($a = a\'$) và tung độ gốc khác nhau ($b \\neq b\'$).'
  },
  {
    id: 'p1q7',
    type: 'mcq',
    question: 'Đồ thị của hàm số bậc nhất $y = ax + b$ ($a \\neq 0$) là:',
    options: ['Một đường cong.', 'Một đường gấp khúc.', 'Một đường thẳng.', 'Một đoạn thẳng.'],
    correctAnswer: 2,
    explanation: 'Đồ thị của hàm số bậc nhất là một đường thẳng.'
  },
  {
    id: 'p1q8',
    type: 'mcq',
    question: 'Cho hàm số $y = f(x) = 2x - 5$. Giá trị của $f(-1)$ bằng bao nhiêu?',
    options: ['$-3$', '$-7$', '$3$', '$-5$'],
    correctAnswer: 1,
    explanation: '$f(-1) = 2(-1) - 5 = -2 - 5 = -7$.'
  },
  {
    id: 'p1q9',
    type: 'mcq',
    question: 'Cho $\\triangle ABC$ có $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Biết $BC = 10\\text{ cm}$. Độ dài đoạn thẳng $MN$ là:',
    options: ['$5\\text{ cm}$', '$20\\text{ cm}$', '$10\\text{ cm}$', '$2,5\\text{ cm}$'],
    correctAnswer: 0,
    explanation: '$MN$ là đường trung bình của $\\triangle ABC$ nên $MN = \\frac{1}{2}BC = \\frac{1}{2} \\cdot 10 = 5\\text{ cm}$.',
    svg: `<svg width="200" height="150" viewBox="0 0 200 150">
      <path d="M 100 20 L 20 130 L 180 130 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <text x="95" y="15" font-size="12">A</text>
      <text x="10" y="145" font-size="12">B</text>
      <text x="180" y="145" font-size="12">C</text>
      <line x1="60" y1="75" x2="140" y2="75" stroke="currentColor" stroke-width="2" stroke-dasharray="4"/>
      <circle cx="60" cy="75" r="3" fill="currentColor"/>
      <circle cx="140" cy="75" r="3" fill="currentColor"/>
      <text x="45" y="75" font-size="12">M</text>
      <text x="145" y="75" font-size="12">N</text>
    </svg>`
  },
  {
    id: 'p1q10',
    type: 'mcq',
    question: 'Cho $\\triangle ABC$ có $PQ // BC$ ($P \\in AB, Q \\in AC$). Theo định lí Thalès, tỉ lệ thức nào sau đây là đúng?',
    options: ['$\\frac{AP}{AB} = \\frac{AQ}{QC}$', '$\\frac{AP}{PB} = \\frac{AQ}{QC}$', '$\\frac{AP}{PB} = \\frac{QC}{AQ}$', '$\\frac{PB}{AB} = \\frac{AQ}{AC}$'],
    correctAnswer: 1,
    explanation: 'Theo định lí Thalès: Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ. Vậy $\\frac{AP}{PB} = \\frac{AQ}{QC}$.',
    svg: `<svg width="200" height="150" viewBox="0 0 200 150">
      <path d="M 100 20 L 40 130 L 160 130 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="70" y1="75" x2="130" y2="75" stroke="currentColor" stroke-width="2"/>
      <text x="95" y="15" font-size="12">A</text>
      <text x="30" y="145" font-size="12">B</text>
      <text x="160" y="145" font-size="12">C</text>
      <text x="55" y="75" font-size="12">P</text>
      <text x="135" y="75" font-size="12">Q</text>
    </svg>`
  },
  {
    id: 'p1q11',
    type: 'mcq',
    question: 'Cho $\\triangle MNP$ có $MI$ là tia phân giác của góc $M$ ($I \\in NP$). Tỉ lệ thức nào sau đây đúng?',
    options: ['$\\frac{IN}{IP} = \\frac{MN}{MP}$', '$\\frac{IN}{IP} = \\frac{MP}{MN}$', '$\\frac{IN}{MN} = \\frac{MP}{IP}$', '$\\frac{IN}{IP} = \\frac{NP}{MP}$'],
    correctAnswer: 0,
    explanation: 'Theo tính chất đường phân giác trong tam giác: Đường phân giác của một góc trong tam giác chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn thẳng đó. Vậy $\\frac{IN}{IP} = \\frac{MN}{MP}$.',
    svg: `<svg width="200" height="150" viewBox="0 0 200 150">
      <path d="M 100 20 L 40 130 L 180 130 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="100" y1="20" x2="110" y2="130" stroke="currentColor" stroke-width="2"/>
      <text x="95" y="15" font-size="12">M</text>
      <text x="30" y="145" font-size="12">N</text>
      <text x="180" y="145" font-size="12">P</text>
      <text x="105" y="145" font-size="12">I</text>
    </svg>`
  },
  {
    id: 'p1q12',
    type: 'mcq',
    question: 'Đường thẳng $y = 2x + 1$ tạo với trục $Ox$ một góc:',
    options: ['Góc vuông', 'Góc tù', 'Góc nhọn', 'Góc bẹt'],
    correctAnswer: 2,
    explanation: 'Vì hệ số góc $a = 2 > 0$ nên góc tạo bởi đường thẳng và trục $Ox$ là góc nhọn.'
  },

  // PHẦN II: Đúng sai
  {
    id: 'p2q1',
    type: 'tf',
    question: 'Cho đường thẳng $(d): y = -2x + 5$. Xét tính đúng hay sai của các khẳng định sau:',
    explanation: 'Kiểm tra các tính chất của đường thẳng bậc nhất $y = ax + b$.',
    subQuestions: [
      { id: 'a', text: 'a) Hệ số góc của đường thẳng $(d)$ là $2$.', correct: false, explanation: 'Hệ số góc là $a = -2$.' },
      { id: 'b', text: 'b) Đường thẳng $(d)$ song song với đường thẳng $y = -2x - 1$.', correct: true, explanation: 'Cả hai có cùng hệ số góc $a = -2$ và $5 \\neq -1$.' },
      { id: 'c', text: 'c) Đường thẳng $(d)$ đi qua điểm có tọa độ $(0; 5)$.', correct: true, explanation: 'Thay $x=0$ vào ta được $y=5$.' },
      { id: 'd', text: 'd) Góc tạo bởi đường thẳng $(d)$ và trục $Ox$ là góc tù.', correct: true, explanation: 'Vì hệ số góc $a = -2 < 0$ nên góc đó là góc tù.' }
    ]
  },
  {
    id: 'p2q2',
    type: 'tf',
    question: 'Cho $\\triangle DEF$, gọi $I, K$ lần lượt là trung điểm của $DE$ và $DF$. Kẻ $IK$. Biết $EF = 12\\text{ cm}$. Xét tính đúng hay sai của các khẳng định sau:',
    explanation: 'Sử dụng tính chất đường trung bình của tam giác.',
    svg: `<svg width="200" height="150" viewBox="0 0 200 150">
      <path d="M 100 20 L 40 130 L 160 130 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="70" y1="75" x2="130" y2="75" stroke="currentColor" stroke-width="2"/>
      <text x="95" y="15" font-size="12">D</text>
      <text x="30" y="145" font-size="12">E</text>
      <text x="160" y="145" font-size="12">F</text>
      <text x="55" y="75" font-size="12">I</text>
      <text x="135" y="75" font-size="12">K</text>
    </svg>`,
    subQuestions: [
      { id: 'a', text: 'a) $IK // EF$.', correct: true, explanation: '$IK$ là đường trung bình nên $IK // EF$.' },
      { id: 'b', text: 'b) $IK$ là đường trung bình của $\\triangle DEF$.', correct: true, explanation: 'Vì $I, K$ là trung điểm của hai cạnh tam giác.' },
      { id: 'c', text: 'c) Độ dài đoạn $IK = 6\\text{ cm}$.', correct: true, explanation: '$IK = \\frac{1}{2}EF = \\frac{1}{2} \\cdot 12 = 6\\text{ cm}$.' },
      { id: 'd', text: 'd) Tỉ số $\\frac{DI}{DE} = \\frac{1}{3}$.', correct: false, explanation: 'Vì $I$ là trung điểm $DE$ nên $\\frac{DI}{DE} = \\frac{1}{2}$.' }
    ]
  },

  // PHẦN III: Trả lời ngắn
  {
    id: 'p3q1',
    type: 'short',
    question: 'Để đo chiều cao của một cột cờ trong sân trường, các bạn học sinh cắm một cái cọc cao $2\\text{ m}$ thẳng đứng. Cùng một thời điểm, bóng của cái cọc trên mặt đất dài $1,5\\text{ m}$, bóng của cột cờ trên mặt đất dài $6\\text{ m}$. Tính chiều cao của cột cờ (đơn vị: mét).',
    correctAnswer: '8',
    explanation: 'Gọi $h$ là chiều cao cột cờ. Ta có tỉ lệ: $\\frac{h}{6} = \\frac{2}{1,5} \\Rightarrow h = \\frac{2 \\cdot 6}{1,5} = 8\\text{ m}$.',
    svg: `<svg width="240" height="160" viewBox="0 0 240 160">
      <!-- Ground -->
      <line x1="10" y1="140" x2="230" y2="140" stroke="currentColor" stroke-width="1"/>
      <!-- Flagpole -->
      <line x1="40" y1="140" x2="40" y2="40" stroke="currentColor" stroke-width="3"/>
      <text x="35" y="35" font-size="10">Cột cờ</text>
      <!-- Stick -->
      <line x1="180" y1="140" x2="180" y2="115" stroke="currentColor" stroke-width="2"/>
      <text x="170" y="110" font-size="10">Cọc (2m)</text>
      <!-- Shadows -->
      <line x1="40" y1="140" x2="100" y2="140" stroke="red" stroke-width="2"/>
      <text x="60" y="155" font-size="10" fill="red">6m</text>
      <line x1="180" y1="140" x2="195" y2="140" stroke="red" stroke-width="2"/>
      <text x="180" y="155" font-size="10" fill="red">1.5m</text>
    </svg>`
  },
  {
    id: 'p3q2',
    type: 'short',
    question: 'Tìm hoành độ giao điểm của đường thẳng $y = 2x - 1$ và đường thẳng $y = x + 3$.',
    correctAnswer: '4',
    explanation: 'Phương trình hoành độ giao điểm: $2x - 1 = x + 3 \\Rightarrow 2x - x = 3 + 1 \\Rightarrow x = 4$.'
  },
  {
    id: 'p3q3',
    type: 'short',
    question: 'Giá cước của một hãng taxi được tính như sau: Giá mở cửa là $12000$ đồng, giá mỗi km tiếp theo là $15000$ đồng. Gọi $y$ (đồng) là số tiền khách phải trả khi đi quãng đường $x$ (km). Tính số tiền khách phải trả khi đi quãng đường dài $8\\text{ km}$.',
    correctAnswer: '117000',
    explanation: 'Số tiền phải trả: $12000 + (8 - 0) \\cdot 15000 = 12000 + 120000 = 132000$ đồng. (Lưu ý: Thông thường giá mở cửa tính cho km đầu tiên hoặc là phí cố định. Ở đây đề bài nói "giá mỗi km tiếp theo", ta hiểu là $x$ km thì trả $12000 + x \\cdot 15000$ nếu km đầu cũng tính 15k, hoặc $12000 + (x-0) \\cdot 15000$. Nếu tính theo công thức $y = 12000 + 15000x$ thì $y = 12000 + 15000 \\cdot 8 = 132000$. Nếu đề hiểu "tiếp theo" là sau km đầu tiên thì khác, nhưng thường bài toán bậc nhất là $y = ax+b$.)'
  },
  {
    id: 'p3q4',
    type: 'short',
    question: 'Một chiếc thang gấp chữ A có dạng tam giác cân. Người ta làm một thanh giằng ngang nối trung điểm hai chân thang để chiếc thang thêm chắc chắn. Biết khoảng cách giữa hai chân thang khi mở ra là $1,2\\text{ m}$. Tính độ dài của thanh giằng ngang đó (đơn vị: mét).',
    correctAnswer: '0.6',
    explanation: 'Thanh giằng ngang nối trung điểm hai chân thang nên nó là đường trung bình của tam giác tạo bởi thang. Độ dài thanh giằng = $\\frac{1}{2} \\cdot 1,2 = 0,6\\text{ m}$.',
    svg: `<svg width="200" height="150" viewBox="0 0 200 150">
      <path d="M 100 20 L 50 130 M 100 20 L 150 130" fill="none" stroke="currentColor" stroke-width="3"/>
      <line x1="75" y1="75" x2="125" y2="75" stroke="red" stroke-width="2"/>
      <line x1="50" y1="130" x2="150" y2="130" stroke="currentColor" stroke-width="1" stroke-dasharray="2"/>
      <text x="90" y="145" font-size="10">1.2m</text>
      <text x="85" y="70" font-size="10" fill="red">?</text>
    </svg>`
  }
];
