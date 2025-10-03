from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    STUDENT = "student"
    TEACHER = "teacher"
    ADMIN = "admin"

class TestType(str, Enum):
    PRACTICE = "practice"
    MOCK = "mock"

class Difficulty(str, Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"

# User Models
class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: UserRole

class UserCreate(UserBase):
    password: str
    subject: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str
    role: UserRole

class User(UserBase):
    id: str = Field(alias="_id")
    avatar: str
    created_at: datetime
    is_active: bool = True
    
    # Role-specific fields
    subject: Optional[str] = None  # for teachers
    total_tests: Optional[int] = 0  # for students
    average_score: Optional[float] = 0.0  # for students
    students_count: Optional[int] = 0  # for teachers
    tests_created: Optional[int] = 0  # for teachers

    class Config:
        allow_population_by_field_name = True

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    subject: Optional[str] = None
    is_active: Optional[bool] = None

# Question Models
class QuestionBase(BaseModel):
    subject: str
    topic: str
    difficulty: Difficulty
    question: str
    options: List[str]
    correct_answer: int
    explanation: str

class QuestionCreate(QuestionBase):
    pass

class Question(QuestionBase):
    id: str = Field(alias="_id")
    created_by: str  # teacher_id
    created_at: datetime

    class Config:
        allow_population_by_field_name = True

class QuestionUpdate(BaseModel):
    subject: Optional[str] = None
    topic: Optional[str] = None
    difficulty: Optional[Difficulty] = None
    question: Optional[str] = None
    options: Optional[List[str]] = None
    correct_answer: Optional[int] = None
    explanation: Optional[str] = None

# Test Models
class TestBase(BaseModel):
    title: str
    subject: str
    type: TestType
    duration: int  # minutes
    total_marks: int
    description: Optional[str] = None

class TestCreate(TestBase):
    question_ids: List[str]

class Test(TestBase):
    id: str = Field(alias="_id")
    total_questions: int
    question_ids: List[str]
    created_by: str  # teacher_id
    created_at: datetime
    is_active: bool = True

    class Config:
        allow_population_by_field_name = True

class TestUpdate(BaseModel):
    title: Optional[str] = None
    subject: Optional[str] = None
    type: Optional[TestType] = None
    duration: Optional[int] = None
    total_marks: Optional[int] = None
    description: Optional[str] = None
    question_ids: Optional[List[str]] = None
    is_active: Optional[bool] = None

# Test Result Models
class TestResultBase(BaseModel):
    test_id: str
    student_id: str
    answers: Dict[str, int]  # question_id -> selected_option_index
    time_taken: int  # minutes

class TestResultCreate(TestResultBase):
    pass

class TestResult(TestResultBase):
    id: str = Field(alias="_id")
    score: int
    total_marks: int
    percentage: float
    correct_answers: int
    total_questions: int
    submitted_at: datetime

    class Config:
        allow_population_by_field_name = True

# Leaderboard Models
class LeaderboardEntry(BaseModel):
    rank: int
    student_id: str
    name: str
    avatar: str
    total_points: int
    tests_completed: int
    average_score: float

# Analytics Models
class StudentAnalytics(BaseModel):
    student_id: str
    total_tests: int
    average_score: float
    total_points: int
    subject_performance: Dict[str, float]
    recent_tests: List[Dict[str, Any]]

class TeacherAnalytics(BaseModel):
    teacher_id: str
    students_count: int
    tests_created: int
    questions_created: int
    average_student_score: float

class PlatformAnalytics(BaseModel):
    total_students: int
    total_teachers: int
    total_tests: int
    total_questions: int
    total_test_attempts: int
    platform_average_score: float
    active_tests: int
    
# Auth Models
class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None