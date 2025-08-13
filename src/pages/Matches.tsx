import React, { useState } from 'react';
import { Heart, MessageCircle, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '../components/Header';
import { mockMatches, mockUsers } from '../data/mockData';
import { Match, User } from '../types';

const Matches: React.FC = () => {
  const [matches] = useState<Match[]>(mockMatches);
  const [likedUsers] = useState<User[]>(mockUsers.slice(1)); // Mock liked users

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const matchDate = new Date(dateString);
    const diffInMs = now.getTime() - matchDate.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    return `${diffInDays} days ago`;
  };

  const getCompatibilityColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleStartConversation = (matchId: string) => {
    console.log('Start conversation with match:', matchId);
    // TODO: Navigate to messages
  };

  const handleViewProfile = (userId: string) => {
    console.log('View profile:', userId);
    // TODO: Navigate to user profile
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Matches" showNotifications notificationCount={3} />
      
      <main className="pt-16 pb-20 px-4 max-w-lg mx-auto">
        <Tabs defaultValue="matches" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="matches">Matches</TabsTrigger>
            <TabsTrigger value="likes">Likes</TabsTrigger>
          </TabsList>

          {/* Matches Tab */}
          <TabsContent value="matches" className="space-y-4">
            {matches.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-pink-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No matches yet
                </h3>
                <p className="text-gray-500 mb-4">
                  Keep swiping to find your perfect match!
                </p>
                <Button>Start Discovering</Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Your Matches ({matches.length})
                  </h3>
                  <Button variant="outline" size="sm">
                    Sort by Recent
                  </Button>
                </div>

                {matches.map((match) => {
                  const otherUser = match.user1ID === '1' ? match.user2 : match.user1;
                  
                  return (
                    <Card 
                      key={match.matchID} 
                      className="hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => handleViewProfile(otherUser.userID)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <Avatar className="w-16 h-16">
                              <AvatarImage src={otherUser.profilePicture} />
                              <AvatarFallback>
                                {otherUser.firstName[0]}{otherUser.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getCompatibilityColor(match.matchScore)} rounded-full border-2 border-white flex items-center justify-center`}>
                              <span className="text-xs text-white font-bold">
                                {match.matchScore}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-gray-900 truncate">
                                {otherUser.firstName}
                              </h4>
                              {otherUser.isVerified && (
                                <Badge variant="secondary" className="text-xs">
                                  ✓
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 truncate mb-1">
                              {otherUser.bio}
                            </p>
                            <div className="flex items-center space-x-2 text-xs text-gray-400">
                              <Clock className="w-3 h-3" />
                              <span>Matched {getTimeAgo(match.createdAt)}</span>
                            </div>
                            {match.unreadCount > 0 && (
                              <Badge variant="destructive" className="mt-1 text-xs">
                                {match.unreadCount} new messages
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex flex-col space-y-2">
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleStartConversation(match.matchID);
                              }}
                              className="flex items-center space-x-1"
                            >
                              <MessageCircle className="w-3 h-3" />
                              <span>Chat</span>
                            </Button>
                            <div className="text-center">
                              <span className="text-xs font-medium text-green-600">
                                {match.matchScore}% Match
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Likes Tab */}
          <TabsContent value="likes" className="space-y-4">
            <div className="text-center py-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                People who liked you
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Upgrade to Premium to see who likes you
              </p>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                Get Premium
              </Button>
            </div>

            {/* Blurred likes preview */}
            <div className="grid grid-cols-2 gap-3">
              {likedUsers.slice(0, 4).map((user, index) => (
                <div key={user.userID} className="relative">
                  <Card className="overflow-hidden">
                    <div className="relative">
                      <img
                        src={user.profilePicture}
                        alt={user.firstName}
                        className="w-full h-48 object-cover filter blur-sm"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="bg-white/20 backdrop-blur-sm rounded p-2">
                          <div className="h-3 bg-white/40 rounded mb-1"></div>
                          <div className="h-2 bg-white/30 rounded w-2/3"></div>
                        </div>
                      </div>
                    </div>
                  </Card>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-6">
              <p className="text-sm text-gray-500">
                {likedUsers.length}+ people have liked you
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Matches;