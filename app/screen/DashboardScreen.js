import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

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
      // Replace these with real URLs
       "https://images.unsplash.com/photo-1555088464-99d4e0c4a7e2?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1621938556524-3c1d3980bbba?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.pexels.com/photos/542385/pexels-photo-542385.jpeg",
       "https://images.unsplash.com/photo-1555088464-99d4e0c4a7e2?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.unsplash.com/photo-1621938556524-3c1d3980bbba?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.pexels.com/photos/542385/pexels-photo-542385.jpeg"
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
      "https://images.unsplash.com/photo-1621938556524-3c1d3980bbba?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max",
      "https://images.pexels.com/photos/542385/pexels-photo-542385.jpeg"
    ],
    bestMoment: 'Best Moment of the Day',
  },
];

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>OkaBoka</Text>
        <View style={styles.avatarPlaceholder} />
      </View>

      {/* Emotion Section */}
      <Text style={styles.title}>How I'm Feeling Right Now</Text>
      <View style={styles.emotionContainer}>
        {emotions.map((emotion) => (
          <View key={emotion.label} style={styles.emotionItem}>
            <Text style={styles.emoji}>{emotion.emoji}</Text>
            <Text style={styles.emotionLabel}>{emotion.label}</Text>
          </View>
        ))}
      </View>

      {/* Posts */}
      <ScrollView>
        {posts.map((post, index) => (
          <View key={index} style={styles.postCard}>
            <Text style={styles.postDate}>{post.date}</Text>
            <Text style={styles.postLocation}>{post.location}</Text>
            <Text style={styles.postCaption}>{post.caption}</Text>

            <View style={styles.imageGrid}>
              {post.images.slice(0, 9).map((url, i) => (
                <Image key={i} source={{ uri: url }} style={styles.image} />
              ))}
            </View>

            <Text style={styles.bestMoment}>{post.bestMoment}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <Text style={styles.navItem}>Oka (You)</Text>
        <TouchableOpacity style={styles.addButton}><Text style={{ color: '#fff', fontSize: 24 }}>＋</Text></TouchableOpacity>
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
  avatarPlaceholder: {
    width: 30, height: 30, backgroundColor: '#ccc', borderRadius: 15
  },
  title: { textAlign: 'center', fontSize: 16, fontWeight: '600', marginVertical: 10 },
  emotionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  emotionItem: { alignItems: 'center' },
  emoji: { fontSize: 24 },
  emotionLabel: { fontSize: 12, marginTop: 4 },

  postCard: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 10,
  },
  postDate: { fontWeight: 'bold' },
  postLocation: { color: '#888', fontSize: 12 },
  postCaption: { marginVertical: 6 },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    justifyContent: 'space-between',
  },
  image: {
    width: '32%',
    aspectRatio: 1,
    borderRadius: 6,
    marginBottom: 4,
  },
  bestMoment: {
    marginTop: 6,
    fontStyle: 'italic',
    textAlign: 'center',
    color: '#2D2D2D',
    fontWeight: '500',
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
