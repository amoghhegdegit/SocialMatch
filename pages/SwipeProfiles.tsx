import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, X, Star, MapPin, Music, Camera, Info } from 'lucide-react';
import { mockUsers } from '@/data/mockData';
import { User } from '@/types';

const SwipeProfiles = () => {
  const [users] = useState<User[]>(mockUsers);
  const [loading] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [swipeAnimation, setSwipeAnimation] = useState<'left' | 'right' | null>(null);
  const [matches, setMatches] = useState<User[]>([]);
  const [liked, setLiked] = useState<string[]>([]);
  const [passed, setPassed] = useState<string[]>([]);

  // Filter out current user and already swiped profiles
  const availableProfiles = users.filter(user => 
    user.userID !== currentUser?.userID && 
    !liked.includes(user.userID) && 
    !passed.includes(user.userID)
  );

  const currentProfile = availableProfiles[currentProfileIndex];

  useEffect(() => {
    // Load saved swipe data
    const savedLiked = localStorage.getItem('swiped_liked');
    const savedPassed = localStorage.getItem('swiped_passed');
    const savedMatches = localStorage.getItem('matches');
    
    if (savedLiked) setLiked(JSON.parse(savedLiked));
    if (savedPassed) setPassed(JSON.parse(savedPassed));
    if (savedMatches) setMatches(JSON.parse(savedMatches));
  }, []);

  const saveSwipeData = (likedList: string[], passedList: string[], matchesList: User[]) => {
    localStorage.setItem('swiped_liked', JSON.stringify(likedList));
    localStorage.setItem('swiped_passed', JSON.stringify(passedList));
    localStorage.setItem('matches', JSON.stringify(matchesList));
  };

  const handleSwipe = (direction: 'like' | 'pass') => {
    if (!currentProfile) return;

    setSwipeAnimation(direction === 'like' ? 'right' : 'left');

    setTimeout(() => {
      const newLiked = [...liked];
      const newPassed = [...passed];
      const newMatches = [...matches];

      if (direction === 'like') {
        newLiked.push(currentProfile.userID);
        
        // Check for match (simulate other user liking back - 30% chance)
        if (Math.random() > 0.7) {
          newMatches.push(currentProfile);
        }
      } else {
        newPassed.push(currentProfile.userID);
      }

      setLiked(newLiked);
      setPassed(newPassed);
      setMatches(newMatches);
      saveSwipeData(newLiked, newPassed, newMatches);

      setSwipeAnimation(null);
      setCurrentProfileIndex(0); // Reset to first available profile
    }, 300);
  };

  const resetSwipes = () => {
    setLiked([]);
    setPassed([]);
    setMatches([]);
    setCurrentProfileIndex(0);
    localStorage.removeItem('swiped_liked');
    localStorage.removeItem('swiped_passed');
    localStorage.removeItem('matches');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-12 w-12 mx-auto text-pink-500 animate-pulse mb-4" />
          <p className="text-lg text-gray-600">Finding amazing people...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-12 w-12 mx-auto text-pink-500 mb-4" />
          <p className="text-lg text-gray-600">Please login to discover profiles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pt-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Discover</h1>
            <p className="text-sm text-gray-600">
              {availableProfiles.length} profiles to explore
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-white">
              {matches.length} matches
            </Badge>
            <Button variant="outline" size="sm" onClick={resetSwipes}>
              Reset
            </Button>
          </div>
        </div>

        {/* Profile Stack */}
        <div className="relative h-[600px] mb-6">
          {availableProfiles.length === 0 ? (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center space-y-4">
                <Heart className="h-16 w-16 mx-auto text-pink-300" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-700">No more profiles!</h3>
                  <p className="text-gray-500">You've seen everyone available.</p>
                  <Button onClick={resetSwipes} className="mt-4">
                    Start Over
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Next profile (behind) */}
              {availableProfiles[currentProfileIndex + 1] && (
                <Card className="absolute inset-0 transform scale-95 opacity-50">
                  <div className="h-full bg-gradient-to-b from-transparent to-black/20 rounded-lg" />
                </Card>
              )}

              {/* Current profile */}
              {currentProfile && (
                <Card 
                  className={`absolute inset-0 overflow-hidden transition-all duration-300 ${
                    swipeAnimation === 'left' ? '-translate-x-full rotate-12 opacity-0' :
                    swipeAnimation === 'right' ? 'translate-x-full rotate-12 opacity-0' : ''
                  }`}
                >
                  <div className="relative h-full">
                    {/* Profile Image */}
                    <div className="h-2/3 bg-gradient-to-br from-blue-400 to-purple-600 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl font-bold text-white opacity-20">
                          {currentProfile.username[0].toUpperCase()}
                        </div>
                      </div>
                      
                      {/* Swipe indicators */}
                      {swipeAnimation === 'right' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-green-500/20">
                          <Heart className="h-20 w-20 text-green-500" fill="currentColor" />
                        </div>
                      )}
                      {swipeAnimation === 'left' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-red-500/20">
                          <X className="h-20 w-20 text-red-500" />
                        </div>
                      )}

                      {/* Age badge */}
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 text-gray-700">
                          25
                        </Badge>
                      </div>
                    </div>

                    {/* Profile Info */}
                    <CardContent className="h-1/3 p-6 space-y-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                          {currentProfile.firstName} {currentProfile.lastName}
                        </h2>
                        <p className="text-gray-600">@{currentProfile.username}</p>
                      </div>

                      {currentProfile.bio && (
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {currentProfile.bio}
                        </p>
                      )}

                      {/* Interests */}
                      <div className="flex flex-wrap gap-1">
                        {['Music', 'Travel', 'Art'].map((interest: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                      </div>

                      {/* Quick stats */}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>2 km away</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Music className="h-3 w-3" />
                          <span>Music lover</span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              )}
            </>
          )}
        </div>

        {/* Action Buttons */}
        {currentProfile && (
          <div className="flex justify-center gap-6">
            <Button
              size="lg"
              variant="outline"
              className="w-14 h-14 rounded-full border-2 border-red-200 hover:border-red-400 hover:bg-red-50"
              onClick={() => handleSwipe('pass')}
            >
              <X className="h-6 w-6 text-red-500" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-12 h-12 rounded-full border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50"
              onClick={() => {}}
            >
              <Star className="h-5 w-5 text-blue-500" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-14 h-14 rounded-full border-2 border-green-200 hover:border-green-400 hover:bg-green-50"
              onClick={() => handleSwipe('like')}
            >
              <Heart className="h-6 w-6 text-green-500" />
            </Button>
          </div>
        )}

        {/* Recent Matches */}
        {matches.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Recent Matches 🎉
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {matches.slice(-5).map((match) => (
                <div key={match.userID} className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {match.username[0].toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-center mt-1 w-16 truncate">
                    {match.firstName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SwipeProfiles;