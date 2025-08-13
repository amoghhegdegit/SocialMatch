import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import StoryViewer from '../components/StoryViewer';
import { mockPosts, mockStories, currentUser } from '../data/mockData';
import { Post, Story } from '../types';

const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [stories] = useState<Story[]>(mockStories);
  const [showStoryViewer, setShowStoryViewer] = useState(false);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.postID === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likeCount: post.isLiked ? post.likeCount - 1 : post.likeCount + 1
          }
        : post
    ));
  };

  const handleComment = (postId: string) => {
    console.log('Comment on post:', postId);
    // TODO: Open comment modal or navigate to post detail
  };

  const handleShare = (postId: string) => {
    console.log('Share post:', postId);
    // TODO: Open share modal
  };

  const handleUserClick = (userId: string) => {
    console.log('Navigate to user profile:', userId);
    // TODO: Navigate to user profile
  };

  const handleStoryClick = (index: number) => {
    setCurrentStoryIndex(index);
    setShowStoryViewer(true);
  };

  const handleStoryNext = () => {
    if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1);
    } else {
      setShowStoryViewer(false);
    }
  };

  const handleStoryPrevious = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1);
    }
  };

  const handleStoryReply = (storyId: string) => {
    console.log('Reply to story:', storyId);
    // TODO: Open reply modal
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="SocialSync" showSearch showNotifications notificationCount={3} />
      
      <main className="pt-16 pb-20 px-4 max-w-lg mx-auto">
        {/* Stories Section */}
        <div className="mb-6">
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {/* Add Story */}
            <div className="flex flex-col items-center space-y-1 flex-shrink-0">
              <div className="relative">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={currentUser.profilePicture} />
                  <AvatarFallback>
                    {currentUser.firstName[0]}{currentUser.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <span className="text-xs text-gray-600">Your Story</span>
            </div>

            {/* Stories */}
            {stories.map((story, index) => (
              <div 
                key={story.storyID}
                className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer"
                onClick={() => handleStoryClick(index)}
              >
                <div className={`p-0.5 rounded-full ${story.isViewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-yellow-400 to-fuchsia-600'}`}>
                  <Avatar className="w-16 h-16 border-2 border-white">
                    <AvatarImage src={story.user.profilePicture} />
                    <AvatarFallback>
                      {story.user.firstName[0]}{story.user.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <span className="text-xs text-gray-600 truncate w-16 text-center">
                  {story.user.username}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.postID}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
              onUserClick={handleUserClick}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="w-full">
            Load More Posts
          </Button>
        </div>
      </main>

      {/* Story Viewer */}
      {showStoryViewer && (
        <StoryViewer
          stories={stories}
          currentIndex={currentStoryIndex}
          onClose={() => setShowStoryViewer(false)}
          onNext={handleStoryNext}
          onPrevious={handleStoryPrevious}
          onReply={handleStoryReply}
        />
      )}
    </div>
  );
};

export default Home;