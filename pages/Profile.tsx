import React, { useState } from 'react';
import { Settings, Edit, Share, Music, Camera, Heart, MessageCircle, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import { currentUser, mockPosts, mockPlaylists, mockSongs } from '../data/mockData';
import { Post } from '../types';

const Profile: React.FC = () => {
  const [posts] = useState<Post[]>(mockPosts.filter(p => p.userID === currentUser.userID));
  const userPlaylists = mockPlaylists.filter(p => p.userID === currentUser.userID);
  const userSongs = mockSongs.filter(s => s.userID === currentUser.userID);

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

  const handleLike = (postId: string) => {
    console.log('Like post:', postId);
  };

  const handleComment = (postId: string) => {
    console.log('Comment on post:', postId);
  };

  const handleShare = (postId: string) => {
    console.log('Share post:', postId);
  };

  const handleUserClick = (userId: string) => {
    console.log('User click:', userId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title="Profile" 
        showNotifications 
        showSettings
        notificationCount={3}
      />
      
      <main className="pt-16 pb-20 px-4 max-w-lg mx-auto">
        {/* Profile Header */}
        <div className="mb-6">
          <div className="relative">
            {/* Cover Photo */}
            <div className="h-32 bg-gradient-to-r from-purple-500 to-blue-600 rounded-t-lg"></div>
            
            {/* Profile Picture */}
            <div className="absolute -bottom-12 left-4">
              <Avatar className="w-24 h-24 border-4 border-white">
                <AvatarImage src={currentUser.profilePicture} />
                <AvatarFallback className="text-2xl">
                  {currentUser.firstName[0]}{currentUser.lastName[0]}
                </AvatarFallback>
              </Avatar>
            </div>
            
            {/* Edit Button */}
            <Button
              size="sm"
              className="absolute -bottom-8 right-4 bg-white text-gray-700 border hover:bg-gray-50"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit Profile
            </Button>
          </div>
          
          {/* Profile Info */}
          <div className="pt-16 pb-4">
            <div className="flex items-center space-x-2 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {currentUser.firstName} {currentUser.lastName}
              </h1>
              {currentUser.isVerified && (
                <Badge variant="secondary" className="text-sm">
                  ✓ Verified
                </Badge>
              )}
            </div>
            
            <p className="text-gray-600 mb-3">@{currentUser.username}</p>
            
            <p className="text-gray-800 mb-4">{currentUser.bio}</p>
            
            {/* Profile Details */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{getAge(currentUser.dateOfBirth)} years old</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{currentUser.location.city}, {currentUser.location.country}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>Looking for {currentUser.relationshipType}</span>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex justify-around py-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{currentUser.postCount}</div>
                <div className="text-sm text-gray-500">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{currentUser.followerCount}</div>
                <div className="text-sm text-gray-500">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{currentUser.followingCount}</div>
                <div className="text-sm text-gray-500">Following</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{userPlaylists.length}</div>
                <div className="text-sm text-gray-500">Playlists</div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="posts" className="flex items-center space-x-1">
              <Camera className="w-4 h-4" />
              <span>Posts</span>
            </TabsTrigger>
            <TabsTrigger value="music" className="flex items-center space-x-1">
              <Music className="w-4 h-4" />
              <span>Music</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center space-x-1">
              <Settings className="w-4 h-4" />
              <span>About</span>
            </TabsTrigger>
          </TabsList>

          {/* Posts Tab */}
          <TabsContent value="posts" className="space-y-4">
            {posts.length > 0 ? (
              posts.map((post) => (
                <PostCard
                  key={post.postID}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                  onUserClick={handleUserClick}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No posts yet
                </h3>
                <p className="text-gray-500 mb-4">
                  Share your first post to get started
                </p>
                <Button>Create Post</Button>
              </div>
            )}
          </TabsContent>

          {/* Music Tab */}
          <TabsContent value="music" className="space-y-4">
            {/* Playlists */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Playlists</h3>
              <div className="space-y-3">
                {userPlaylists.map((playlist) => (
                  <Card key={playlist.playlistID} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded overflow-hidden">
                          <img
                            src={playlist.coverImage}
                            alt={playlist.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{playlist.name}</h4>
                          <p className="text-sm text-gray-500">{playlist.songs.length} songs</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">{playlist.likeCount}</div>
                          <div className="text-xs text-gray-500">likes</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Original Songs */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Original Songs</h3>
              <div className="space-y-3">
                {userSongs.map((song) => (
                  <Card key={song.songID} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded flex items-center justify-center">
                          {song.coverArt ? (
                            <img
                              src={song.coverArt}
                              alt={song.title}
                              className="w-full h-full object-cover rounded"
                            />
                          ) : (
                            <span className="text-white font-bold">{song.title[0]}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{song.title}</h4>
                          <p className="text-sm text-gray-500">{song.genre} • {song.playCount} plays</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {song.sourceType}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-4">
            <div className="space-y-6">
              {/* Interests */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Music Production</Badge>
                  <Badge variant="outline">Photography</Badge>
                  <Badge variant="outline">Coffee</Badge>
                  <Badge variant="outline">Travel</Badge>
                  <Badge variant="outline">Technology</Badge>
                </div>
              </div>

              {/* Dating Preferences */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Dating Preferences</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Age Range:</span>
                    <span>{currentUser.ageRangeMin} - {currentUser.ageRangeMax} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Distance:</span>
                    <span>Within {currentUser.maxDistance} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Looking for:</span>
                    <span className="capitalize">{currentUser.relationshipType}</span>
                  </div>
                </div>
              </div>

              {/* Account Settings */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Account</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    Account Settings
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Share className="w-4 h-4 mr-2" />
                    Share Profile
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                    Sign Out
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;