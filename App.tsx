import React, { useEffect, useState } from 'react';
import { View, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { User, getUser, saveUser, seedMockData, Post } from './src/storage';
import { styles } from './src/styles';

import { AuthScreen } from './src/screens/AuthScreen';
import { FeedScreen } from './src/screens/FeedScreen';
import { NewPostScreen } from './src/screens/NewPostScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { MyPostsScreen } from './src/screens/MyPostsScreen';
import { AlertsScreen } from './src/screens/AlertsScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { MessageScreen } from './src/screens/MessageScreen';
import { NavBar } from './src/components/NavBar';

export type ScreenType = 'FEED' | 'MY_POSTS' | 'ALERTS' | 'PROFILE' | 'NEW_POST' | 'DETAIL' | 'MESSAGE';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('FEED');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    const init = async () => {
      await seedMockData();
      const storedUser = await getUser();
      if (storedUser) setUser(storedUser);
      setLoading(false);
    };
    init();
  }, []);

  if (loading) return null;

  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  const navigateTo = (screen: ScreenType, post?: Post) => {
    if (post) setSelectedPost(post);
    setCurrentScreen(screen);
  };

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        {currentScreen === 'FEED' && <FeedScreen user={user} onPostClick={(post) => navigateTo('DETAIL', post)} />}
        {currentScreen === 'MY_POSTS' && <MyPostsScreen user={user} onPostClick={(post) => navigateTo('DETAIL', post)} />}
        {currentScreen === 'ALERTS' && <AlertsScreen user={user} onPostClick={(post) => navigateTo('DETAIL', post)} />}
        {currentScreen === 'PROFILE' && <ProfileScreen user={user} onLogout={() => { saveUser(null); setUser(null); }} />}
        {currentScreen === 'NEW_POST' && <NewPostScreen user={user} onPosted={() => navigateTo('FEED')} onBack={() => navigateTo('FEED')} />}
        {currentScreen === 'DETAIL' && selectedPost && <DetailScreen post={selectedPost} user={user} onBack={() => navigateTo('FEED')} onMessage={() => navigateTo('MESSAGE', selectedPost)} />}
        {currentScreen === 'MESSAGE' && selectedPost && <MessageScreen post={selectedPost} user={user} onBack={() => navigateTo('DETAIL', selectedPost)} />}
      </View>
      
      {/* Hide NavBar on forms and detail pages for cleaner UI */}
      {!['NEW_POST', 'DETAIL', 'MESSAGE'].includes(currentScreen) && (
        <NavBar currentScreen={currentScreen} onNavigate={navigateTo} />
      )}
    </View>
  );
}
