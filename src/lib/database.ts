// Local Database Implementation using localStorage with TypeScript support

export interface DatabaseRecord {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface User extends DatabaseRecord {
  email: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  bio?: string;
}

export interface Post extends DatabaseRecord {
  user_id: string;
  title: string;
  content: string;
  image_url?: string;
  likes: number;
  comments_count: number;
  category: string;
}

export interface Comment extends DatabaseRecord {
  post_id: string;
  user_id: string;
  content: string;
  likes: number;
}

export interface Like extends DatabaseRecord {
  user_id: string;
  post_id?: string;
  comment_id?: string;
}

class LocalDatabase {
  private getStorageKey(table: string): string {
    return `shadcn_db_${table}`;
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  // Generic CRUD operations
  async create<T extends DatabaseRecord>(table: string, data: Omit<T, 'id' | 'created_at' | 'updated_at'>): Promise<T> {
    const records = this.getAll<T>(table);
    const timestamp = this.getCurrentTimestamp();
    
    const newRecord = {
      ...data,
      id: this.generateId(),
      created_at: timestamp,
      updated_at: timestamp,
    } as T;

    records.push(newRecord);
    localStorage.setItem(this.getStorageKey(table), JSON.stringify(records));
    
    return newRecord;
  }

  getAll<T extends DatabaseRecord>(table: string): T[] {
    const data = localStorage.getItem(this.getStorageKey(table));
    return data ? JSON.parse(data) : [];
  }

  async findById<T extends DatabaseRecord>(table: string, id: string): Promise<T | null> {
    const records = this.getAll<T>(table);
    return records.find(record => record.id === id) || null;
  }

  async findBy<T extends DatabaseRecord>(table: string, criteria: Partial<T>): Promise<T[]> {
    const records = this.getAll<T>(table);
    return records.filter(record => {
      return Object.entries(criteria).every(([key, value]) => 
        record[key as keyof T] === value
      );
    });
  }

  async update<T extends DatabaseRecord>(table: string, id: string, updates: Partial<Omit<T, 'id' | 'created_at'>>): Promise<T | null> {
    const records = this.getAll<T>(table);
    const index = records.findIndex(record => record.id === id);
    
    if (index === -1) return null;

    records[index] = {
      ...records[index],
      ...updates,
      updated_at: this.getCurrentTimestamp(),
    };

    localStorage.setItem(this.getStorageKey(table), JSON.stringify(records));
    return records[index];
  }

  async delete(table: string, id: string): Promise<boolean> {
    const records = this.getAll(table);
    const filteredRecords = records.filter(record => record.id !== id);
    
    if (records.length === filteredRecords.length) return false;

    localStorage.setItem(this.getStorageKey(table), JSON.stringify(filteredRecords));
    return true;
  }

  // Specific methods for each entity
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    return this.create<User>('users', userData);
  }

  async getUserById(id: string): Promise<User | null> {
    return this.findById<User>('users', id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const users = await this.findBy<User>('users', { email });
    return users[0] || null;
  }

  async getAllUsers(): Promise<User[]> {
    return this.getAll<User>('users');
  }

  async createPost(postData: Omit<Post, 'id' | 'created_at' | 'updated_at'>): Promise<Post> {
    return this.create<Post>('posts', postData);
  }

  async getPostById(id: string): Promise<Post | null> {
    return this.findById<Post>('posts', id);
  }

  async getPostsByUserId(userId: string): Promise<Post[]> {
    return this.findBy<Post>('posts', { user_id: userId });
  }

  async getPostsByCategory(category: string): Promise<Post[]> {
    return this.findBy<Post>('posts', { category });
  }

  async getAllPosts(): Promise<Post[]> {
    return this.getAll<Post>('posts').sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  async createComment(commentData: Omit<Comment, 'id' | 'created_at' | 'updated_at'>): Promise<Comment> {
    const comment = await this.create<Comment>('comments', commentData);
    
    // Update post comments count
    const post = await this.getPostById(commentData.post_id);
    if (post) {
      await this.update<Post>('posts', post.id, { 
        comments_count: post.comments_count + 1 
      });
    }
    
    return comment;
  }

  async getCommentsByPostId(postId: string): Promise<Comment[]> {
    return this.findBy<Comment>('comments', { post_id: postId });
  }

  async createLike(likeData: Omit<Like, 'id' | 'created_at' | 'updated_at'>): Promise<Like> {
    const like = await this.create<Like>('likes', likeData);
    
    // Update post likes count if it's a post like
    if (likeData.post_id) {
      const post = await this.getPostById(likeData.post_id);
      if (post) {
        await this.update<Post>('posts', post.id, { 
          likes: post.likes + 1 
        });
      }
    }
    
    return like;
  }

  async removeLike(userId: string, postId?: string, commentId?: string): Promise<boolean> {
    const likes = this.getAll<Like>('likes');
    const likeIndex = likes.findIndex(like => 
      like.user_id === userId && 
      (postId ? like.post_id === postId : like.comment_id === commentId)
    );
    
    if (likeIndex === -1) return false;
    
    const filteredLikes = likes.filter((_, index) => index !== likeIndex);
    localStorage.setItem(this.getStorageKey('likes'), JSON.stringify(filteredLikes));
    
    // Update post likes count if it's a post like
    if (postId) {
      const post = await this.getPostById(postId);
      if (post) {
        await this.update<Post>('posts', post.id, { 
          likes: Math.max(0, post.likes - 1) 
        });
      }
    }
    
    return true;
  }

  async hasUserLikedPost(userId: string, postId: string): Promise<boolean> {
    const likes = await this.findBy<Like>('likes', { user_id: userId, post_id: postId });
    return likes.length > 0;
  }

  // Data seeding for demo purposes
  async seedDatabase(): Promise<void> {
    const existingUsers = this.getAll<User>('users');
    if (existingUsers.length > 0) return; // Already seeded

    // Create demo users
    const user1 = await this.createUser({
      email: 'john@example.com',
      username: 'johndoe',
      full_name: 'John Doe',
      bio: 'Music enthusiast and content creator'
    });

    const user2 = await this.createUser({
      email: 'jane@example.com',
      username: 'janesmith',
      full_name: 'Jane Smith',
      bio: 'Artist and photographer'
    });

    const user3 = await this.createUser({
      email: 'mike@example.com',
      username: 'mikejohnson',
      full_name: 'Mike Johnson',
      bio: 'Tech blogger and developer'
    });

    // Create demo posts
    const post1 = await this.createPost({
      user_id: user1.id,
      title: 'Amazing Sunset Photography',
      content: 'Captured this beautiful sunset during my recent trip to the mountains. The colors were absolutely breathtaking!',
      category: 'Photography',
      likes: 42,
      comments_count: 8,
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'
    });

    const post2 = await this.createPost({
      user_id: user2.id,
      title: 'New Music Release: Midnight Dreams',
      content: 'Just dropped my latest single "Midnight Dreams"! This track has been months in the making and I\'m so excited to share it with you all.',
      category: 'Music',
      likes: 128,
      comments_count: 15,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    });

    const post3 = await this.createPost({
      user_id: user3.id,
      title: 'Building Modern Web Apps with React',
      content: 'A comprehensive guide to building scalable React applications in 2024. Learn about the latest best practices and tools.',
      category: 'Technology',
      likes: 89,
      comments_count: 12
    });

    // Create demo comments
    await this.createComment({
      post_id: post1.id,
      user_id: user2.id,
      content: 'Absolutely stunning! What camera did you use for this shot?',
      likes: 5
    });

    await this.createComment({
      post_id: post2.id,
      user_id: user1.id,
      content: 'Love this track! Can\'t wait to hear more from your upcoming album.',
      likes: 8
    });

    console.log('Database seeded with demo data!');
  }

  // Clear all data
  clearAll(): void {
    const tables = ['users', 'posts', 'comments', 'likes'];
    tables.forEach(table => {
      localStorage.removeItem(this.getStorageKey(table));
    });
  }
}

export const db = new LocalDatabase();

// Initialize and seed database on first load
export const initializeDatabase = async () => {
  try {
    await db.seedDatabase();
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};