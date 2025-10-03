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
    subject: 'Mathematics',
    topic: 'Algebra',
    difficulty: 'medium',
    question: 'What is the value of x in the equation 2x + 5 = 13?',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
    correctAnswer: 1,
    explanation: 'Solving: 2x + 5 = 13, 2x = 13 - 5 = 8, x = 4',
    createdBy: 'teacher1',
    createdAt: '2024-01-10'
  },
  {
    id: 'q2',
    subject: 'Mathematics', 
    topic: 'Geometry',
    difficulty: 'easy',
    question: 'What is the area of a circle with radius 7 cm?',
    options: ['154 cm²', '44 cm²', '98 cm²', '22 cm²'],
    correctAnswer: 0,
    explanation: 'Area = πr² = (22/7) × 7 × 7 = 154 cm²',
    createdBy: 'teacher1',
    createdAt: '2024-01-12'
  },
  {
    id: 'q3',
    subject: 'Physics',
    topic: 'Mechanics',
    difficulty: 'hard',
    question: 'A car accelerates from rest at 2 m/s². What is its velocity after 10 seconds?',
    options: ['15 m/s', '20 m/s', '25 m/s', '30 m/s'],
    correctAnswer: 1,
    explanation: 'v = u + at = 0 + 2(10) = 20 m/s',
    createdBy: 'teacher1',
    createdAt: '2024-01-15'
  },
  {
    id: 'q4',
    subject: 'Chemistry',
    topic: 'Organic Chemistry', 
    difficulty: 'medium',
    question: 'What is the molecular formula of benzene?',
    options: ['C₆H₆', 'C₆H₁₂', 'C₈H₁₀', 'C₆H₁₄'],
    correctAnswer: 0,
    explanation: 'Benzene has the molecular formula C₆H₆ with a ring structure',
    createdBy: 'teacher1',
    createdAt: '2024-01-18'
  }
];

// Mock Tests
export const mockTests = [
  {
    id: 'test1',
    title: 'Mathematics Practice Test 1',
    subject: 'Mathematics',
    type: 'practice',
    duration: 60, // minutes
    totalQuestions: 30,
    totalMarks: 120,
    questionIds: ['q1', 'q2'],
    createdBy: 'teacher1',
    createdAt: '2024-01-20',
    isActive: true
  },
  {
    id: 'test2',
    title: 'Physics Mock Test - Chapter 1',
    subject: 'Physics', 
    type: 'mock',
    duration: 90,
    totalQuestions: 50,
    totalMarks: 200,
    questionIds: ['q3'],
    createdBy: 'teacher1',
    createdAt: '2024-01-22',
    isActive: true
  },
  {
    id: 'test3',
    title: 'Chemistry Weekly Test',
    subject: 'Chemistry',
    type: 'practice', 
    duration: 45,
    totalQuestions: 25,
    totalMarks: 100,
    questionIds: ['q4'],
    createdBy: 'teacher1',
    createdAt: '2024-01-25',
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