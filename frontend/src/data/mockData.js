// Mock data for EdTech Coaching Institute App

// Mock Users
export const mockUsers = {
  students: [
    {
      id: 'student1',
      name: 'Raj Sharma',
      email: 'raj@student.com',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj',
      joinedDate: '2024-01-15',
      totalTests: 45,
      averageScore: 78.5
    },
    {
      id: 'student2', 
      name: 'Priya Singh',
      email: 'priya@student.com',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
      joinedDate: '2024-02-10',
      totalTests: 38,
      averageScore: 85.2
    },
    {
      id: 'student3',
      name: 'Arjun Patel',
      email: 'arjun@student.com', 
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun',
      joinedDate: '2024-01-20',
      totalTests: 52,
      averageScore: 92.1
    }
  ],
  teachers: [
    {
      id: 'teacher1',
      name: 'Mr. Vikash Kumar',
      email: 'vikash@teacher.com',
      role: 'teacher',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vikash',
      subject: 'Web Development',
      studentsCount: 85,
      testsCreated: 18
    },
    {
      id: 'teacher2',
      name: 'Ms. Neha Gupta',
      email: 'neha@teacher.com',
      role: 'teacher',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neha',
      subject: 'Python Programming',
      studentsCount: 92,
      testsCreated: 22
    }
  ],
  admins: [
    {
      id: 'admin1',
      name: 'Admin User',
      email: 'admin@trainingcenter.com',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    }
  ]
};

// Mock Questions
export const mockQuestions = [
  {
    id: 'q1',
    subject: 'Python Programming',
    topic: 'Data Types',
    difficulty: 'easy',
    question: 'Which of the following is a mutable data type in Python?',
    options: ['String', 'Tuple', 'List', 'Integer'],
    correctAnswer: 2,
    explanation: 'Lists are mutable in Python, meaning you can change their content after creation.',
    createdBy: 'teacher2',
    createdAt: '2024-01-10'
  },
  {
    id: 'q2',
    subject: 'Web Development', 
    topic: 'HTML',
    difficulty: 'easy',
    question: 'Which HTML tag is used to create a hyperlink?',
    options: ['<link>', '<a>', '<href>', '<url>'],
    correctAnswer: 1,
    explanation: 'The <a> tag with href attribute is used to create hyperlinks in HTML.',
    createdBy: 'teacher1',
    createdAt: '2024-01-12'
  },
  {
    id: 'q3',
    subject: 'Database Management',
    topic: 'SQL Basics',
    difficulty: 'medium',
    question: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
    correctAnswer: 0,
    explanation: 'SQL stands for Structured Query Language, used for managing relational databases.',
    createdBy: 'teacher1',
    createdAt: '2024-01-15'
  },
  {
    id: 'q4',
    subject: 'JavaScript',
    topic: 'Variables', 
    difficulty: 'medium',
    question: 'Which keyword is used to declare a block-scoped variable in JavaScript?',
    options: ['var', 'let', 'const', 'function'],
    correctAnswer: 1,
    explanation: 'The "let" keyword declares block-scoped variables that can be reassigned.',
    createdBy: 'teacher1',
    createdAt: '2024-01-18'
  },
  {
    id: 'q5',
    subject: 'Python Programming',
    topic: 'Functions',
    difficulty: 'medium',
    question: 'What is the correct syntax to define a function in Python?',
    options: ['function myFunc():', 'def myFunc():', 'create myFunc():', 'func myFunc():'],
    correctAnswer: 1,
    explanation: 'Python functions are defined using the "def" keyword followed by the function name and parentheses.',
    createdBy: 'teacher2',
    createdAt: '2024-01-20'
  },
  {
    id: 'q6',
    subject: 'Web Development',
    topic: 'CSS',
    difficulty: 'hard',
    question: 'Which CSS property is used to change the text color of an element?',
    options: ['text-color', 'font-color', 'color', 'text-style'],
    correctAnswer: 2,
    explanation: 'The "color" property in CSS is used to set the text color of an element.',
    createdBy: 'teacher1',
    createdAt: '2024-01-22'
  }
];

// Mock Tests
export const mockTests = [
  {
    id: 'test1',
    title: 'Python Fundamentals Assessment',
    subject: 'Python Programming',
    type: 'practice',
    duration: 60, // minutes
    totalQuestions: 25,
    totalMarks: 100,
    questionIds: ['q1', 'q5'],
    createdBy: 'teacher2',
    createdAt: '2024-01-20',
    isActive: true
  },
  {
    id: 'test2',
    title: 'Web Development Certification Exam',
    subject: 'Web Development', 
    type: 'mock',
    duration: 90,
    totalQuestions: 40,
    totalMarks: 200,
    questionIds: ['q2', 'q6'],
    createdBy: 'teacher1',
    createdAt: '2024-01-22',
    isActive: true
  },
  {
    id: 'test3',
    title: 'Database Management Quiz',
    subject: 'Database Management',
    type: 'practice', 
    duration: 45,
    totalQuestions: 20,
    totalMarks: 80,
    questionIds: ['q3'],
    createdBy: 'teacher1',
    createdAt: '2024-01-25',
    isActive: true
  },
  {
    id: 'test4',
    title: 'JavaScript Basics Test',
    subject: 'JavaScript',
    type: 'practice', 
    duration: 30,
    totalQuestions: 15,
    totalMarks: 60,
    questionIds: ['q4'],
    createdBy: 'teacher1',
    createdAt: '2024-01-28',
    isActive: true
  }
];

// Mock Test Results
export const mockResults = [
  {
    id: 'result1',
    testId: 'test1',
    studentId: 'student1',
    score: 85,
    totalMarks: 120,
    percentage: 70.8,
    timeTaken: 45, // minutes
    answers: {
      'q1': 1, // correct
      'q2': 0  // correct
    },
    submittedAt: '2024-01-21T10:30:00Z'
  },
  {
    id: 'result2',
    testId: 'test1',
    studentId: 'student2',
    score: 105,
    totalMarks: 120,
    percentage: 87.5,
    timeTaken: 38,
    answers: {
      'q1': 1, // correct
      'q2': 0  // correct
    },
    submittedAt: '2024-01-21T09:45:00Z'
  },
  {
    id: 'result3',
    testId: 'test1',
    studentId: 'student3',
    score: 115,
    totalMarks: 120,
    percentage: 95.8,
    timeTaken: 42,
    answers: {
      'q1': 1, // correct
      'q2': 0  // correct
    },
    submittedAt: '2024-01-21T11:15:00Z'
  }
];

// Mock Leaderboard Data
export const mockLeaderboard = [
  {
    rank: 1,
    studentId: 'student3',
    name: 'Arjun Patel',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun',
    totalPoints: 2456,
    testsCompleted: 52,
    averageScore: 92.1
  },
  {
    rank: 2,
    studentId: 'student2',
    name: 'Priya Singh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
    totalPoints: 2134,
    testsCompleted: 38,
    averageScore: 85.2
  },
  {
    rank: 3,
    studentId: 'student1',
    name: 'Raj Sharma',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj',
    totalPoints: 1889,
    testsCompleted: 45,
    averageScore: 78.5
  }
];

// Current User State (will be managed by auth context)
export let currentUser = null;

export const setCurrentUser = (user) => {
  currentUser = user;
};

export const getCurrentUser = () => currentUser;