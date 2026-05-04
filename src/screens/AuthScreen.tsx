import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { User, saveUser, getRegisteredUsers, registerUser } from '../storage';
import { User as UserIcon, Lock, Mail, BadgeInfo } from 'lucide-react-native';
import { styles } from '../styles';

export function AuthScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async () => {
    if (isSignUp) {
      if (!name || !studentId || !email || !password) {
        Alert.alert('Missing Info', 'Please fill in all fields to sign up.');
        return;
      }
      
      if (!email.toLowerCase().includes('weltec.ac.nz')) {
        Alert.alert('Invalid Email', 'Please use your WelTec student email to register.');
        return;
      }
      
      const registeredUsers = await getRegisteredUsers();
      if (registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        Alert.alert('Error', 'An account with this email already exists.');
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substring(7),
        displayName: name,
        studentId,
        email: email.toLowerCase(),
        password,
      };

      await registerUser(newUser);
      await saveUser(newUser);
      onLogin(newUser);
    } else {
      if (!email || !password) {
        Alert.alert('Missing Info', 'Please enter your email and password.');
        return;
      }

      const registeredUsers = await getRegisteredUsers();
      const user = registeredUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (user) {
        await saveUser(user);
        onLogin(user);
      } else {
        Alert.alert('Error', 'Invalid email or password.');
      }
    }
  };

  return (
    <View style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.authContainer}>
        <View style={[styles.authLogoBox, { marginTop: isSignUp ? 40 : 0 }]}>
          <Text style={{fontSize: 48}}>📦</Text>
        </View>
        
        <Text style={styles.authTitle}>WelTec{'\n'}Lost & Found</Text>
        <Text style={styles.authSubtitle}>{isSignUp ? 'Create your student account.' : 'Your campus. Recovered.'}</Text>

        {isSignUp && (
          <>
            <View style={styles.authInputWrap}>
              <UserIcon color="#94a3b8" size={24} style={{ marginRight: 12 }} />
              <TextInput 
                style={styles.authInput} 
                placeholder="Full Name" 
                value={name} 
                onChangeText={setName} 
                placeholderTextColor="#94a3b8" 
              />
            </View>

            <View style={styles.authInputWrap}>
              <BadgeInfo color="#94a3b8" size={24} style={{ marginRight: 12 }} />
              <TextInput 
                style={styles.authInput} 
                placeholder="Student ID (Roll Number)" 
                value={studentId} 
                onChangeText={setStudentId} 
                placeholderTextColor="#94a3b8" 
              />
            </View>
          </>
        )}

        <View style={styles.authInputWrap}>
          <Mail color="#94a3b8" size={24} style={{ marginRight: 12 }} />
          <TextInput 
            style={styles.authInput} 
            placeholder="College Email ID" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none" 
            keyboardType="email-address"
            placeholderTextColor="#94a3b8" 
          />
        </View>

        <View style={styles.authInputWrap}>
          <Lock color="#94a3b8" size={24} style={{ marginRight: 12 }} />
          <TextInput 
            style={styles.authInput} 
            placeholder="Password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
            placeholderTextColor="#94a3b8" 
          />
        </View>

        {!isSignUp && (
          <TouchableOpacity>
            <Text style={styles.authForgot}>Forgot Password?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.authBtn} onPress={handleAuth}>
          <Text style={styles.authBtnText}>{isSignUp ? 'Sign Up' : 'Secure Login'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)} style={{ marginTop: 24, alignSelf: 'center' }}>
          <Text style={{ color: '#64748b', fontSize: 14 }}>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <Text style={{ color: '#0ea5e9', fontWeight: '700' }}>{isSignUp ? "Login" : "Sign Up"}</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}
