import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Users, 
  GraduationCap,
  BookOpen, 
  BarChart3,
  Settings,
  LogOut,
  Shield,
  TrendingUp,
  Activity,
  UserCheck,
  FileText,
  Target,
  Calendar
} from 'lucide-react';
import { mockUsers, mockTests, mockQuestions, mockResults } from '../../data/mockData';

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  // Calculate statistics
  const totalStudents = mockUsers.students.length;
  const totalTeachers = mockUsers.teachers.length;
  const totalQuestions = mockQuestions.length;
  const totalTests = mockTests.length;
  const totalTestAttempts = mockResults.length;
  const averageScore = mockResults.length > 0 
    ? mockResults.reduce((sum, result) => sum + result.percentage, 0) / mockResults.length 
    : 0;

  const StatCard = ({ title, value, icon: Icon, description, color = "text-blue-600", trend }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
            {trend && (
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-600">{trend}</span>
              </div>
            )}
          </div>
          <Icon className={`h-8 w-8 ${color}`} />
        </div>
      </CardContent>
    </Card>
  );

  const UserCard = ({ userData, type }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={userData.avatar} alt={userData.name} />
            <AvatarFallback>{userData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{userData.name}</h4>
            <p className="text-sm text-gray-500">{userData.email}</p>
            {type === 'student' && (
              <div className="flex gap-4 text-xs text-gray-500 mt-1">
                <span>Tests: {userData.totalTests || 0}</span>
                <span>Avg: {userData.averageScore || 0}%</span>
              </div>
            )}
            {type === 'teacher' && userData.subject && (
              <p className="text-xs text-gray-500 mt-1">{userData.subject}</p>
            )}
          </div>
          <Badge variant={type === 'student' ? 'secondary' : type === 'teacher' ? 'default' : 'outline'}>
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );

  const TestCard = ({ test }) => {
    const testResults = mockResults.filter(r => r.testId === test.id);
    const avgScore = testResults.length > 0 
      ? testResults.reduce((sum, r) => sum + r.percentage, 0) / testResults.length 
      : 0;

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-medium text-gray-900">{test.title}</h4>
              <p className="text-sm text-gray-500">{test.subject}</p>
            </div>
            <Badge variant={test.isActive ? 'default' : 'secondary'}>
              {test.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-sm">
            <div>
              <p className="font-semibold text-blue-600">{testResults.length}</p>
              <p className="text-gray-500">Attempts</p>
            </div>
            <div>
              <p className="font-semibold text-green-600">{avgScore.toFixed(1)}%</p>
              <p className="text-gray-500">Avg Score</p>
            </div>
            <div>
              <p className="font-semibold text-purple-600">{test.totalQuestions}</p>
              <p className="text-gray-500">Questions</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Admin Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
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
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="tests">Tests</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Students"
                value={totalStudents}
                icon={GraduationCap}
                description="Active learners"
                color="text-blue-600"
                trend="+12% this month"
              />
              <StatCard
                title="Total Teachers"
                value={totalTeachers}
                icon={Users}
                description="Active educators"
                color="text-green-600"
                trend="+2 new"
              />
              <StatCard
                title="Total Tests"
                value={totalTests}
                icon={BookOpen}
                description="Available assessments"
                color="text-purple-600"
                trend="+5 this week"
              />
              <StatCard
                title="Questions Bank"
                value={totalQuestions}
                icon={FileText}
                description="Question pool"
                color="text-orange-600"
              />
            </div>

            {/* Activity Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Platform Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-blue-900">Test Attempts</p>
                      <p className="text-sm text-blue-600">Total submissions</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{totalTestAttempts}</p>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-green-900">Average Score</p>
                      <p className="text-sm text-green-600">Platform average</p>
                    </div>
                    <p className="text-2xl font-bold text-green-600">{averageScore.toFixed(1)}%</p>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-purple-900">Active Tests</p>
                      <p className="text-sm text-purple-600">Currently available</p>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{mockTests.filter(t => t.isActive).length}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    System Health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Database Status</span>
                      <Badge variant="default">Healthy</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Active Sessions</span>
                      <span className="font-semibold">{totalStudents + totalTeachers}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Server Load</span>
                      <Badge variant="secondary">Normal</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Storage Usage</span>
                      <span className="text-sm text-green-600">68% of 100GB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <p className="text-gray-600">Manage students, teachers, and administrators</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Students */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Students
                    </span>
                    <Badge variant="secondary">{totalStudents} total</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockUsers.students.map(student => (
                    <UserCard key={student.id} userData={student} type="student" />
                  ))}
                </CardContent>
              </Card>

              {/* Teachers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Teachers
                    </span>
                    <Badge variant="secondary">{totalTeachers} total</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockUsers.teachers.map(teacher => (
                    <UserCard key={teacher.id} userData={teacher} type="teacher" />
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tests" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Test Management</h2>
                <p className="text-gray-600">Monitor all tests and their performance</p>
              </div>
              <Badge variant="outline">{totalTests} total tests</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTests.map(test => (
                <TestCard key={test.id} test={test} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{averageScore.toFixed(1)}%</p>
                      <p className="text-sm text-blue-600">Platform Average</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{totalTestAttempts}</p>
                      <p className="text-sm text-green-600">Total Attempts</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Completion Rate:</span>
                      <span className="font-semibold">87%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Student Engagement:</span>
                      <span className="font-semibold text-green-600">High</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Usage Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Daily Active Users:</span>
                      <span className="font-semibold">{Math.round((totalStudents + totalTeachers) * 0.7)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Tests per Student:</span>
                      <span className="font-semibold">{(totalTestAttempts / totalStudents).toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Most Active Subject:</span>
                      <span className="font-semibold">Mathematics</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;