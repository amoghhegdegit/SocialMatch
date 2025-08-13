// Mock Data for Development
import { User, Song, Playlist, Post, Story, Match, Message, Notification } from '../types';

export const mockUsers: User[] = [
  {
    userID: '1',
    username: 'alex_music',
    email: 'alex@example.com',
    firstName: 'Alex',
    lastName: 'Johnson',
    dateOfBirth: '1995-06-15',
    gender: 'male',
    location: {
      latitude: 34.0522,
      longitude: -118.2437,
      city: 'Los Angeles',
      country: 'USA'
    },
    bio: 'Music producer and coffee enthusiast ☕ Always looking for new sounds and connections',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    isActive: true,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-08-13T00:00:00Z',
    lastActiveAt: '2024-08-13T12:00:00Z',
    ageRangeMin: 23,
    ageRangeMax: 35,
    maxDistance: 50,
    interestedIn: ['female', 'non-binary'],
    relationshipType: 'serious',
    isVerified: true,
    followerCount: 1250,
    followingCount: 890,
    postCount: 145,
    playlistCount: 12
  },
  {
    userID: '2',
    username: 'sarah_vibes',
    email: 'sarah@example.com',
    firstName: 'Sarah',
    lastName: 'Chen',
    dateOfBirth: '1997-03-22',
    gender: 'female',
    location: {
      latitude: 34.0522,
      longitude: -118.2437,
      city: 'Los Angeles',
      country: 'USA'
    },
    bio: '✨ Artist | Photographer | Music lover ✨ Creating beautiful moments one beat at a time',
    profilePicture: '/images/Artist.jpg',
    isActive: true,
    createdAt: '2024-02-20T00:00:00Z',
    updatedAt: '2024-08-13T00:00:00Z',
    lastActiveAt: '2024-08-13T11:30:00Z',
    ageRangeMin: 25,
    ageRangeMax: 32,
    maxDistance: 30,
    interestedIn: ['male'],
    relationshipType: 'serious',
    isVerified: true,
    followerCount: 2100,
    followingCount: 756,
    postCount: 289,
    playlistCount: 8
  },
  {
    userID: '3',
    username: 'mike_beats',
    email: 'mike@example.com',
    firstName: 'Mike',
    lastName: 'Rodriguez',
    dateOfBirth: '1993-11-08',
    gender: 'male',
    location: {
      latitude: 34.0522,
      longitude: -118.2437,
      city: 'Los Angeles',
      country: 'USA'
    },
    bio: 'DJ and producer 🎧 Spinning tracks and living life to the fullest',
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    isActive: true,
    createdAt: '2023-11-10T00:00:00Z',
    updatedAt: '2024-08-13T00:00:00Z',
    lastActiveAt: '2024-08-13T10:15:00Z',
    ageRangeMin: 22,
    ageRangeMax: 30,
    maxDistance: 25,
    interestedIn: ['female'],
    relationshipType: 'casual',
    isVerified: false,
    followerCount: 890,
    followingCount: 1200,
    postCount: 67,
    playlistCount: 15
  }
];

export const mockSongs: Song[] = [
  {
    songID: '1',
    userID: '1',
    title: 'Midnight Dreams',
    artist: 'Alex Johnson',
    album: 'Late Night Sessions',
    duration: 185,
    sourceType: 'uploaded',
    genre: 'Electronic',
    mood: 'Chill',
    isPublic: true,
    playCount: 1250,
    createdAt: '2024-07-15T00:00:00Z',
    coverArt: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop'
  },
  {
    songID: '2',
    userID: '2',
    title: 'Golden Hour',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 210,
    sourceType: 'spotify',
    externalURL: 'https://open.spotify.com/track/example',
    genre: 'R&B',
    mood: 'Romantic',
    isPublic: true,
    playCount: 890,
    createdAt: '2024-08-01T00:00:00Z',
    coverArt: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=300&fit=crop'
  }
];

export const mockPlaylists: Playlist[] = [
  {
    playlistID: '1',
    userID: '1',
    name: 'Chill Vibes',
    description: 'Perfect for late night coding sessions',
    isPublic: true,
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    songs: [mockSongs[0]],
    createdAt: '2024-07-01T00:00:00Z',
    updatedAt: '2024-08-01T00:00:00Z',
    likeCount: 45
  }
];

export const mockPosts: Post[] = [
  {
    postID: '1',
    userID: '1',
    user: mockUsers[0],
    caption: 'Just dropped a new track! What do you think? 🎵 #newmusic #producer',
    contentType: 'music',
    hashtags: ['newmusic', 'producer'],
    isPublic: true,
    likeCount: 89,
    commentCount: 12,
    shareCount: 5,
    createdAt: '2024-08-12T15:30:00Z',
    song: mockSongs[0],
    isLiked: false
  },
  {
    postID: '2',
    userID: '2',
    user: mockUsers[1],
    caption: 'Beautiful sunset from my studio session today ✨ #photography #goldenhour',
    contentType: 'photo',
    mediaURL: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    hashtags: ['photography', 'goldenhour'],
    location: 'Los Angeles, CA',
    isPublic: true,
    likeCount: 156,
    commentCount: 23,
    shareCount: 8,
    createdAt: '2024-08-12T18:45:00Z',
    isLiked: true
  },
  {
    postID: '3',
    userID: '3',
    user: mockUsers[2],
    caption: 'Epic set last night! Thanks to everyone who came out 🔥',
    contentType: 'reel',
    mediaURL: '/images/LiveMusic.jpg',
    thumbnailURL: '/images/LiveMusic.jpg',
    duration: 30,
    hashtags: ['dj', 'livemusic'],
    location: 'The Roxy, West Hollywood',
    isPublic: true,
    likeCount: 234,
    commentCount: 45,
    shareCount: 15,
    createdAt: '2024-08-11T23:15:00Z',
    isLiked: false
  }
];

export const mockStories: Story[] = [
  {
    storyID: '1',
    userID: '1',
    user: mockUsers[0],
    mediaURL: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop',
    contentType: 'photo',
    expiresAt: '2024-08-14T12:00:00Z',
    createdAt: '2024-08-13T12:00:00Z',
    isViewed: false
  },
  {
    storyID: '2',
    userID: '2',
    user: mockUsers[1],
    mediaURL: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=600&fit=crop',
    contentType: 'photo',
    expiresAt: '2024-08-14T11:30:00Z',
    createdAt: '2024-08-13T11:30:00Z',
    isViewed: true
  }
];

export const mockMatches: Match[] = [
  {
    matchID: '1',
    user1ID: '1',
    user2ID: '2',
    user1: mockUsers[0],
    user2: mockUsers[1],
    matchScore: 85,
    status: 'matched',
    createdAt: '2024-08-10T14:20:00Z',
    lastMessageAt: '2024-08-13T10:30:00Z',
    unreadCount: 2
  }
];

export const mockMessages: Message[] = [
  {
    messageID: '1',
    matchID: '1',
    senderID: '2',
    sender: mockUsers[1],
    content: 'Hey! I loved your latest track! 🎵',
    messageType: 'text',
    isRead: true,
    createdAt: '2024-08-13T09:15:00Z'
  },
  {
    messageID: '2',
    matchID: '1',
    senderID: '1',
    sender: mockUsers[0],
    content: 'Thank you! I saw your photography work, it\'s amazing ✨',
    messageType: 'text',
    isRead: true,
    createdAt: '2024-08-13T09:45:00Z'
  },
  {
    messageID: '3',
    matchID: '1',
    senderID: '2',
    sender: mockUsers[1],
    content: 'Would love to collaborate sometime!',
    messageType: 'text',
    isRead: false,
    createdAt: '2024-08-13T10:30:00Z'
  }
];

export const mockNotifications: Notification[] = [
  {
    notificationID: '1',
    userID: '1',
    type: 'like',
    title: 'New Like',
    message: 'Sarah liked your post',
    actionUserID: '2',
    actionUser: mockUsers[1],
    contentID: '1',
    isRead: false,
    createdAt: '2024-08-13T11:00:00Z'
  },
  {
    notificationID: '2',
    userID: '1',
    type: 'match',
    title: 'New Match!',
    message: 'You and Sarah are a match!',
    actionUserID: '2',
    actionUser: mockUsers[1],
    isRead: false,
    createdAt: '2024-08-10T14:20:00Z'
  }
];

// Current user for the app
export const currentUser = mockUsers[0];