import { View, StyleSheet, Pressable, useWindowDimensions, FlatList, StatusBar } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADII } from '../theme';
import ProfileCard from '../components/ProfileCard';

// Veri Seti (4 Kişi - İngilizce Bio)
const PROFILES = [
  {
    id: '1',
    name: 'Beril Güngör',
    role: 'Computer Engineer',
    bio: 'Full-stack developer, coffee enthusiast and traveler. Loves exploring new technologies and building scalable applications.',
  },
  {
    id: '2',
    name: 'Miray Mutlu',
    role: 'Computer Engineer',
    bio: 'AI enthusiast, data scientist and bookworm. Enjoys data analysis with Python and R, and exploring machine learning models.',
  },
  {
    id: '3',
    name: 'Taha Yılmaz',
    role: 'Computer Engineer',
    bio: 'Mobile app development specialist, gamer and musician. Passionate about creating seamless user experiences with React Native and Swift.',
  },
  {
    id: '4',
    name: 'Göktuğ Varan',
    role: 'Computer Engineer',
    bio: 'Cybersecurity analyst, open source volunteer and photographer. Dedicated to network security and ethical hacking.',
  },
];

export default function ProfileScreen() {
  const [theme, setTheme] = useState('light');
  const currentTheme = COLORS[theme];
  
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 500;

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.bg }]}>
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />

      {/* Theme Toggle Button */}
      <Pressable onPress={toggleTheme} style={styles.themeToggle}>
        <Ionicons 
          name={theme === 'light' ? 'moon' : 'sunny'} 
          size={28} 
          color={currentTheme.text} 
        />
      </Pressable>

      <FlatList
        data={PROFILES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProfileCard 
            name={item.name}
            role={item.role}
            bio={item.bio}
            currentTheme={currentTheme}
            isLargeScreen={isLargeScreen}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  themeToggle: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 20,
  },
  listContent: {
    paddingTop: 100,
    paddingBottom: SPACING.xl,
    width: '100%',
  },
});