import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Play, Pause, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Post } from '../types';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
  onUserClick: (userId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onUserClick
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullCaption, setShowFullCaption] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInMs = now.getTime() - postDate.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return `${Math.floor(diffInHours / 24)}d`;
  };

  const truncateCaption = (caption: string, maxLength: number = 100) => {
    if (caption.length <= maxLength) return caption;
    return showFullCaption ? caption : `${caption.substring(0, maxLength)}...`;
  };

  return (
    <Card className="mb-4 border-0 shadow-sm">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 pb-3">
          <div className="flex items-center space-x-3">
            <Avatar 
              className="w-10 h-10 cursor-pointer" 
              onClick={() => onUserClick(post.user.userID)}
            >
              <AvatarImage src={post.user.profilePicture} />
              <AvatarFallback>
                {post.user.firstName[0]}{post.user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center space-x-2">
                <span 
                  className="font-semibold text-sm cursor-pointer hover:underline"
                  onClick={() => onUserClick(post.user.userID)}
                >
                  {post.user.username}
                </span>
                {post.user.isVerified && (
                  <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
                    ✓
                  </Badge>
                )}
              </div>
              <div className="flex items-center text-xs text-gray-500 space-x-1">
                <span>{getTimeAgo(post.createdAt)}</span>
                {post.location && (
                  <>
                    <span>•</span>
                    <span>{post.location}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-gray-500">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="px-4 pb-3">
          <p className="text-sm text-gray-900 mb-2">
            {truncateCaption(post.caption)}
            {post.caption.length > 100 && (
              <button
                onClick={() => setShowFullCaption(!showFullCaption)}
                className="text-blue-600 ml-1 text-sm font-medium"
              >
                {showFullCaption ? 'Show less' : 'Show more'}
              </button>
            )}
          </p>
          
          {/* Hashtags */}
          {post.hashtags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {post.hashtags.map((tag, index) => (
                <span key={index} className="text-blue-600 text-sm">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Media Content */}
        {post.contentType === 'photo' && post.mediaURL && (
          <div className="relative">
            <img
              src={post.mediaURL}
              alt="Post content"
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {post.contentType === 'reel' && post.mediaURL && (
          <div className="relative bg-black">
            <img
              src={post.thumbnailURL || post.mediaURL}
              alt="Reel thumbnail"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/50 text-white hover:bg-black/60 w-16 h-16 rounded-full"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
              </Button>
            </div>
            {post.duration && (
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {formatTime(post.duration)}
              </div>
            )}
          </div>
        )}

        {post.contentType === 'music' && post.song && (
          <div className="mx-4 mb-3">
            <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-4 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-white hover:bg-white/20 w-10 h-10"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{post.song.title}</h4>
                  <p className="text-white/80 text-xs">{post.song.artist}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {post.song.genre}
                    </Badge>
                    <span className="text-white/60 text-xs">
                      {formatTime(post.song.duration)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="px-4 py-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onLike(post.postID)}
                className={cn(
                  "flex items-center space-x-1 p-2",
                  post.isLiked ? "text-red-500" : "text-gray-500"
                )}
              >
                <Heart className={cn(
                  "w-5 h-5",
                  post.isLiked ? "fill-current" : ""
                )} />
                <span className="text-sm font-medium">{post.likeCount}</span>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onComment(post.postID)}
                className="flex items-center space-x-1 p-2 text-gray-500"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.commentCount}</span>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShare(post.postID)}
                className="flex items-center space-x-1 p-2 text-gray-500"
              >
                <Share className="w-5 h-5" />
                <span className="text-sm font-medium">{post.shareCount}</span>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;