import React, { useEffect, useState } from 'react';
import { View, Text, StatusBar, FlatList, TouchableOpacity, Image } from 'react-native';
import { Bell, MapPin } from 'lucide-react-native';
import { styles } from '../styles';
import { User, Post, getPosts } from '../storage';

export function AlertsScreen({ user, onPostClick }: { user: User, onPostClick: (post: Post) => void }) {
  const [matches, setMatches] = useState<Post[]>([]);

  useEffect(() => {
    const fetchMatches = async () => {
      const allPosts = await getPosts();
      
      const myPosts = allPosts.filter(p => p.userId === user.id && p.status === 'ACTIVE');
      const otherPosts = allPosts.filter(p => p.userId !== user.id && p.status === 'ACTIVE');

      const possibleMatches: Post[] = [];

      for (const myPost of myPosts) {
        const matchesForPost = otherPosts.filter(p => 
          p.type !== myPost.type && // LOST vs FOUND
          p.category === myPost.category
        );
        
        matchesForPost.forEach(match => {
          if (!possibleMatches.find(p => p.id === match.id)) {
            possibleMatches.push(match);
          }
        });
      }

      setMatches(possibleMatches.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    };

    fetchMatches();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: '#f1f5f9' }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {matches.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: '#e2e8f0', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
            <Bell size={32} color="#94a3b8" />
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#1e293b', marginBottom: 8 }}>No new alerts</Text>
          <Text style={{ fontSize: 14, color: '#64748b', textAlign: 'center', marginHorizontal: 40 }}>You're all caught up! We'll notify you when someone posts a possible match for your items.</Text>
        </View>
      ) : (
        <FlatList
          data={matches}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2 }}
              onPress={() => onPostClick(item)}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#0ea5e9', marginRight: 8 }} />
                <Text style={{ fontWeight: '700', color: '#1e293b', flex: 1 }}>Possible Match Found!</Text>
                <Text style={{ fontSize: 12, color: '#94a3b8' }}>
                  {new Date(item.createdAt).toLocaleDateString()}
                </Text>
              </View>
              
              <Text style={{ fontSize: 14, color: '#475569', marginBottom: 12 }}>
                A {item.type === 'LOST' ? 'lost' : 'found'} item matching your category ({item.category}) was recently posted.
              </Text>
              
              <View style={{ flexDirection: 'row', backgroundColor: '#f8fafc', padding: 12, borderRadius: 8 }}>
                {item.photoUrl ? (
                  <Image source={{ uri: item.photoUrl }} style={{ width: 50, height: 50, borderRadius: 8, marginRight: 12 }} />
                ) : (
                  <View style={{ width: 50, height: 50, borderRadius: 8, backgroundColor: '#e2e8f0', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                    <Text style={{ fontSize: 24 }}>{item.category === 'Electronics' ? '💻' : item.category === 'Stationery' ? '📓' : item.category === 'Wallet' ? '💼' : '📦'}</Text>
                  </View>
                )}
                <View style={{ flex: 1, justifyContent: 'center' }}>
                  <Text style={{ fontWeight: '600', color: '#1e293b', fontSize: 15 }} numberOfLines={1}>{item.itemName}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <MapPin size={12} color="#64748b" />
                    <Text style={{ fontSize: 12, color: '#64748b', marginLeft: 4 }} numberOfLines={1}>{item.location}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
