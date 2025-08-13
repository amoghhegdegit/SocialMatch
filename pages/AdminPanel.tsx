import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Users, 
  Heart, 
  MessageCircle, 
  BarChart3, 
  Settings, 
  Shield, 
  Trash2, 
  Edit, 
  Search,
  UserCheck,
  UserX,
  TrendingUp,
  Activity,
  Clock,
  MapPin
} from 'lucide-react';
import { mockUsers, mockMatches, mockMessages, mockPosts } from '@/data/mockData';
import { User, Match, Message } from '@/types';

interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalMatches: number;
  totalMessages: number;
  newUsersToday: number;
  matchesThisWeek: number;
}

const AdminPanel: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [matches, setMatches] = useState<Match[]>(mockMatches);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalMatches: 0,
    totalMessages: 0,
    newUsersToday: 0,
    matchesThisWeek: 0
  });

  useEffect(() => {
    // Calculate admin statistics
    const activeUsers = users.filter(user => user.isActive).length;
    const newUsersToday = users.filter(user => {
      const today = new Date().toDateString();
      const userCreated = new Date(user.createdAt).toDateString();
      return today === userCreated;
    }).length;
    
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const matchesThisWeek = matches.filter(match => 
      new Date(match.createdAt) >= weekAgo
    ).length;

    setStats({
      totalUsers: users.length,
      activeUsers,
      totalMatches: matches.length,
      totalMessages: messages.length,
      newUsersToday,
      matchesThisWeek
    });
  }, [users, matches, messages]);

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUserAction = (userId: string, action: 'activate' | 'deactivate' | 'verify' | 'delete') => {
    setUsers(prevUsers => prevUsers.map(user => {
      if (user.userID === userId) {
        switch (action) {
          case 'activate':
            return { ...user, isActive: true };
          case 'deactivate':
            return { ...user, isActive: false };
          case 'verify':
            return { ...user, isVerified: true };
          case 'delete':
            return user; // In real app, this would remove the user
          default:
            return user;
        }
      }
      return user;
    }));

    if (action === 'delete') {
      setUsers(prevUsers => prevUsers.filter(user => user.userID !== userId));
    }
  };

  const getActivityStatus = (lastActiveAt: string) => {
    const lastActive = new Date(lastActiveAt);
    const now = new Date();
    const diffInHours = (now.getTime() - lastActive.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return { status: 'Online', color: 'bg-green-500' };
    if (diffInHours < 24) return { status: 'Recently Active', color: 'bg-yellow-500' };
    return { status: 'Offline', color: 'bg-gray-500' };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage users, matches, and app analytics</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.newUsersToday} new today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeUsers}</div>
              <p className="text-xs text-muted-foreground">
                {((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}% active rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Matches</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalMatches}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.matchesThisWeek} this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Messages</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalMessages}</div>
              <p className="text-xs text-muted-foreground">
                {(stats.totalMessages / Math.max(stats.totalMatches, 1)).toFixed(1)} avg per match
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="matches">Matches</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage user accounts, verification status, and permissions
                </CardDescription>
                <div className="flex items-center space-x-2">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                  <Badge variant="outline">
                    {filteredUsers.length} users
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => {
                    const activity = getActivityStatus(user.lastActiveAt);
                    
                    return (
                      <Card key={user.userID} className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="relative">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={user.profilePicture} />
                                <AvatarFallback>
                                  {user.firstName[0]}{user.lastName[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${activity.color} rounded-full border-2 border-white`} />
                            </div>
                            
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-semibold">{user.firstName} {user.lastName}</h4>
                                {user.isVerified && (
                                  <Badge variant="secondary" className="text-xs">
                                    <Shield className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                <Badge 
                                  variant={user.isActive ? "default" : "destructive"}
                                  className="text-xs"
                                >
                                  {user.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">@{user.username} • {user.email}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500">
                                <span className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {user.location.city}
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {activity.status}
                                </span>
                                <span>{user.followerCount} followers</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedUser(user)}
                            >
                              <Edit className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            
                            {user.isActive ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleUserAction(user.userID, 'deactivate')}
                              >
                                <UserX className="w-4 h-4 mr-1" />
                                Deactivate
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleUserAction(user.userID, 'activate')}
                              >
                                <UserCheck className="w-4 h-4 mr-1" />
                                Activate
                              </Button>
                            )}
                            
                            {!user.isVerified && (
                              <Button
                                size="sm"
                                onClick={() => handleUserAction(user.userID, 'verify')}
                              >
                                <Shield className="w-4 h-4 mr-1" />
                                Verify
                              </Button>
                            )}
                            
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleUserAction(user.userID, 'delete')}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Matches Management */}
          <TabsContent value="matches" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Match Management</CardTitle>
                <CardDescription>
                  View and manage user matches and conversations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {matches.map((match) => (
                    <Card key={match.matchID} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex -space-x-2">
                            <Avatar className="h-10 w-10 border-2 border-white">
                              <AvatarImage src={match.user1.profilePicture} />
                              <AvatarFallback>
                                {match.user1.firstName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <Avatar className="h-10 w-10 border-2 border-white">
                              <AvatarImage src={match.user2.profilePicture} />
                              <AvatarFallback>
                                {match.user2.firstName[0]}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                          
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">
                                {match.user1.firstName} & {match.user2.firstName}
                              </h4>
                              <Badge className="text-xs">
                                {match.matchScore}% Match
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">
                              Matched {formatDate(match.createdAt)}
                            </p>
                            {match.lastMessageAt && (
                              <p className="text-xs text-gray-500">
                                Last message: {formatDate(match.lastMessageAt)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          {match.unreadCount > 0 && (
                            <Badge variant="destructive">
                              {match.unreadCount} unread
                            </Badge>
                          )}
                          <Badge 
                            variant={match.status === 'matched' ? 'default' : 'secondary'}
                          >
                            {match.status}
                          </Badge>
                          <Button size="sm" variant="outline">
                            View Chat
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                  <CardDescription>User registration trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Week</span>
                      <span className="font-semibold">+12 users</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Month</span>
                      <span className="font-semibold">+45 users</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Growth Rate</span>
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +15%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Engagement Metrics</CardTitle>
                  <CardDescription>User activity and engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Daily Active Users</span>
                      <span className="font-semibold">{stats.activeUsers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Match Success Rate</span>
                      <span className="font-semibold">12.5%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Messages per Match</span>
                      <span className="font-semibold">
                        {(stats.totalMessages / Math.max(stats.totalMatches, 1)).toFixed(1)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application Settings</CardTitle>
                <CardDescription>
                  Configure app-wide settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="app-name">Application Name</Label>
                  <Input id="app-name" defaultValue="SocialSync" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="max-distance">Default Max Distance (km)</Label>
                  <Input id="max-distance" type="number" defaultValue="50" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="min-age">Minimum Age</Label>
                  <Input id="min-age" type="number" defaultValue="18" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="max-age">Maximum Age</Label>
                  <Input id="max-age" type="number" defaultValue="100" />
                </div>
                
                <Button>Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* User Detail Modal would go here */}
      {selectedUser && (
        <Alert className="fixed bottom-4 right-4 w-80">
          <AlertDescription>
            Viewing details for {selectedUser.firstName} {selectedUser.lastName}
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => setSelectedUser(null)}
              className="ml-2"
            >
              Close
            </Button>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default AdminPanel;