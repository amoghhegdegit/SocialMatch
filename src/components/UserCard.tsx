import React from 'react';
import { Heart, X, Star, MapPin, Music, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { User } from '../types';

interface UserCardProps {
  user: User;
  showActions?: boolean;
  onSwipe?: (userId: string, action: 'like' | 'pass' | 'superlike') => void;
  onClick?: (userId: string) => void;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  showActions = false,
  onSwipe,
  onClick
}) => {
  const getAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const distance = Math.floor(Math.random() * 20) + 1; // Mock distance

  return (
    <Card 
      className="mb-4 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onClick?.(user.userID)}
    >
      <div className="relative">
        <img
          src={user.profilePicture}
          alt={`${user.firstName} ${user.lastName}`}
          className="w-full h-96 object-cover"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* User info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold">
                  {user.firstName}, {getAge(user.dateOfBirth)}
                </h3>
                {user.isVerified && (
                  <Badge variant="secondary" className="text-xs">
                    ✓
                  </Badge>
                )}
              </div>
              <div className="flex items-center text-sm text-white/80 mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{distance} km away</span>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-white/90 mb-3 line-clamp-2">
            {user.bio}
          </p>
          
          {/* Stats */}
          <div className="flex items-center space-x-4 text-xs text-white/80">
            <div className="flex items-center space-x-1">
              <Camera className="w-4 h-4" />
              <span>{user.postCount} posts</span>
            </div>
            <div className="flex items-center space-x-1">
              <Music className="w-4 h-4" />
              <span>{user.playlistCount} playlists</span>
            </div>
          </div>
        </div>
      </div>
      
      {showActions && onSwipe && (
        <CardContent className="p-4">
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-red-200 text-red-500 hover:bg-red-50"
              onClick={(e) => {
                e.stopPropagation();
                onSwipe(user.userID, 'pass');
              }}
            >
              <X className="w-6 h-6" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="w-16 h-16 rounded-full border-blue-200 text-blue-500 hover:bg-blue-50"
              onClick={(e) => {
                e.stopPropagation();
                onSwipe(user.userID, 'superlike');
              }}
            >
              <Star className="w-8 h-8" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-green-200 text-green-500 hover:bg-green-50"
              onClick={(e) => {
                e.stopPropagation();
                onSwipe(user.userID, 'like');
              }}
            >
              <Heart className="w-6 h-6" />
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default UserCard;