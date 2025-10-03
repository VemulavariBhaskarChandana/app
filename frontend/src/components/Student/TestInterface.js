import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Trophy,
  Target,
  Timer
} from 'lucide-react';
import { mockQuestions, mockResults } from '../../data/mockData';
import { useToast } from '../../hooks/use-toast';

const TestInterface = ({ test, onComplete, onBack }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(test.duration * 60); // Convert to seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [testStarted, setTestStarted] = useState(false);

  // Get questions for this test
  const testQuestions = mockQuestions.filter(q => test.questionIds.includes(q.id));
  const currentQuestion = testQuestions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (!testStarted || isSubmitted || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testStarted, isSubmitted, timeLeft]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleSubmitTest = () => {
    // Calculate score
    let correctAnswers = 0;
    let totalQuestions = testQuestions.length;
    
    testQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (userAnswer === question.correctAnswer) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / totalQuestions) * test.totalMarks);
    const percentage = (correctAnswers / totalQuestions) * 100;
    const timeTaken = Math.round((test.duration * 60 - timeLeft) / 60);

    const result = {
      id: `result_${Date.now()}`,
      testId: test.id,
      studentId: user.id,
      score,
      totalMarks: test.totalMarks,
      percentage,
      timeTaken,
      answers,
      correctAnswers,
      totalQuestions,
      submittedAt: new Date().toISOString()
    };

    // Add to mock results
    mockResults.push(result);
    
    setTestResult(result);
    setIsSubmitted(true);
    
    toast({
      title: "Test Submitted!",
      description: `You scored ${score}/${test.totalMarks} (${percentage.toFixed(1)}%)`
    });
  };

  const navigateQuestion = (direction) => {
    if (direction === 'next' && currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (direction === 'prev' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const getQuestionStatus = (index) => {
    const question = testQuestions[index];
    return answers[question.id] !== undefined ? 'answered' : 'unanswered';
  };

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = testQuestions.length - answeredCount;

  // Test Instructions Screen
  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{test.title}</CardTitle>
            <CardDescription className="text-lg">{test.subject}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-blue-50 rounded-lg">
                <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">{test.duration} Minutes</p>
                <p className="text-sm text-gray-600">Time Limit</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="font-semibold">{testQuestions.length} Questions</p>
                <p className="text-sm text-gray-600">Total Questions</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <Trophy className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="font-semibold">{test.totalMarks} Marks</p>
                <p className="text-sm text-gray-600">Total Marks</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-semibold text-amber-800 mb-2">Instructions:</h3>
              <ul className="text-sm text-amber-700 space-y-1">
                <li>• Read each question carefully before selecting your answer</li>
                <li>• You can navigate between questions using the navigation buttons</li>
                <li>• Your progress is automatically saved</li>
                <li>• Submit the test before time runs out</li>
                <li>• You can review your answers before submitting</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={onBack} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <Button onClick={() => setTestStarted(true)} className="flex-1">
                Start Test
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Test Result Screen
  if (isSubmitted && testResult) {
    const getScoreColor = (percentage) => {
      if (percentage >= 80) return 'text-green-600';
      if (percentage >= 60) return 'text-blue-600';
      if (percentage >= 40) return 'text-yellow-600';
      return 'text-red-600';
    };

    const getScoreBadge = (percentage) => {
      if (percentage >= 80) return { text: 'Excellent', variant: 'default' };
      if (percentage >= 60) return { text: 'Good', variant: 'secondary' };
      if (percentage >= 40) return { text: 'Average', variant: 'outline' };
      return { text: 'Needs Improvement', variant: 'destructive' };
    };

    const badge = getScoreBadge(testResult.percentage);

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Test Completed!</CardTitle>
            <CardDescription>Here are your results for {test.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className={`text-4xl font-bold ${getScoreColor(testResult.percentage)}`}>
                {testResult.percentage.toFixed(1)}%
              </p>
              <Badge variant={badge.variant} className="mt-2">{badge.text}</Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{testResult.score}</p>
                <p className="text-sm text-gray-600">Score</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{testResult.correctAnswers}</p>
                <p className="text-sm text-gray-600">Correct</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{testResult.totalQuestions - testResult.correctAnswers}</p>
                <p className="text-sm text-gray-600">Incorrect</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{testResult.timeTaken}m</p>
                <p className="text-sm text-gray-600">Time Taken</p>
              </div>
            </div>

            <Progress value={testResult.percentage} className="h-3" />

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => {
                setIsSubmitted(false);
                setTestResult(null);
                setCurrentQuestionIndex(0);
                setAnswers({});
                setTimeLeft(test.duration * 60);
                setTestStarted(false);
              }} className="flex-1">
                Retake Test
              </Button>
              <Button onClick={onComplete} className="flex-1">
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Test Interface
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{test.title}</h1>
              <p className="text-sm text-gray-600">{test.subject}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${
                timeLeft < 300 ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
              }`}>
                <Timer className="w-4 h-4" />
                <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
              </div>
              <Button variant="outline" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    Question {currentQuestionIndex + 1} of {testQuestions.length}
                  </CardTitle>
                  <Badge variant="outline">{currentQuestion?.difficulty}</Badge>
                </div>
                <Progress value={((currentQuestionIndex + 1) / testQuestions.length) * 100} className="h-2" />
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-lg text-gray-900 mb-4">{currentQuestion?.question}</p>
                  <div className="space-y-3">
                    {currentQuestion?.options.map((option, index) => {
                      const isSelected = answers[currentQuestion.id] === index;
                      return (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            isSelected 
                              ? 'border-blue-500 bg-blue-50 text-blue-900' 
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                            }`}>
                              {isSelected && <CheckCircle className="w-4 h-4 text-white" />}
                            </div>
                            <span>{option}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => navigateQuestion('prev')}
                    disabled={currentQuestionIndex === 0}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  {currentQuestionIndex === testQuestions.length - 1 ? (
                    <Button onClick={handleSubmitTest}>
                      Submit Test
                      <CheckCircle className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={() => navigateQuestion('next')}>
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Test Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-2 bg-green-50 rounded">
                    <p className="text-lg font-bold text-green-600">{answeredCount}</p>
                    <p className="text-xs text-green-600">Answered</p>
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    <p className="text-lg font-bold text-gray-600">{unansweredCount}</p>
                    <p className="text-xs text-gray-600">Remaining</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {testQuestions.map((_, index) => {
                    const status = getQuestionStatus(index);
                    const isCurrent = index === currentQuestionIndex;
                    return (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestionIndex(index)}
                        className={`w-8 h-8 text-xs rounded flex items-center justify-center transition-all ${
                          isCurrent
                            ? 'bg-blue-500 text-white'
                            : status === 'answered'
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <Button 
                  onClick={handleSubmitTest} 
                  className="w-full"
                  variant={answeredCount === testQuestions.length ? 'default' : 'outline'}
                >
                  {answeredCount === testQuestions.length ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Submit Test
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 mr-2" />
                      Submit Test ({unansweredCount} unanswered)
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestInterface;