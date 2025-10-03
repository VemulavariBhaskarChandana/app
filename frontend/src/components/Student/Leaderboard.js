import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Trophy, Medal, Award, TrendingUp, Star } from 'lucide-react';
import { mockLeaderboard } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const Leaderboard = () => {
  const { user } = useAuth();

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-lg font-bold text-gray-600">{rank}</span>;
    }
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return { variant: 'default', text: '1st Place' };
    if (rank === 2) return { variant: 'secondary', text: '2nd Place' };
    if (rank === 3) return { variant: 'outline', text: '3rd Place' };
    return { variant: 'outline', text: `${rank}th Place` };
  };

  const currentUserRank = mockLeaderboard.find(entry => entry.studentId === user?.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
          <p className="text-gray-600">Top performing students in your batch</p>
        </div>
        {currentUserRank && (
          <Badge variant="outline" className="text-lg px-4 py-2">
            Your Rank: #{currentUserRank.rank}
          </Badge>
        )}
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {mockLeaderboard.slice(0, 3).map((student, index) => {
          const isCurrentUser = student.studentId === user?.id;
          const podiumOrder = [1, 0, 2]; // Center, Left, Right for visual appeal
          const actualIndex = podiumOrder[index];
          const actualStudent = mockLeaderboard[actualIndex];
          
          return (
            <Card key={actualStudent.studentId} className={`${
              actualStudent.rank === 1 ? 'ring-2 ring-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50' :
              actualStudent.rank === 2 ? 'bg-gradient-to-br from-gray-50 to-slate-50' :
              'bg-gradient-to-br from-amber-50 to-orange-50'
            } ${isCurrentUser ? 'ring-2 ring-blue-200' : ''}`}>
              <CardContent className="text-center p-6">
                <div className="relative mb-4">
                  <Avatar className="w-16 h-16 mx-auto">
                    <AvatarImage src={actualStudent.avatar} alt={actualStudent.name} />
                    <AvatarFallback className="text-lg">
                      {actualStudent.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-2 -right-2">
                    {getRankIcon(actualStudent.rank)}
                  </div>
                </div>
                <h3 className={`font-semibold text-lg ${
                  isCurrentUser ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {actualStudent.name}
                  {isCurrentUser && <span className="text-sm text-blue-500 ml-1">(You)</span>}
                </h3>
                <Badge variant={getRankBadge(actualStudent.rank).variant} className="mb-2">
                  {getRankBadge(actualStudent.rank).text}
                </Badge>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Points:</span>
                    <span className="font-semibold text-purple-600">{actualStudent.totalPoints}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tests:</span>
                    <span className="font-semibold">{actualStudent.testsCompleted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average:</span>
                    <span className="font-semibold text-green-600">{actualStudent.averageScore}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Complete Rankings
          </CardTitle>
          <CardDescription>
            All students ranked by performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockLeaderboard.map((student) => {
              const isCurrentUser = student.studentId === user?.id;
              return (
                <div 
                  key={student.studentId} 
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    isCurrentUser ? 'bg-blue-50 border-blue-200' : 'bg-white hover:bg-gray-50'
                  } transition-colors`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(student.rank)}
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={student.avatar} alt={student.name} />
                      <AvatarFallback>
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className={`font-medium ${
                        isCurrentUser ? 'text-blue-600' : 'text-gray-900'
                      }`}>
                        {student.name}
                        {isCurrentUser && <span className="text-sm text-blue-500 ml-1">(You)</span>}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {student.testsCompleted} tests completed
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <p className="font-semibold text-purple-600">{student.totalPoints}</p>
                      <p className="text-gray-500">Points</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-green-600">{student.averageScore}%</p>
                      <p className="text-gray-500">Average</p>
                    </div>
                    <Badge variant={student.rank <= 3 ? 'default' : 'secondary'}>
                      #{student.rank}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
          
          {mockLeaderboard.length === 0 && (
            <div className="text-center py-8">
              <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Rankings Yet</h3>
              <p className="text-gray-500">Complete tests to see your ranking on the leaderboard</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard;