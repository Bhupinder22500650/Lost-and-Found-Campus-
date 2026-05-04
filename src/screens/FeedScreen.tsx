import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, FlatList, StatusBar, Image } from 'react-native';
import { User, Post, getPosts, getRegisteredUsers } from '../storage';
import { MapPin, MessageCircle } from 'lucide-react-native';
import { styles } from '../styles';

export function FeedScreen({ user, onPostClick }: { user: User, onPostClick: (post: Post) => void }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [userMap, setUserMap] = useState<Record<string, User>>({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const allUsers = await getRegisteredUsers();
    const map: Record<string, User> = {};
    allUsers.forEach(u => map[u.id] = u);
    map[user.id] = user; // ensure current user is in the map
    setUserMap(map);

    const allPosts = await getPosts();
    
    // Filter out posts older than 30 days (expiration)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const activePosts = allPosts.filter(post => new Date(post.createdAt) >= thirtyDaysAgo);

    // Sort by newest first
    setPosts(activePosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString();
  };

  const getAuthorName = (userId: string) => {
    if (userMap[userId]) return userMap[userId].displayName;
    if (userId === 'admin') return 'Admin User';
    if (userId === 'admin2') return 'Campus Security';
    return 'Student';
  };

  return (
    <View style={[styles.container, { backgroundColor: '#f1f5f9' }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0ea5e9" />
      
      {/* Header */}
      <View style={[styles.homeHeader, { paddingBottom: 20 }]}>
        <Text style={styles.homeGreeting}>Campus Feed,</Text>
        <View style={styles.homeNameRow}>
          <Text style={styles.homeName}>WelTec Lost & Found</Text>
          <View style={styles.homeAvatar}>
            <Text style={styles.homeAvatarText}>{user.displayName.substring(0, 2).toUpperCase()}</Text>
          </View>
        </View>
      </View>

      {/* Feed List */}
      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => {
          const authorName = getAuthorName(item.userId);
          return (
            <View style={{ backgroundColor: '#ffffff', marginBottom: 16, borderBottomWidth: 1, borderColor: '#e2e8f0', borderTopWidth: 1 }}>
              {/* Post Header */}
              <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#e0f2fe', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                    <Text style={{ color: '#0ea5e9', fontWeight: '800', fontSize: 16 }}>{authorName[0].toUpperCase()}</Text>
                  </View>
                  <View>
                    <Text style={{ fontWeight: '700', color: '#1e293b', fontSize: 15 }}>{authorName}</Text>
                    <Text style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{formatTime(item.createdAt)}</Text>
                  </View>
                </View>
                <View style={[styles.statusPill, item.type === 'LOST' ? { backgroundColor: '#fef2f2' } : { backgroundColor: '#f0fdf4' }]}>
                  <Text style={[styles.statusPillText, item.type === 'LOST' ? { color: '#ef4444' } : { color: '#22c55e' }]}>
                    {item.type === 'LOST' ? 'LOST' : 'FOUND'}
                  </Text>
                </View>
              </View>

              {/* Post Image */}
              <TouchableOpacity onPress={() => onPostClick(item)} activeOpacity={0.9}>
                {item.photoUrl ? (
                  <Image source={{ uri: item.photoUrl }} style={{ width: '100%', height: 350, resizeMode: 'cover' }} />
                ) : (
                  <View style={{ width: '100%', height: 250, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{fontSize: 100}}>
                      {item.category === 'Electronics' ? '💻' : item.category === 'Stationery' ? '📓' : item.category === 'Wallet' ? '💼' : '📦'}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>

              {/* Post Footer */}
              <View style={{ padding: 16 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: '#1e293b', flex: 1 }}>{item.itemName}</Text>
                  {item.status === 'RESOLVED' && (
                    <View style={{ backgroundColor: '#22c55e', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                      <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>RESOLVED</Text>
                    </View>
                  )}
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                  <MapPin size={16} color="#ef4444" />
                  <Text style={{ fontSize: 14, color: '#64748b', marginLeft: 6, fontWeight: '600' }}>{item.location}</Text>
                </View>

                <Text style={{ fontSize: 15, color: '#334155', lineHeight: 22 }}>
                  <Text style={{ fontWeight: '700', color: '#1e293b' }}>{authorName} </Text>
                  {item.description}
                </Text>

                <TouchableOpacity 
                  style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => onPostClick(item)}
                >
                  <MessageCircle size={16} color="#94a3b8" />
                  <Text style={{ color: '#94a3b8', fontSize: 14, fontWeight: '600', marginLeft: 6 }}>View details & message...</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={{alignItems: 'center', marginTop: 60}}>
            <Text style={{color: '#94a3b8', fontSize: 16}}>No items reported yet.</Text>
          </View>
        }
      />
    </View>
  );
}
