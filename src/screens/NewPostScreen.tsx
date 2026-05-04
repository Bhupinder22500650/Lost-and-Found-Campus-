import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, Alert, Modal, StatusBar, Image } from 'react-native';
import { User, Post, addPost } from '../storage';
import { ArrowLeft, ChevronDown, Camera } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { CATEGORIES, LOCATIONS } from '../constants';
import { styles } from '../styles';

export function NewPostScreen({ user, onPosted, onBack }: { user: User; onPosted: () => void, onBack: () => void }) {
  const [type, setType] = useState<'LOST' | 'FOUND'>('LOST');
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  
  const [category, setCategory] = useState(CATEGORIES[3]); // Electronics
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  
  const [location, setLocation] = useState(LOCATIONS[0]); // Library
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setPhotoUrl(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!itemName.trim()) {
      Alert.alert('Missing Details', 'Please provide an item name.');
      return;
    }

    const newPost: Post = {
      id: Math.random().toString(36).substring(7),
      userId: user.id,
      type,
      itemName,
      description: description.trim() ? description.trim() : `Reported as ${type.toLowerCase()} today at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`,
      location,
      category,
      dateLostOrFound: new Date().toISOString(),
      photoUrl,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    };

    await addPost(newPost);
    Alert.alert('Success', 'Your report has been submitted!');
    onPosted();
  };

  const PickerModal = ({ visible, onClose, items, selected, onSelect, title }: any) => (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose}><Text style={styles.modalCloseText}>Done</Text></TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScroll}>
            {items.map((item: string) => (
              <TouchableOpacity key={item} style={[styles.modalItem, selected === item && styles.modalItemSelected]} onPress={() => { onSelect(item); onClose(); }}>
                <Text style={[styles.modalItemText, selected === item && styles.modalItemTextSelected]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <ArrowLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report {type === 'LOST' ? 'Lost' : 'Found'}</Text>
      </View>

      <ScrollView style={styles.formScroll} contentContainerStyle={styles.formPadding}>
        
        {/* Toggle */}
        <View style={[styles.filterContainer, { marginHorizontal: 0, marginTop: 0, marginBottom: 24 }]}>
          <TouchableOpacity style={[styles.filterBtn, type === 'LOST' && styles.filterBtnActive]} onPress={() => setType('LOST')}>
            <Text style={[styles.filterText, type === 'LOST' && styles.filterTextActive]}>Lost Items</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterBtn, type === 'FOUND' && styles.filterBtnActive]} onPress={() => setType('FOUND')}>
            <Text style={[styles.filterText, type === 'FOUND' && styles.filterTextActive]}>Found Items</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
          {photoUrl ? (
            <Image source={{ uri: photoUrl }} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
          ) : (
            <>
              <Camera color="#94a3b8" size={32} />
              <Text style={styles.photoBoxText}>Tap to add photo</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>{type === 'LOST' ? 'WHAT DID YOU LOSE?' : 'WHAT IS IT?'}</Text>
          <View style={styles.formInputWrap}>
            <TextInput style={styles.formInput} placeholder="e.g. MacBook Charger" value={itemName} onChangeText={setItemName} />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>ITEM CATEGORY</Text>
          <TouchableOpacity style={styles.formInputWrap} onPress={() => setShowCategoryPicker(true)}>
            <Text style={styles.formInput}>{category}</Text>
            <ChevronDown color="#94a3b8" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>{type === 'LOST' ? 'LAST KNOWN LOCATION' : 'FOUND LOCATION'}</Text>
          <TouchableOpacity style={styles.formInputWrap} onPress={() => setShowLocationPicker(true)}>
            <Text style={styles.formInput}>{location}</Text>
            <ChevronDown color="#94a3b8" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>DESCRIPTION & DETAILS</Text>
          <View style={[styles.formInputWrap, { height: 100, alignItems: 'flex-start', paddingTop: 12 }]}>
            <TextInput 
              style={[styles.formInput, { height: '100%' }]} 
              placeholder="Provide more details, unique features, or contact instructions..." 
              value={description} 
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handlePost}>
          <Text style={styles.submitBtnText}>Submit Report</Text>
        </TouchableOpacity>

      </ScrollView>

      <PickerModal visible={showCategoryPicker} onClose={() => setShowCategoryPicker(false)} items={CATEGORIES} selected={category} onSelect={setCategory} title="Select Category" />
      <PickerModal visible={showLocationPicker} onClose={() => setShowLocationPicker(false)} items={LOCATIONS} selected={location} onSelect={setLocation} title="Select Location" />
    </View>
  );
}
