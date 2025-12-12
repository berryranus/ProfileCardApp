import { View, Text, StyleSheet, Pressable, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, RADII, FONTS } from '../theme';

// Android için LayoutAnimation ayarı
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

export default function ProfileCard({ name, role, bio, currentTheme, isLargeScreen }) {
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const handleLike = () => {
    setLiked(!liked);
    // İsim bilgisiyle beraber log atıyoruz
    console.log(`Profile Liked: ${name}`);
  };

  const handleFollow = () => {
    const newFollowingState = !following;
    setFollowing(newFollowingState);
    // Takip edildi veya bırakıldı bilgisini isimle yazdırıyoruz
    if (newFollowingState) {
      console.log(`Followed: ${name}`);
    } else {
      console.log(`Unfollowed: ${name}`);
    }
  };

  return (
    <View style={[
      styles.card,
      { 
        backgroundColor: currentTheme.card,
        width: isLargeScreen ? '60%' : '90%',
        padding: isLargeScreen ? SPACING.xl : SPACING.lg,
        shadowColor: currentTheme.cardShadow,
      }
    ]}>
      {/* Profil İkonu */}
      <Ionicons 
        name="person-circle-outline" 
        size={isLargeScreen ? 100 : 80} 
        color={currentTheme.text} 
      />
      
      {/* İsim ve Rol */}
      <Text style={[styles.name, { color: currentTheme.text }]}>
        {name}
      </Text>
      <Text style={[styles.role, { color: currentTheme.text }]}>
        {role}
      </Text>

      {/* Butonlar */}
      <View style={styles.buttonContainer}>
        {/* Like Butonu */}
        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? '#e63946' : (liked ? '#e63946' : '#ff6b6b') }
          ]}
          onPress={handleLike}
        >
            <Ionicons name={liked ? "heart" : "heart-outline"} size={20} color="#fff" />
            <Text style={styles.buttonText}>{liked ? "Liked" : "Like"}</Text>
        </Pressable>

        {/* Follow Butonu */}
        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? '#457b9d' : (following ? '#1d3557' : '#457b9d'), marginLeft: SPACING.sm }
          ]}
          onPress={handleFollow}
        >
            <Ionicons name={following ? "checkmark" : "person-add"} size={20} color="#fff" />
            <Text style={styles.buttonText}>{following ? "Following" : "Follow"}</Text>
        </Pressable>
      </View>

      {/* Genişletme Butonu */}
      <Pressable onPress={toggleExpand} style={styles.expandButton}>
        <Text style={[styles.expandText, { color: currentTheme.text }]}>
          {expanded ? "Show Less" : "Show Details"}
        </Text>
        <Ionicons 
          name={expanded ? "chevron-up" : "chevron-down"} 
          size={20} 
          color={currentTheme.text} 
        />
      </Pressable>

      {/* Genişletilebilir Bio Alanı */}
      {expanded && (
        <View style={styles.bioContainer}>
          <Text style={[styles.bioTitle, { color: currentTheme.text }]}>Bio</Text>
          <Text style={[styles.bioText, { color: currentTheme.text }]}>
            {bio}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.md,
    alignItems: 'center',
    marginVertical: SPACING.sm,
    alignSelf: 'center',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  role: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    marginTop: SPACING.sm,
    opacity: 0.7,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: SPACING.md,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: 50,
  },
  buttonText: {
    color: '#fff',
    fontFamily: FONTS.bold,
    fontSize: 14,
    marginLeft: SPACING.xs,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    padding: SPACING.sm,
  },
  expandText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    marginRight: 4,
  },
  bioContainer: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    width: '100%',
  },
  bioTitle: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    marginBottom: 4,
  },
  bioText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
});