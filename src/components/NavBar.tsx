import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Home, ClipboardList, Bell, User as UserIcon, Plus } from 'lucide-react-native';
import { styles } from '../styles';
import { ScreenType } from '../../App';

export function NavBar({ currentScreen, onNavigate }: { currentScreen: ScreenType, onNavigate: (screen: ScreenType) => void }) {
  return (
    <View style={styles.navBar}>
      <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('FEED')}>
        <Home color={currentScreen === 'FEED' ? '#1d70f5' : '#94a3b8'} size={24} />
        <Text style={[styles.navText, currentScreen === 'FEED' && styles.navTextActive]}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('MY_POSTS')}>
        <ClipboardList color={currentScreen === 'MY_POSTS' ? '#1d70f5' : '#94a3b8'} size={24} />
        <Text style={[styles.navText, currentScreen === 'MY_POSTS' && styles.navTextActive]}>My Posts</Text>
      </TouchableOpacity>

      {/* Floating Action Button */}
      <View style={styles.fabWrap}>
        <TouchableOpacity style={styles.fab} onPress={() => onNavigate('NEW_POST')}>
          <Plus color="#ffffff" size={32} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('ALERTS')}>
        <Bell color={currentScreen === 'ALERTS' ? '#1d70f5' : '#94a3b8'} size={24} />
        <Text style={[styles.navText, currentScreen === 'ALERTS' && styles.navTextActive]}>Alerts</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('PROFILE')}>
        <UserIcon color={currentScreen === 'PROFILE' ? '#1d70f5' : '#94a3b8'} size={24} />
        <Text style={[styles.navText, currentScreen === 'PROFILE' && styles.navTextActive]}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}
