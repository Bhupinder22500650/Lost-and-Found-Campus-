import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
  id: string;
  email: string;
  studentId?: string;
  displayName: string;
  password?: string;
};

export type Post = {
  id: string;
  userId: string;
  type: 'LOST' | 'FOUND';
  itemName: string;
  category: string;
  location: string;
  dateLostOrFound: string;
  description: string;
  photoUrl: string | null;
  status: 'ACTIVE' | 'RESOLVED';
  createdAt: string;
};

export type Message = {
  id: string;
  postId: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  text: string;
  createdAt: string;
};

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
};

// Currently Logged In User
export const saveUser = async (user: User | null) => {
  if (user) {
    await AsyncStorage.setItem('@user', JSON.stringify(user));
  } else {
    await AsyncStorage.removeItem('@user');
  }
};

export const getUser = async (): Promise<User | null> => {
  const user = await AsyncStorage.getItem('@user');
  return user ? JSON.parse(user) : null;
};

// Registered Users Database
export const getRegisteredUsers = async (): Promise<User[]> => {
  const users = await AsyncStorage.getItem('@registered_users');
  return users ? JSON.parse(users) : [];
};

export const registerUser = async (user: User) => {
  const users = await getRegisteredUsers();
  users.push(user);
  await AsyncStorage.setItem('@registered_users', JSON.stringify(users));
};

// Posts
export const savePosts = async (posts: Post[]) => {
  await AsyncStorage.setItem('@campus_posts_v2', JSON.stringify(posts));
};

export const getPosts = async (): Promise<Post[]> => {
  const posts = await AsyncStorage.getItem('@campus_posts_v2');
  return posts ? JSON.parse(posts) : [];
};

export const addPost = async (post: Post) => {
  const posts = await getPosts();
  await savePosts([post, ...posts]);
};

// Messages
export const getMessages = async (): Promise<Message[]> => {
  const msgs = await AsyncStorage.getItem('@campus_messages_v2');
  return msgs ? JSON.parse(msgs) : [];
};

export const saveMessages = async (msgs: Message[]) => {
  await AsyncStorage.setItem('@campus_messages_v2', JSON.stringify(msgs));
};

export const addMessage = async (msg: Message) => {
  const msgs = await getMessages();
  await saveMessages([...msgs, msg]);
};

// Comments
export const getComments = async (): Promise<Comment[]> => {
  const comments = await AsyncStorage.getItem('@campus_comments_v2');
  return comments ? JSON.parse(comments) : [];
};

export const saveComments = async (comments: Comment[]) => {
  await AsyncStorage.setItem('@campus_comments_v2', JSON.stringify(comments));
};

export const addComment = async (comment: Comment) => {
  const comments = await getComments();
  await saveComments([...comments, comment]);
};

// Mock Data
export const seedMockData = async () => {
  // The app is now completely fresh. 
  // No mock data will be injected.
};
