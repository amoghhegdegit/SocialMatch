// Core Types for Social Dating App

export interface User {
  userID: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'non-binary' | 'other';
  location: {
    latitude: number;
    longitude: number;
    city: string;
    country: string;
  };
  bio: string;
  profilePicture: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastActiveAt: string;
  
  // Dating-specific fields
  ageRangeMin: number;
  ageRangeMax: number;
  maxDistance: number;
  interestedIn: ('male' | 'female' | 'non-binary' | 'other')[];
  relationshipType: 'casual' | 'serious' | 'friendship' | 'networking';
  isVerified: boolean;
  
  // Social stats
  followerCount: number;
  followingCount: number;
  postCount: number;
  playlistCount: number;
}

export interface Song {
  songID: string;
  userID: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  filePath?: string;
  externalURL?: string;
  sourceType: 'uploaded' | 'spotify' | 'youtube';
  genre: string;
  mood: string;
  isPublic: boolean;
  playCount: number;
  createdAt: string;
  coverArt?: string;
}

export interface Playlist {
  playlistID: string;
  userID: string;
  name: string;
  description: string;
  isPublic: boolean;
  coverImage: string;
  songs: Song[];
  createdAt: string;
  updatedAt: string;
  likeCount: number;
}

export interface Post {
  postID: string;
  userID: string;
  user: User;
  caption: string;
  contentType: 'photo' | 'reel' | 'tweet' | 'music';
  mediaURL?: string;
  thumbnailURL?: string;
  duration?: number;
  hashtags: string[];
  location?: string;
  isPublic: boolean;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  createdAt: string;
  song?: Song;
  isLiked?: boolean;
}

export interface Story {
  storyID: string;
  userID: string;
  user: User;
  mediaURL: string;
  contentType: 'photo' | 'video';
  duration?: number;
  expiresAt: string;
  createdAt: string;
  isViewed?: boolean;
}

export interface Match {
  matchID: string;
  user1ID: string;
  user2ID: string;
  user1: User;
  user2: User;
  matchScore: number;
  status: 'pending' | 'matched' | 'unmatched';
  createdAt: string;
  lastMessageAt?: string;
  unreadCount: number;
}

export interface Message {
  messageID: string;
  matchID: string;
  senderID: string;
  sender: User;
  content: string;
  messageType: 'text' | 'image' | 'song' | 'post_share';
  contentData?: Song | Post;
  isRead: boolean;
  createdAt: string;
}

export interface SwipeAction {
  swipeID: string;
  swiperID: string;
  swipedUserID: string;
  swipeType: 'like' | 'pass' | 'superlike';
  createdAt: string;
}

export interface Comment {
  commentID: string;
  userID: string;
  user: User;
  postID: string;
  content: string;
  parentCommentID?: string;
  replies?: Comment[];
  createdAt: string;
  likeCount: number;
  isLiked?: boolean;
}

export interface Notification {
  notificationID: string;
  userID: string;
  type: 'like' | 'comment' | 'follow' | 'match' | 'message' | 'share';
  title: string;
  message: string;
  actionUserID: string;
  actionUser: User;
  contentID?: string;
  isRead: boolean;
  createdAt: string;
}

export interface CompatibilityScore {
  userID: string;
  targetUserID: string;
  musicCompatibility: number;
  contentCompatibility: number;
  locationCompatibility: number;
  overallScore: number;
  calculatedAt: string;
}