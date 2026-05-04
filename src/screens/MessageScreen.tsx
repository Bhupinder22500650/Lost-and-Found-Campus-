import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { User, Post, Message, getMessages, addMessage } from '../storage';
import { ArrowLeft, Send } from 'lucide-react-native';
import { styles } from '../styles';

export function MessageScreen({ post, user, onBack }: { post: Post, user: User, onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000); // Polling for demo
    return () => clearInterval(interval);
  }, [post.id]);

  const loadMessages = async () => {
    const allMsgs = await getMessages();
    setMessages(allMsgs.filter(m => m.postId === post.id));
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;
    
    const newMsg: Message = {
      id: Math.random().toString(36).substring(7),
      postId: post.id,
      senderId: user.id,
      senderName: user.displayName,
      receiverId: post.userId,
      text: inputText.trim(),
      createdAt: new Date().toISOString(),
    };

    await addMessage(newMsg);
    setInputText('');
    loadMessages();
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.senderId === user.id;
    return (
      <View style={isMe ? styles.chatBubbleSelf : styles.chatBubbleOther}>
        {!isMe && <Text style={{fontSize: 10, color: '#94a3b8', marginBottom: 2}}>{item.senderName}</Text>}
        <Text style={isMe ? styles.chatTextSelf : styles.chatTextOther}>{item.text}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <ArrowLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{post.itemName}</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        inverted={false} // For a real chat you'd usually invert, but let's keep it simple
        ListEmptyComponent={
          <View style={{alignItems: 'center', marginTop: 40}}>
            <Text style={{color: '#94a3b8'}}>No messages yet. Say hello!</Text>
          </View>
        }
      />

      <View style={styles.msgInputRow}>
        <TextInput 
          style={styles.msgInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          placeholderTextColor="#94a3b8"
          multiline
        />
        <TouchableOpacity style={styles.msgSendBtn} onPress={handleSend}>
          <Send color="#ffffff" size={16} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
