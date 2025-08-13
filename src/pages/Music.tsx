import React, { useState } from 'react';
import { Plus, Search, Play, Pause, Heart, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '../components/Header';
import MusicPlayer from '../components/MusicPlayer';
import { mockSongs, mockPlaylists, currentUser } from '../data/mockData';
import { Song, Playlist } from '../types';

const Music: React.FC = () => {
  const [songs] = useState<Song[]>(mockSongs);
  const [playlists] = useState<Playlist[]>(mockPlaylists);
  const [currentSong, setCurrentSong] = useState<Song | null>(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handleLikeSong = (songId: string) => {
    console.log('Like song:', songId);
    // TODO: Update song like status
  };

  const handleShareSong = (songId: string) => {
    console.log('Share song:', songId);
    // TODO: Open share modal
  };

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Music" showSearch showNotifications notificationCount={3} />
      
      <main className="pt-16 pb-32 px-4 max-w-lg mx-auto">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search songs, artists, playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="library" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="library">Library</TabsTrigger>
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
            <TabsTrigger value="discover">Discover</TabsTrigger>
          </TabsList>

          {/* Library Tab */}
          <TabsContent value="library" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your Music</h3>
              <Button size="sm" className="flex items-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </Button>
            </div>

            <div className="space-y-3">
              {filteredSongs.map((song) => (
                <Card key={song.songID} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                          {song.coverArt ? (
                            <img
                              src={song.coverArt}
                              alt={song.title}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <span className="text-white font-bold">
                              {song.title[0]}
                            </span>
                          )}
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute inset-0 w-12 h-12 bg-black/20 hover:bg-black/40 text-white opacity-0 hover:opacity-100 transition-opacity"
                          onClick={() => handleSongSelect(song)}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-gray-900 truncate">
                          {song.title}
                        </h4>
                        <p className="text-sm text-gray-500 truncate">
                          {song.artist}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {song.genre}
                          </Badge>
                          <span className="text-xs text-gray-400">
                            {song.playCount} plays
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 text-gray-400"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8 text-gray-400"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Playlists Tab */}
          <TabsContent value="playlists" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your Playlists</h3>
              <Button size="sm" className="flex items-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Create</span>
              </Button>
            </div>

            <div className="space-y-3">
              {playlists.map((playlist) => (
                <Card key={playlist.playlistID} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden">
                        <img
                          src={playlist.coverImage}
                          alt={playlist.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 truncate">
                          {playlist.name}
                        </h4>
                        <p className="text-sm text-gray-500 truncate mb-1">
                          {playlist.description}
                        </p>
                        <div className="flex items-center space-x-3 text-xs text-gray-400">
                          <span>{playlist.songs.length} songs</span>
                          <span>•</span>
                          <span>{playlist.likeCount} likes</span>
                        </div>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-gray-400"
                      >
                        <Play className="w-5 h-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-4">
            <h3 className="text-lg font-semibold">Discover New Music</h3>
            
            {/* Featured Artists */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Featured Artists</h4>
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {mockSongs.map((song, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-shrink-0">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={song.coverArt} />
                      <AvatarFallback>{song.artist[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-600 text-center w-16 truncate">
                      {song.artist}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Trending Now</h4>
              <div className="space-y-3">
                {songs.map((song, index) => (
                  <Card key={song.songID} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="w-10 h-10 rounded overflow-hidden">
                          <img
                            src={song.coverArt}
                            alt={song.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-sm text-gray-900 truncate">
                            {song.title}
                          </h5>
                          <p className="text-xs text-gray-500 truncate">
                            {song.artist}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleSongSelect(song)}
                        >
                          <Play className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Fixed Music Player */}
      {currentSong && (
        <div className="fixed bottom-20 left-0 right-0 px-4 z-30">
          <MusicPlayer
            song={currentSong}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onLike={handleLikeSong}
            onShare={handleShareSong}
          />
        </div>
      )}
    </div>
  );
};

export default Music;