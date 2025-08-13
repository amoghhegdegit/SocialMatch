import React, { useState, useEffect } from 'react';
import { X, Heart, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Story } from '../types';
import { Progress } from '@/components/ui/progress';

interface StoryViewerProps {
  stories: Story[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReply: (storyId: string) => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({
  stories,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
  onReply
}) => {
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentStory = stories[currentIndex];
  const storyDuration = currentStory?.contentType === 'video' ? (currentStory.duration || 5) * 1000 : 5000;

  useEffect(() => {
    if (!currentStory || isPaused) return;

    setProgress(0);
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressPercent = (elapsed / storyDuration) * 100;
      
      setProgress(progressPercent);
      
      if (progressPercent >= 100) {
        clearInterval(interval);
        if (currentIndex < stories.length - 1) {
          onNext();
        } else {
          onClose();
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [currentIndex, currentStory, isPaused, stories.length, storyDuration, onNext, onClose]);

  if (!currentStory) return null;

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const storyDate = new Date(dateString);
    const diffInMs = now.getTime() - storyDate.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return `${Math.floor(diffInHours / 24)}d`;
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className="relative w-full max-w-sm h-full bg-black">
        {/* Progress bars */}
        <div className="absolute top-4 left-4 right-4 z-10">
          <div className="flex space-x-1">
            {stories.map((_, index) => (
              <div key={index} className="flex-1 h-0.5 bg-white/30 rounded">
                <div 
                  className="h-full bg-white rounded transition-all duration-100"
                  style={{
                    width: index < currentIndex ? '100%' : 
                           index === currentIndex ? `${progress}%` : '0%'
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 z-10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={currentStory.user.profilePicture} />
              <AvatarFallback>
                {currentStory.user.firstName[0]}{currentStory.user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <span className="text-white font-semibold text-sm">
                {currentStory.user.username}
              </span>
              <span className="text-white/70 text-xs ml-2">
                {getTimeAgo(currentStory.createdAt)}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Story Content */}
        <div 
          className="w-full h-full flex items-center justify-center cursor-pointer"
          onMouseDown={() => setIsPaused(true)}
          onMouseUp={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Touch areas for navigation */}
          <div 
            className="absolute left-0 top-0 w-1/3 h-full z-10"
            onClick={onPrevious}
          />
          <div 
            className="absolute right-0 top-0 w-1/3 h-full z-10"
            onClick={onNext}
          />
          
          <img
            src={currentStory.mediaURL}
            alt="Story content"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Actions */}
        <div className="absolute bottom-8 left-4 right-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <Heart className="w-6 h-6" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onReply(currentStory.storyID)}
              className="text-white hover:bg-white/20"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;