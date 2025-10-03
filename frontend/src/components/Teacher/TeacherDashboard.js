import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  BookOpen, 
  Users, 
  Plus, 
  FileText, 
  BarChart3,
  Settings,
  LogOut,
  GraduationCap,
  Clock,
  Target,
  TrendingUp,
  Edit,
  Trash2
} from 'lucide-react';
import { mockTests, mockQuestions, mockResults, mockUsers } from '../../data/mockData';
import QuestionManager from './QuestionManager';
import TestCreator from './TestCreator';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showQuestionManager, setShowQuestionManager] = useState(false);
  const [showTestCreator, setShowTestCreator] = useState(false);

  // Get teacher's data
  const teacherQuestions = mockQuestions.filter(q => q.createdBy === user.id);
  const teacherTests = mockTests.filter(t => t.createdBy === user.id);
  const studentCount = mockUsers.students.length;
  
  // Calculate statistics
  const totalTestsTaken = mockResults.length;
  const averageScore = mockResults.length > 0 
    ? mockResults.reduce((sum, result) => sum + result.percentage, 0) / mockResults.length 
    : 0;

  const StatCard = ({ title, value, icon: Icon, description, color = "text-blue-600" }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
          </div>
          <Icon className={`h-8 w-8 ${color}`} />
        </div>
      </CardContent>
    </Card>
  );

  const QuestionCard = ({ question, onEdit, onDelete }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{question.question}</CardTitle>
            <CardDescription className="mt-1">
              {question.subject} • {question.topic} • {question.difficulty}
            </CardDescription>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={() => onEdit(question)}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onDelete(question.id)}>
              <Trash2 className="w-4 h-4 text-red-500" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2 text-sm">
          {question.options.map((option, index) => (
            <div key={index} className={`p-2 rounded ${
              index === question.correctAnswer ? 'bg-green-50 text-green-700' : 'bg-gray-50'
            }`}>
              {option} {index === question.correctAnswer && '✓'}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Created: {new Date(question.createdAt).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  );

  const TestCard = ({ test, onEdit, onDelete }) => {
    const testResults = mockResults.filter(r => r.testId === test.id);
    const averageTestScore = testResults.length > 0 
      ? testResults.reduce((sum, r) => sum + r.percentage, 0) / testResults.length 
      : 0;

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg">{test.title}</CardTitle>
              <CardDescription className="mt-1">
                {test.subject} • {test.type === 'practice' ? 'Practice' : 'Mock Test'}
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={() => onEdit(test)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(test.id)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {test.duration} min
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {test.totalQuestions} questions
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              {test.totalMarks} marks
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Attempts:</span>
              <span className="font-semibold">{testResults.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Average Score:</span>
              <span className="font-semibold text-green-600">
                {averageTestScore.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Status:</span>
              <Badge variant={test.isActive ? 'default' : 'secondary'}>
                {test.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (showQuestionManager) {
    return <QuestionManager onBack={() => setShowQuestionManager(false)} />;
  }

  if (showTestCreator) {
    return <TestCreator onBack={() => setShowTestCreator(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Teacher Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">Teacher</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="tests">Tests</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Students"
                value={studentCount}
                icon={Users}
                description="Active students"
                color="text-blue-600"
              />
              <StatCard
                title="Questions Created"
                value={teacherQuestions.length}
                icon={FileText}
                description="Question bank size"
                color="text-green-600"
              />
              <StatCard
                title="Tests Created"
                value={teacherTests.length}
                icon={BookOpen}
                description="Active tests"
                color="text-purple-600"
              />
              <StatCard
                title="Average Score"
                value={`${averageScore.toFixed(1)}%`}
                icon={TrendingUp}
                description="Student performance"
                color="text-orange-600"
              />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" onClick={() => setShowQuestionManager(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Question
                  </Button>
                  <Button className="w-full justify-start" onClick={() => setShowTestCreator(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Test
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest test submissions and results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockResults.slice(0, 4).map(result => {
                    const test = mockTests.find(t => t.id === result.testId);
                    const student = mockUsers.students.find(s => s.id === result.studentId);
                    return (
                      <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{student?.name}</h4>
                          <p className="text-sm text-gray-500">{test?.title}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{result.percentage.toFixed(1)}%</p>
                          <p className="text-xs text-gray-500">
                            {new Date(result.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="questions" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Question Bank</h2>
                <p className="text-gray-600">Manage your questions and create new ones</p>
              </div>
              <Button onClick={() => setShowQuestionManager(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Question
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teacherQuestions.map(question => (
                <QuestionCard 
                  key={question.id} 
                  question={question} 
                  onEdit={(q) => console.log('Edit question:', q)}
                  onDelete={(id) => console.log('Delete question:', id)}
                />
              ))}
              {teacherQuestions.length === 0 && (
                <div className="col-span-2 text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Questions Yet</h3>
                  <p className="text-gray-500 mb-4">Start building your question bank</p>
                  <Button onClick={() => setShowQuestionManager(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Question
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="tests" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Test Management</h2>
                <p className="text-gray-600">Create and manage your tests</p>
              </div>
              <Button onClick={() => setShowTestCreator(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Test
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teacherTests.map(test => (
                <TestCard 
                  key={test.id} 
                  test={test} 
                  onEdit={(t) => console.log('Edit test:', t)}
                  onDelete={(id) => console.log('Delete test:', id)}
                />
              ))}
              {teacherTests.length === 0 && (
                <div className="col-span-3 text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Tests Created</h3>
                  <p className="text-gray-500 mb-4">Create your first test to get started</p>
                  <Button onClick={() => setShowTestCreator(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Test
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Performance Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Total Test Attempts:</span>
                      <span className="font-semibold">{totalTestsTaken}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Average Score:</span>
                      <span className="font-semibold text-green-600">{averageScore.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Active Students:</span>
                      <span className="font-semibold">{studentCount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Test Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500">Detailed analytics coming soon...</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TeacherDashboard;