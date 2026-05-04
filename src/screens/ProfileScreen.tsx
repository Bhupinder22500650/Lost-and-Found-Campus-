import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { User } from '../storage';
import { LogOut, Settings, HelpCircle, Bell } from 'lucide-react-native';
import { styles } from '../styles';

export function ProfileScreen({ user, onLogout }: { user: User; onLogout: () => void }) {
  return (
    <View style={styles.container}>
      <View style={[styles.header, { justifyContent: 'space-between' }]}>
        <Text style={[styles.headerTitle, { marginLeft: 0 }]}>Profile</Text>
        <TouchableOpacity onPress={onLogout} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <LogOut size={18} color="#ef4444" />
          <Text style={{ color: '#ef4444', fontWeight: '700', marginLeft: 6 }}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={{ alignItems: 'center', padding: 30 }}>
        <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#e0f2fe', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{ fontSize: 40, color: '#0ea5e9', fontWeight: '800' }}>{user.displayName[0].toUpperCase()}</Text>
        </View>
        <Text style={{ fontSize: 26, fontWeight: '800', color: '#1e293b' }}>{user.displayName}</Text>
        <Text style={{ fontSize: 16, color: '#64748b', marginTop: 4 }}>{user.email}</Text>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 20, borderRadius: 16, marginBottom: 12 }}>
          <Settings color="#64748b" size={20} />
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e293b', marginLeft: 16 }}>Account Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 20, borderRadius: 16, marginBottom: 12 }}>
          <Bell color="#64748b" size={20} />
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e293b', marginLeft: 16 }}>Notification Preferences</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 20, borderRadius: 16 }}>
          <HelpCircle color="#64748b" size={20} />
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e293b', marginLeft: 16 }}>Help & Support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
