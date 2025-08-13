import { useState, useEffect } from 'react';
import { db, User, Post, Comment, Like } from '@/lib/database';

// Custom hooks for database operations
export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const allUsers = await db.getAllUsers();
      setUsers(allUsers);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const createUser = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newUser = await db.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user');
      throw err;
    }
  };

  const getUserById = async (id: string) => {
    return await db.getUserById(id);
  };

  const getUserByEmail = async (email: string) => {
    return await db.getUserByEmail(email);
  };

  return {
    users,
    loading,
    error,
    createUser,
    getUserById,
    getUserByEmail,
    refetch: loadUsers
  };
};

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const allPosts = await db.getAllPosts();
      setPosts(allPosts);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const createPost = async (postData: Omit<Post, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newPost = await db.createPost(postData);
      setPosts(prev => [newPost, ...prev]);
      return newPost;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post');
      throw err;
    }
  };

  const getPostById = async (id: string) => {
    return await db.getPostById(id);
  };

  const getPostsByCategory = async (category: string) => {
    return await db.getPostsByCategory(category);
  };

  const getPostsByUserId = async (userId: string) => {
    return await db.getPostsByUserId(userId);
  };

  const likePost = async (userId: string, postId: string) => {
    try {
      const hasLiked = await db.hasUserLikedPost(userId, postId);
      if (hasLiked) {
        await db.removeLike(userId, postId);
      } else {
        await db.createLike({ user_id: userId, post_id: postId });
      }
      await loadPosts(); // Refresh posts to get updated like counts
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle like');
    }
  };

  return {
    posts,
    loading,
    error,
    createPost,
    getPostById,
    getPostsByCategory,
    getPostsByUserId,
    likePost,
    refetch: loadPosts
  };
};

export const useComments = (postId: string) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadComments = async () => {
    try {
      setLoading(true);
      const postComments = await db.getCommentsByPostId(postId);
      setComments(postComments);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      loadComments();
    }
  }, [postId]);

  const createComment = async (commentData: Omit<Comment, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newComment = await db.createComment(commentData);
      setComments(prev => [...prev, newComment]);
      return newComment;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create comment');
      throw err;
    }
  };

  return {
    comments,
    loading,
    error,
    createComment,
    refetch: loadComments
  };
};

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUserId = localStorage.getItem('current_user_id');
    if (storedUserId) {
      db.getUserById(storedUserId).then(user => {
        setCurrentUser(user);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string) => {
    const user = await db.getUserByEmail(email);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('current_user_id', user.id);
      return user;
    }
    throw new Error('User not found');
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('current_user_id');
  };

  const register = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
    const newUser = await db.createUser(userData);
    setCurrentUser(newUser);
    localStorage.setItem('current_user_id', newUser.id);
    return newUser;
  };

  return {
    currentUser,
    loading,
    login,
    logout,
    register,
    isAuthenticated: !!currentUser
  };
};