import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { ArrowLeft, Save, Search, Plus, X } from 'lucide-react';
import { useToast } from '../../hooks/use-toast';
import { mockQuestions, mockTests } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const TestCreator = ({ onBack }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [testData, setTestData] = useState({
    title: '',
    subject: '',
    type: 'practice',
    duration: 60,
    totalMarks: 100,
    description: ''
  });
  
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');

  const subjects = ['Python Programming', 'Web Development', 'JavaScript', 'Database Management', 'Java Programming', 'C++ Programming', 'Data Structures', 'Computer Networks'];
  const difficulties = ['easy', 'medium', 'hard'];
  const testTypes = [
    { value: 'practice', label: 'Practice Test' },
    { value: 'mock', label: 'Mock Test' }
  ];

  // Filter questions based on search and filters
  const filteredQuestions = mockQuestions.filter(question => {
    const matchesSearch = question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         question.topic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = !filterSubject || question.subject === filterSubject;
    const matchesDifficulty = !filterDifficulty || question.difficulty === filterDifficulty;
    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  const handleTestDataChange = (field, value) => {
    setTestData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleQuestionSelection = (questionId) => {
    setSelectedQuestions(prev => {
      if (prev.includes(questionId)) {
        return prev.filter(id => id !== questionId);
      } else {
        return [...prev, questionId];
      }
    });
  };

  const removeSelectedQuestion = (questionId) => {
    setSelectedQuestions(prev => prev.filter(id => id !== questionId));
  };

  const validateTest = () => {
    if (!testData.title || !testData.subject) {
      toast({
        title: "Missing Fields",
        description: "Please fill in title and subject",
        variant: "destructive"
      });
      return false;
    }

    if (selectedQuestions.length === 0) {
      toast({
        title: "No Questions Selected",
        description: "Please select at least one question for the test",
        variant: "destructive"
      });
      return false;
    }

    if (testData.duration < 1 || testData.totalMarks < 1) {
      toast({
        title: "Invalid Values",
        description: "Duration and total marks must be positive numbers",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleSaveTest = () => {
    if (!validateTest()) return;

    const newTest = {
      id: `test${Date.now()}`,
      ...testData,
      totalQuestions: selectedQuestions.length,
      questionIds: selectedQuestions,
      createdBy: user.id,
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true
    };

    // Add to mock data
    mockTests.push(newTest);

    toast({
      title: "Test Created",
      description: `${newTest.title} has been created successfully with ${selectedQuestions.length} questions`
    });

    // Reset form
    setTestData({
      title: '',
      subject: '',
      type: 'practice',
      duration: 60,
      totalMarks: 100,
      description: ''
    });
    setSelectedQuestions([]);
  };

  const QuestionCard = ({ question, isSelected, onToggle }) => (
    <Card className={`cursor-pointer transition-all ${
      isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
    }`} onClick={() => onToggle(question.id)}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Checkbox 
            checked={isSelected}
            onChange={() => onToggle(question.id)}
            className="mt-1"
          />
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm font-medium text-gray-900 line-clamp-2">
                {question.question}
              </p>
              <Badge variant="outline" className="ml-2 shrink-0">
                {question.difficulty}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>{question.subject}</span>
              <span>•</span>
              <span>{question.topic}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Create New Test</h1>
            </div>
            <Button onClick={handleSaveTest} disabled={selectedQuestions.length === 0}>
              <Save className="w-4 h-4 mr-2" />
              Save Test
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Test Configuration */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Test Configuration</CardTitle>
                <CardDescription>Configure your test settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Test Title *</Label>
                  <Input
                    id="title"
                    value={testData.title}
                    onChange={(e) => handleTestDataChange('title', e.target.value)}
                    placeholder="e.g., Mathematics Chapter 1 Test"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Select value={testData.subject} onValueChange={(value) => handleTestDataChange('subject', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map(subject => (
                          <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={testData.type} onValueChange={(value) => handleTestDataChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {testTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={testData.duration}
                      onChange={(e) => handleTestDataChange('duration', parseInt(e.target.value))}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="totalMarks">Total Marks</Label>
                    <Input
                      id="totalMarks"
                      type="number"
                      value={testData.totalMarks}
                      onChange={(e) => handleTestDataChange('totalMarks', parseInt(e.target.value))}
                      min="1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={testData.description}
                    onChange={(e) => handleTestDataChange('description', e.target.value)}
                    placeholder="Optional description for students"
                    rows={3}
                  />
                </div>

                {/* Selected Questions Summary */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-3">
                    <Label>Selected Questions</Label>
                    <Badge variant="secondary">{selectedQuestions.length} selected</Badge>
                  </div>
                  
                  {selectedQuestions.length > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {selectedQuestions.map(questionId => {
                        const question = mockQuestions.find(q => q.id === questionId);
                        return (
                          <div key={questionId} className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                            <span className="truncate flex-1">{question?.question}</span>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => removeSelectedQuestion(questionId)}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No questions selected yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select Questions</CardTitle>
                <CardDescription>Choose questions from your question bank</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search questions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filterSubject} onValueChange={setFilterSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="All subjects" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All subjects</SelectItem>
                      {subjects.map(subject => (
                        <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
                    <SelectTrigger>
                      <SelectValue placeholder="All levels" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All levels</SelectItem>
                      {difficulties.map(difficulty => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Questions Grid */}
                <div className="space-y-3">
                  {filteredQuestions.length > 0 ? (
                    filteredQuestions.map(question => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        isSelected={selectedQuestions.includes(question.id)}
                        onToggle={toggleQuestionSelection}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Questions Found</h3>
                      <p className="text-gray-500 mb-4">
                        {searchTerm || filterSubject || filterDifficulty 
                          ? 'Try adjusting your search criteria'
                          : 'No questions available in the question bank'
                        }
                      </p>
                      <Button variant="outline" onClick={() => {
                        setSearchTerm('');
                        setFilterSubject('');
                        setFilterDifficulty('');
                      }}>
                        Clear Filters
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestCreator;