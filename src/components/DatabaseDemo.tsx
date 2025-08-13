import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Heart, MessageCircle, Database, Plus, Trash2, RefreshCw } from 'lucide-react';
import { usePosts, useUsers, useAuth } from '@/hooks/useDatabase';
import { db, initializeDatabase } from '@/lib/database';

const DatabaseDemo = () => {
  const { posts, createPost, likePost, loading: postsLoading, refetch: refetchPosts } = usePosts();
  const { users, loading: usersLoading } = useUsers();
  const { currentUser, login, register, logout, isAuthenticated } = useAuth();
  
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'General',
    image_url: ''
  });
  
  const [newUser, setNewUser] = useState({
    email: '',
    username: '',
    full_name: '',
    bio: ''
  });

  const [loginEmail, setLoginEmail] = useState('');

  useEffect(() => {
    initializeDatabase();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      await createPost({
        ...newPost,
        user_id: currentUser.id,
        likes: 0,
        comments_count: 0
      });
      setNewPost({ title: '', content: '', category: 'General', image_url: '' });
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(newUser);
      setNewUser({ email: '', username: '', full_name: '', bio: '' });
    } catch (error) {
      console.error('Error registering user:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(loginEmail);
      setLoginEmail('');
    } catch (error) {
      console.error('Error logging in:', error);
    }
  };

  const clearDatabase = () => {
    db.clearAll();
    refetchPosts();
    logout();
  };

  const reseedDatabase = async () => {
    db.clearAll();
    await initializeDatabase();
    refetchPosts();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Local Database Demo</h1>
        </div>
        <p className="text-muted-foreground mb-4">
          This demo showcases a fully functional local database using localStorage with TypeScript support.
        </p>
        
        <div className="flex gap-2 mb-6">
          <Button onClick={reseedDatabase} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reseed Demo Data
          </Button>
          <Button onClick={clearDatabase} variant="destructive">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All Data
          </Button>
        </div>

        {/* Auth Section */}
        {!isAuthenticated ? (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>Login or register to interact with posts</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login">
                <TabsList>
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                      placeholder="Email (try: john@example.com)"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                    <Button type="submit">Login</Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="register">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <Input
                      placeholder="Email"
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                    <Input
                      placeholder="Username"
                      value={newUser.username}
                      onChange={(e) => setNewUser(prev => ({ ...prev, username: e.target.value }))}
                      required
                    />
                    <Input
                      placeholder="Full Name"
                      value={newUser.full_name}
                      onChange={(e) => setNewUser(prev => ({ ...prev, full_name: e.target.value }))}
                      required
                    />
                    <Textarea
                      placeholder="Bio (optional)"
                      value={newUser.bio}
                      onChange={(e) => setNewUser(prev => ({ ...prev, bio: e.target.value }))}
                    />
                    <Button type="submit">Register</Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{currentUser.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{currentUser.full_name}</p>
                    <p className="text-sm text-muted-foreground">@{currentUser.username}</p>
                  </div>
                </div>
                <Button onClick={logout} variant="outline">Logout</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Tabs defaultValue="posts" className="space-y-6">
        <TabsList>
          <TabsTrigger value="posts">Posts ({posts.length})</TabsTrigger>
          <TabsTrigger value="users">Users ({users.length})</TabsTrigger>
          {isAuthenticated && <TabsTrigger value="create">Create Post</TabsTrigger>}
        </TabsList>

        <TabsContent value="posts">
          {postsLoading ? (
            <div className="text-center py-8">Loading posts...</div>
          ) : (
            <div className="grid gap-6">
              {posts.map((post) => {
                const author = users.find(u => u.id === post.user_id);
                return (
                  <Card key={post.id}>
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar>
                          <AvatarFallback>{author?.username[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{author?.full_name}</p>
                          <p className="text-sm text-muted-foreground">@{author?.username}</p>
                        </div>
                        <Badge variant="secondary">{post.category}</Badge>
                      </div>
                      <CardTitle>{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {post.image_url && (
                        <img
                          src={post.image_url}
                          alt={post.title}
                          className="w-full h-48 object-cover rounded-md mb-4"
                        />
                      )}
                      <p className="mb-4">{post.content}</p>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => currentUser && likePost(currentUser.id, post.id)}
                          disabled={!currentUser}
                        >
                          <Heart className="h-4 w-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {post.comments_count}
                        </Button>
                        <p className="text-sm text-muted-foreground ml-auto">
                          {new Date(post.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="users">
          {usersLoading ? (
            <div className="text-center py-8">Loading users...</div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {users.map((user) => (
                <Card key={user.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar>
                        <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{user.full_name}</p>
                        <p className="text-sm text-muted-foreground">@{user.username}</p>
                      </div>
                    </div>
                    {user.bio && (
                      <p className="text-sm text-muted-foreground">{user.bio}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      Joined {new Date(user.created_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {isAuthenticated && (
          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle>Create New Post</CardTitle>
                <CardDescription>Share something with the community</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreatePost} className="space-y-4">
                  <Input
                    placeholder="Post title"
                    value={newPost.title}
                    onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                  <Textarea
                    placeholder="What's on your mind?"
                    value={newPost.content}
                    onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                    required
                  />
                  <Input
                    placeholder="Image URL (optional)"
                    value={newPost.image_url}
                    onChange={(e) => setNewPost(prev => ({ ...prev, image_url: e.target.value }))}
                  />
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="General">General</option>
                    <option value="Technology">Technology</option>
                    <option value="Music">Music</option>
                    <option value="Photography">Photography</option>
                    <option value="Art">Art</option>
                  </select>
                  <Button type="submit" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Post
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default DatabaseDemo;