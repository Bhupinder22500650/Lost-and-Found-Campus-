import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { User, Post, getPosts, savePosts } from '../storage';
import { CheckCircle2, Trash2, MapPin } from 'lucide-react-native';
import { styles } from '../styles';

export function MyPostsScreen({ user, onPostClick }: { user: User; onPostClick: (post: Post) => void }) {
  const [myPosts, setMyPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadMyPosts();
  }, [user.id]);

  const loadMyPosts = async () => {
    const allPosts = await getPosts();
    setMyPosts(allPosts.filter(p => p.userId === user.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleResolve = async (id: string) => {
    const allPosts = await getPosts();
    const updatedPosts = allPosts.map(p => p.id === id ? { ...p, status: 'RESOLVED' as const } : p);
    await savePosts(updatedPosts);
    loadMyPosts();
    Alert.alert('Resolved', 'Item marked as resolved!');
  };

  const handleDelete = async (id: string) => {
    Alert.alert('Delete Post', 'Are you sure you want to delete this post?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        const allPosts = await getPosts();
        const newPosts = allPosts.filter(p => p.id !== id);
        await savePosts(newPosts);
        loadMyPosts();
      }}
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Posts</Text>
      </View>

      <FlatList
        data={myPosts}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { flexDirection: 'column' }, item.status === 'RESOLVED' && { opacity: 0.6 }]} onPress={() => onPostClick(item)}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={styles.cardTitle}>{item.itemName}</Text>
              <View style={[styles.statusPill, item.status === 'ACTIVE' ? { backgroundColor: '#fef2f2' } : { backgroundColor: '#f0fdf4' }]}>
                <Text style={[styles.statusPillText, item.status === 'ACTIVE' ? { color: '#ef4444' } : { color: '#22c55e' }]}>
                  {item.status === 'ACTIVE' ? 'STILL MISSING' : 'RESOLVED'}
                </Text>
              </View>
            </View>
            
            <View style={styles.cardRow}>
              <MapPin size={12} color="#94a3b8" />
              <Text style={styles.cardMeta}>{item.location}</Text>
              <Text style={styles.cardMeta}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            
            <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 16, marginTop: 4 }}>
              {item.status !== 'RESOLVED' && (
                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginRight: 24 }} onPress={() => handleResolve(item.id)}>
                  <CheckCircle2 size={16} color="#0ea5e9" />
                  <Text style={{ color: '#0ea5e9', fontWeight: '700', marginLeft: 6, fontSize: 14 }}>Mark Resolved</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => handleDelete(item.id)}>
                <Trash2 size={16} color="#ef4444" />
                <Text style={{ color: '#ef4444', fontWeight: '700', marginLeft: 6, fontSize: 14 }}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Text style={{ color: '#94a3b8' }}>You haven't posted anything yet.</Text>
          </View>
        }
      />
    </View>
  );
}
