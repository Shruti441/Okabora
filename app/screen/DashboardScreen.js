import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, useIsFocused } from '@react-navigation/native';

const emotions = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😍', label: 'Romantic' },
  { emoji: '😔', label: 'Sad' },
  { emoji: '😐', label: 'Neutral' },
  { emoji: '😆', label: 'Excited' },
];

const posts = [
  {
    date: 'July 07, 2025',
    location: 'Metro Manila, Philippines',
    caption: 'You spent time outdoors — surrounded by trees, sunlight, and the quiet rhythm of the city.',
    images: [
      "https://images.unsplash.com/photo-1555088464-99d4e0c4a7e2?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1621938556524-3c1d3980bbba?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.pexels.com/photos/542385/pexels-photo-542385.jpeg",
    ],
    bestMoment: 'Best Moment of the Day',
  },
  {
    date: 'July 27, 2025',
    location: 'Bataan, Philippines',
    caption: 'You spent time outdoors — surrounded by trees, sunlight, and the quiet rhythm of the city.',
    images: [
      "https://images.unsplash.com/photo-1555088464-99d4e0c4a7e2?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
    ],
    bestMoment: 'Best Moment of the Day',
  },
];

export default function DashboardScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [userImages, setUserImages] = useState([]);
  const [selectedEmotionIndex, setSelectedEmotionIndex] = useState(2); // Default: Sad

  // Handle new photo from camera
  useEffect(() => {
    if (route.params?.newPhoto) {
      console.log('New photo received:', route.params.newPhoto);
      setUserImages((prev) => [route.params.newPhoto, ...prev]);
    }
  }, [route.params?.newPhoto, isFocused]);

  const handlePrev = () => {
    setSelectedEmotionIndex((prev) =>
      prev === 0 ? emotions.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedEmotionIndex((prev) =>
      prev === emotions.length - 1 ? 0 : prev + 1
    );
  };

  const selectedEmotion = emotions[selectedEmotionIndex];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>OkaBoka</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity>
            <Text style={styles.bellEmoji}>🔔</Text>
          </TouchableOpacity>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* Scrollable content */}
      <ScrollView>
        {/* Emotion Section */}
        <Text style={styles.title}>How I'm Feeling Right Now</Text>
        <View style={styles.emotionCarousel}>
          <Text style={styles.selectedEmoji}>{selectedEmotion.emoji}</Text>
          <Text style={styles.emotionLabelBig}>{selectedEmotion.label}</Text>

          <View style={styles.emojiNavigation}>
            <TouchableOpacity onPress={handlePrev}>
              <Text style={styles.arrow}>←</Text>
            </TouchableOpacity>

            {emotions.map((emotion, i) => (
              <Text
                key={emotion.label}
                style={[
                  styles.emoji,
                  selectedEmotionIndex === i && styles.selectedSmallEmoji,
                ]}
              >
                {emotion.emoji}
              </Text>
            ))}

            <TouchableOpacity onPress={handleNext}>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Posts and Images */}
        {posts.map((post, index) => (
          <View key={index} style={styles.postCard}>
            <Text style={styles.postDate}>{post.date}</Text>
            <Text style={styles.postLocation}>{post.location}</Text>
            <Text style={styles.postCaption}>{post.caption}</Text>

            <View style={styles.imageGrid}>
              {/* User photos */}
              {userImages.map((uri, i) => (
                <View key={`user-${i}`} style={styles.imageWrapper}>
                  <Image source={{ uri }} style={styles.image} />
                </View>
              ))}

              {/* Default post images */}
              {post.images.map((url, i) => (
                <View key={`post-${i}`} style={styles.imageWrapper}>
                  <Image source={{ uri: url }} style={styles.image} />
                </View>
              ))}
            </View>

            <Text style={styles.bestMoment}>{post.bestMoment}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <Text style={styles.navItem}>Oka (You)</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CameraScreen')}
        >
          <Text style={{ color: '#fff', fontSize: 24 }}>＋</Text>
        </TouchableOpacity>
        <Text style={styles.navItem}>Oka’s</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EAF9F6' },
  header: {
    padding: 16,
    backgroundColor: '#32C8A7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: { fontWeight: 'bold', fontSize: 18, color: '#fff' },
  title: { textAlign: 'center', fontSize: 16, fontWeight: '600', marginVertical: 10 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  bellEmoji: { fontSize: 20, marginRight: 12, color: '#fff' },
  avatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#ccc' },

  // Emotion carousel
  emotionCarousel: { alignItems: 'center', marginVertical: 10 },
  selectedEmoji: { fontSize: 60 },
  emotionLabelBig: { fontSize: 16, fontWeight: '600', marginVertical: 4, color: '#2D2D2D' },
  emojiNavigation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  arrow: { fontSize: 24, marginHorizontal: 12, color: '#2D2D2D' },
  emoji: { fontSize: 24 },
  selectedSmallEmoji: { fontSize: 28, marginHorizontal: 6, color: '#000' },

  postCard: { backgroundColor: '#fff', margin: 10, borderRadius: 10, padding: 10 },
  postDate: { fontWeight: 'bold' },
  postLocation: { color: '#888', fontSize: 12 },
  postCaption: { marginVertical: 6 },
  bestMoment: {
    marginTop: 6,
    fontStyle: 'italic',
    textAlign: 'center',
    color: '#2D2D2D',
    fontWeight: '500',
  },

  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  imageWrapper: {
    width: '32%',
    aspectRatio: 1,
    marginBottom: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#32C8A7',
  },
  navItem: { color: '#fff', fontWeight: 'bold' },
  addButton: {
    backgroundColor: '#2D2D2D',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
