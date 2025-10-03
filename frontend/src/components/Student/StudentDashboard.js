import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  BookOpen, 
  Trophy, 
  Clock, 
  Target, 
  TrendingUp, 
  Play,
  Award,
  Calendar,
  BarChart3,
  LogOut,
  Star
} from 'lucide-react';
import { mockTests, mockResults, mockLeaderboard, mockQuestions } from '../../data/mockData';
import TestInterface from './TestInterface';
import Leaderboard from './Leaderboard';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [selectedTest, setSelectedTest] = useState(null);
  const [studentStats, setStudentStats] = useState({
    testsCompleted: 0,
    averageScore: 0,
    totalPoints: 0,
    rank: 0
  });

  useEffect(() => {
    // Calculate student statistics
    const userResults = mockResults.filter(result => result.studentId === user.id);
    const totalScore = userResults.reduce((sum, result) => sum + result.percentage, 0);
    const avgScore = userResults.length > 0 ? totalScore / userResults.length : 0;
    const totalPoints = userResults.reduce((sum, result) => sum + result.score, 0);
    const userRank = mockLeaderboard.find(entry => entry.studentId === user.id)?.rank || 0;

    setStudentStats({
      testsCompleted: userResults.length,
      averageScore: avgScore,
      totalPoints,
      rank: userRank
    });
  }, [user.id]);

  const recentTests = mockTests.filter(test => test.isActive).slice(0, 6);
  const completedTests = mockResults.filter(result => result.studentId === user.id).slice(0, 5);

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

  const TestCard = ({ test, onStart }) => {
    const userResult = mockResults.find(r => r.testId === test.id && r.studentId === user.id);
    const isCompleted = !!userResult;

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
            <Badge variant={test.type === 'mock' ? 'default' : 'secondary'}>
              {test.type === 'mock' ? 'Mock' : 'Practice'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {test.duration} min
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {test.totalQuestions} questions
            </div>
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              {test.totalMarks} marks
            </div>
          </div>
          
          {isCompleted ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Your Score:</span>
                <span className="font-semibold text-green-600">
                  {userResult.score}/{test.totalMarks} ({userResult.percentage.toFixed(1)}%)
                </span>
              </div>
              <Progress value={userResult.percentage} className="h-2" />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onStart(test)}>
                  View Result
                </Button>
                <Button size="sm" className="flex-1" onClick={() => onStart(test)}>
                  Retake Test
                </Button>
              </div>
            </div>
          ) : (
            <Button className="w-full" onClick={() => onStart(test)}>
              <Play className="w-4 h-4 mr-2" />
              Start Test
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  if (selectedTest) {
    return (
      <TestInterface 
        test={selectedTest} 
        onComplete={() => setSelectedTest(null)}
        onBack={() => setSelectedTest(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">TechSkill Pro</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">Student</p>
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
        <Tabs defaultValue="dashboard" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="tests">Available Tests</TabsTrigger>
            <TabsTrigger value="results">My Results</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Tests Completed"
                value={studentStats.testsCompleted}
                icon={BookOpen}
                description="This month"
                color="text-blue-600"
              />
              <StatCard
                title="Average Score"
                value={`${studentStats.averageScore.toFixed(1)}%`}
                icon={Target}
                description="Overall performance"
                color="text-green-600"
              />
              <StatCard
                title="Total Points"
                value={studentStats.totalPoints}
                icon={Star}
                description="Points earned"
                color="text-yellow-600"
              />
              <StatCard
                title="Current Rank"
                value={studentStats.rank || '-'}
                icon={Trophy}
                description="In leaderboard"
                color="text-purple-600"
              />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Tests */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Available Tests
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentTests.slice(0, 3).map(test => (
                    <div key={test.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{test.title}</h4>
                        <p className="text-sm text-gray-500">{test.subject} • {test.duration} min</p>
                      </div>
                      <Button size="sm" onClick={() => setSelectedTest(test)}>
                        Start
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full" onClick={() => setSelectedTest(recentTests[0])}>
                    View All Tests
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Recent Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {completedTests.map(result => {
                    const test = mockTests.find(t => t.id === result.testId);
                    return (
                      <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{test?.title}</h4>
                          <p className="text-sm text-gray-500">
                            {new Date(result.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">{result.percentage.toFixed(1)}%</p>
                          <p className="text-sm text-gray-500">{result.score}/{result.totalMarks}</p>
                        </div>
                      </div>
                    );
                  })}
                  {completedTests.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No tests completed yet</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tests" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Available Tests</h2>
              <Badge variant="secondary">{recentTests.length} tests available</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentTests.map(test => (
                <TestCard key={test.id} test={test} onStart={setSelectedTest} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">My Test Results</h2>
            <div className="space-y-4">
              {completedTests.map(result => {
                const test = mockTests.find(t => t.id === result.testId);
                return (
                  <Card key={result.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">{test?.title}</h3>
                          <p className="text-sm text-gray-500">
                            {test?.subject} • Completed on {new Date(result.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={result.percentage >= 75 ? 'default' : result.percentage >= 50 ? 'secondary' : 'destructive'}>
                          {result.percentage >= 75 ? 'Excellent' : result.percentage >= 50 ? 'Good' : 'Needs Improvement'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">{result.percentage.toFixed(1)}%</p>
                          <p className="text-sm text-gray-600">Score</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-blue-600">{result.score}/{result.totalMarks}</p>
                          <p className="text-sm text-gray-600">Marks</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-purple-600">{result.timeTaken} min</p>
                          <p className="text-sm text-gray-600">Time Taken</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              {completedTests.length === 0 && (
                <Card>
                  <CardContent className="text-center py-12">
                    <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Results Yet</h3>
                    <p className="text-gray-500 mb-4">Start taking tests to see your results here</p>
                    <Button onClick={() => setSelectedTest(recentTests[0])}>
                      Take Your First Test
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard">
            <Leaderboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDashboard;