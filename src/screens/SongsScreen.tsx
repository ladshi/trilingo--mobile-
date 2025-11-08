import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

// Define the song type
type Song = {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverImage?: string;
};

const SongsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [songs, setSongs] = useState<Song[]>([]);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  // Function to lighten a hex color
  const lightenColor = (hex: string, percent: number) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  // Mock data for songs
  useEffect(() => {
    const mockSongs: Song[] = [
      {
        id: '1',
        title: 'Alphabet Song',
        artist: 'Learning Tunes',
        duration: '2:30',
        coverImage: '',
         
      },
      {
        id: '2',
        title: 'Numbers Rhyme',
        artist: 'Math Melodies',
        duration: '1:45',
        coverImage: '',
         
      },
      {
        id: '3',
        title: 'Colors Song',
        artist: 'Artistic Voices',
        duration: '3:15',
        coverImage: '',
      },
      {
        id: '4',
        title: 'Animal Sounds',
        artist: 'Nature Notes',
        duration: '2:10',
        coverImage: '',
      },
      {
        id: '5',
        title: 'Days of the Week',
        artist: 'Time Tunes',
        duration: '2:50',
        coverImage: '',
      },
    ];
    setSongs(mockSongs);
    setFilteredSongs(mockSongs);
  }, []);

  // Filter songs based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredSongs(songs);
    } else {
      const filtered = songs.filter(
        song =>
          song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          song.artist.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSongs(filtered);
    }
  }, [searchQuery, songs]);

  const togglePlayPause = (id: string) => {
    if (currentlyPlaying === id) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(id);
    }
  };

  const renderSongItem = ({ item, index }: { item: Song; index: number }) => {
    const brightColors = ['#FF4D4D', '#2ECC71', '#3498DB', '#9B59B6', '#F39C12'];
    const isAlphabetSong = item.title === 'Alphabet Song';
    const baseColor = isAlphabetSong ? '#FF69B4' : brightColors[index % brightColors.length];
    const isPlaying = currentlyPlaying === item.id;
    const backgroundColor = isPlaying ? { backgroundColor: lightenColor(baseColor, 30) } : { backgroundColor: baseColor };

    return (
      <View style={[styles.songItem, backgroundColor]}>
        <View style={styles.songInfo}>
          <Text style={[styles.songTitle, styles.whiteText]}>{item.title}</Text>
          <Text style={[styles.songArtist, styles.whiteText]}>{item.artist}</Text>
        </View>
        <Text style={[styles.songDuration, styles.whiteText]}>{item.duration}</Text>
        <TouchableOpacity onPress={() => togglePlayPause(item.id)} style={styles.playButton}>
          <MaterialIcons
            name={currentlyPlaying === item.id ? 'pause' : 'play-arrow'}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={['#87CEEB', '#98FB98', '#FFDAB9']} // Light blue to light green to peach
      style={styles.container}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={24} color="#2C3E50" />
      </TouchableOpacity>

      <Text style={styles.header}>Songs</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={20} color="#7F8C8D" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs or artists..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Songs List */}
      <FlatList
        data={filteredSongs}
        keyExtractor={item => item.id}
        renderItem={renderSongItem}
        contentContainerStyle={styles.songList}
        showsVerticalScrollIndicator={false}
      />

      {/* Player Controls */}
      {currentlyPlaying && (
        <LinearGradient
          colors={['#E3F2FD', '#BBDEFB', '#90CAF9']} // Professional blue gradient
          style={styles.playerContainer}
        >
          {(() => {
            const playingSong = songs.find(song => song.id === currentlyPlaying);
            return (
              <Text style={styles.playerText}>
                🎵 Now Playing: {playingSong ? `${playingSong.title} by ${playingSong.artist}` : 'Unknown Song'}
              </Text>
            );
          })()}
          <View style={styles.playerControls}>
            <TouchableOpacity>
              <MaterialIcons name="skip-previous" size={32} color="#2C3E50" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.mainControl}>
              <MaterialIcons name="pause" size={40} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity>
              <MaterialIcons name="skip-next" size={32} color="#2C3E50" />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  backButton: {
    position: 'absolute',
    top:30,
    left: 16,
    zIndex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    padding: 8,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 40,
    marginTop: 60,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#2C3E50',
  },
  songList: {
    paddingBottom: 20,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  songInfo: {
    flex: 1,
    marginRight: 10,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  pinkItem: {
    backgroundColor: '#FF69B4',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  songArtist: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  songDuration: {
    fontSize: 14,
    color: '#7F8C8D',
    marginRight: 16,
  },
  playButton: {
    padding: 8,
  },
  playerContainer: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    padding: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  playerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 15,
  },
  playerControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  mainControl: {
    backgroundColor: '#3498db',
    borderRadius: 30,
    padding: 10,
  },
});

export default SongsScreen;
