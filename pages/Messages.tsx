import React, { useState } from 'react';
import { Search, Send, Smile, Camera, Music, MoreHorizontal, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '../components/Header';
import { mockMatches, mockMessages, currentUser } from '../data/mockData';
import { Match, Message } from '../types';

const Messages: React.FC = () => {
  const [matches] = useState<Match[]>(mockMatches);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const messageDate = new Date(dateString);
    const diffInMs = now.getTime() - messageDate.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return `${Math.floor(diffInHours / 24)}d`;
  };

  const handleSelectMatch = (match: Match) => {
    setSelectedMatch(match);
  };

  const handleBackToList = () => {
    setSelectedMatch(null);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedMatch) return;

    const message: Message = {
      messageID: Date.now().toString(),
      matchID: selectedMatch.matchID,
      senderID: currentUser.userID,
      sender: currentUser,
      content: newMessage,
      messageType: 'text',
      isRead: true,
      createdAt: new Date().toISOString()
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const chatMessages = messages.filter(m => m.matchID === selectedMatch?.matchID);

  return (
    <div className="min-h-screen bg-gray-50">
      {!selectedMatch ? (
        <>
          <Header title="Messages" showSearch showNotifications notificationCount={3} />
          
          <div className="pt-16 pb-20 px-4 max-w-lg mx-auto">
            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10"
                />
              </div>
            </div>

            {/* Matches List */}
            <div className="space-y-3">
              {matches.map((match) => {
                const otherUser = match.user1ID === currentUser.userID ? match.user2 : match.user1;
                const lastMessage = messages.filter(m => m.matchID === match.matchID).pop();
                
                return (
                  <Card 
                    key={match.matchID}
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleSelectMatch(match)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={otherUser.profilePicture} />
                            <AvatarFallback>
                              {otherUser.firstName[0]}{otherUser.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-gray-900 truncate">
                              {otherUser.firstName} {otherUser.lastName}
                            </h4>
                            {lastMessage && (
                              <span className="text-xs text-gray-500">
                                {getTimeAgo(lastMessage.createdAt)}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 truncate">
                            {lastMessage ? lastMessage.content : 'Start your conversation...'}
                          </p>
                        </div>
                        
                        {match.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {match.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {matches.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No conversations yet
                </h3>
                <p className="text-gray-500 mb-4">
                  Start matching to begin conversations
                </p>
                <Button>Find Matches</Button>
              </div>
            )}
          </div>
        </>
      ) : (
        /* Chat Interface */
        <div className="flex flex-col h-screen">
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-gray-200 bg-white flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBackToList}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            <Avatar className="w-10 h-10">
              <AvatarImage src={selectedMatch.user2.profilePicture} />
              <AvatarFallback>
                {selectedMatch.user2.firstName[0]}{selectedMatch.user2.lastName[0]}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">
                {selectedMatch.user2.firstName} {selectedMatch.user2.lastName}
              </h3>
              <p className="text-xs text-green-500">Online</p>
            </div>
            
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {chatMessages.map((message) => {
              const isCurrentUser = message.senderID === currentUser.userID;
              
              return (
                <div
                  key={message.messageID}
                  className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg ${
                      isCurrentUser
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {getTimeAgo(message.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input */}
          <div className="px-4 py-3 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="text-gray-500">
                <Camera className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-500">
                <Music className="w-5 h-5" />
              </Button>
              
              <div className="flex-1 relative">
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
              
              <Button 
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;