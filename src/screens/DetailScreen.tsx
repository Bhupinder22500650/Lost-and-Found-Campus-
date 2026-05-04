import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StatusBar, Image, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { User, Post, Comment, getComments, addComment } from '../storage';
import { ArrowLeft, MoreVertical, MapPin, CheckCircle2, MessageCircle, Send } from 'lucide-react-native';
import { styles } from '../styles';

export function DetailScreen({ post, user, onBack, onMessage }: { post: Post, user: User, onBack: () => void, onMessage: () => void }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    loadComments();
  }, [post.id]);

  const loadComments = async () => {
    const allComments = await getComments();
    setComments(allComments.filter(c => c.postId === post.id));
  };

  const handleSendComment = async () => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: Math.random().toString(36).substring(7),
      postId: post.id,
      authorId: user.id,
      authorName: user.displayName,
      text: commentText.trim(),
      createdAt: new Date().toISOString(),
    };
    await addComment(newComment);
    setCommentText('');
    loadComments();
  };

  const getIconForCategory = () => {
    if (post.category === 'Wallet') return '💼';
    if (post.category === 'Electronics') return '💻';
    if (post.category === 'Stationery') return '📓';
    return '📦';
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />
      
      {/* Top Image Section */}
      <View style={[styles.detailImgWrap, { flex: 0.4 }]}>
        <View style={styles.detailTopNav}>
          <TouchableOpacity style={styles.detailNavCircle} onPress={onBack}>
            <ArrowLeft size={20} color="#1e293b" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.detailNavCircle}>
            <MoreVertical size={20} color="#1e293b" />
          </TouchableOpacity>
        </View>

        {post.photoUrl ? (
          <Image source={{ uri: post.photoUrl }} style={styles.detailImg} />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{fontSize: 80}}>{getIconForCategory()}</Text>
          </View>
        )}
      </View>

      {/* Bottom Sheet Section */}
      <View style={[styles.detailSheet, { flex: 0.6, position: 'relative', marginTop: -20 }]}>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
          <View style={styles.detailHandle} />
          <Text style={styles.detailTitle}>{post.itemName}</Text>
          <Text style={styles.detailDesc}>{post.description}</Text>

          <View style={styles.detailStatusCard}>
            <View style={styles.detailStatusIcon}>
              <CheckCircle2 color="#22c55e" size={24} />
            </View>
            <View>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#22c55e', letterSpacing: 1, marginBottom: 2 }}>STATUS: SECURE</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1e293b' }}>Awaiting pickup</Text>
            </View>
          </View>

          <View style={styles.detailLocCard}>
            <View style={styles.detailStatusIcon}>
              <MapPin color="#ef4444" size={24} />
            </View>
            <View>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#94a3b8', letterSpacing: 1, marginBottom: 2 }}>LOCATION</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1e293b' }}>{post.location}</Text>
            </View>
          </View>

          {post.userId !== user.id && (
            <TouchableOpacity style={[styles.msgBtn, { marginBottom: 24 }]} onPress={onMessage}>
              <MessageCircle color="#ffffff" size={20} />
              <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: '700', marginLeft: 10 }}>
                {post.type === 'LOST' ? 'Message Owner' : 'Message Finder'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Public Comments Section */}
          <View style={{ borderTopWidth: 1, borderColor: '#f1f5f9', paddingTop: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1e293b', marginBottom: 16 }}>Public Comments</Text>
            {comments.map(c => (
              <View key={c.id} style={{ marginBottom: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={{ fontWeight: '700', color: '#1e293b', marginRight: 8 }}>{c.authorName}</Text>
                  <Text style={{ fontSize: 10, color: '#94a3b8' }}>
                    {new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
                <Text style={{ color: '#475569', fontSize: 15 }}>{c.text}</Text>
              </View>
            ))}
            {comments.length === 0 && (
              <Text style={{ color: '#94a3b8', fontStyle: 'italic' }}>No comments yet. Be the first to comment!</Text>
            )}
          </View>
        </ScrollView>

        {/* Comment Input */}
        <View style={{ flexDirection: 'row', paddingVertical: 12, borderTopWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#fff', alignItems: 'center' }}>
          <TextInput 
            style={{ flex: 1, backgroundColor: '#f1f5f9', borderRadius: 24, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12, fontSize: 16, marginRight: 12, minHeight: 48 }}
            placeholder="Write a public comment..."
            value={commentText}
            onChangeText={setCommentText}
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#0ea5e9', justifyContent: 'center', alignItems: 'center' }} onPress={handleSendComment}>
            <Send color="#fff" size={16} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
