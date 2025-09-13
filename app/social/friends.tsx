import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Search, UserPlus, Users, MessageCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import { useAuthStore } from '../../src/stores/authStore';
import { Card } from '../../src/components/Card';
import { ListItem } from '../../src/components/ListItem';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { LoadingSpinner } from '../../src/components/LoadingSpinner';
import { socialService } from '../../src/features/social/socialService';
import { User } from '../../src/types';

export default function FriendsScreen() {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const [friends, setFriends] = useState<User[]>([]);
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadFriendsData();
  }, [user]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      searchUsers();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const loadFriendsData = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const [friendsData, suggestionsData] = await Promise.all([
        socialService.getFriends(user.id),
        socialService.getFriendSuggestions(user.id),
      ]);
      
      setFriends(friendsData);
      setSuggestions(suggestionsData);
    } catch (error) {
      console.error('Failed to load friends data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const searchUsers = async () => {
    setIsSearching(true);
    try {
      const results = await socialService.searchUsers(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const sendFriendRequest = async (targetUser: User) => {
    if (!user) return;
    
    try {
      await socialService.sendFriendRequest(user.id, targetUser.email);
      // Show success message
      console.log(`Friend request sent to ${targetUser.name}`);
    } catch (error) {
      console.error('Failed to send friend request:', error);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    header: {
      backgroundColor: theme.colors.background,
      paddingTop: 60,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.md,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.colors.text,
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      marginBottom: theme.spacing.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: theme.colors.text,
      marginLeft: theme.spacing.sm,
    },
    section: {
      marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    friendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    friendInfo: {
      flex: 1,
    },
    addButton: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    emptyState: {
      padding: theme.spacing.xl,
      alignItems: 'center',
    },
    emptyText: {
      fontSize: 16,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Friends</Text>
        </View>
        <LoadingSpinner />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Search size={20} color={theme.colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search friends by name or email"
            placeholderTextColor={theme.colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            testID="search-friends-input"
          />
        </View>

        {/* Search Results */}
        {searchQuery.length > 2 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Search Results</Text>
            <Card>
              {isSearching ? (
                <LoadingSpinner size="small" />
              ) : searchResults.length > 0 ? (
                searchResults.map((user) => (
                  <View key={user.id} style={styles.friendItem}>
                    <View style={styles.friendInfo}>
                      <ListItem
                        title={user.name}
                        subtitle={user.email}
                        leftElement={<Avatar name={user.name} imageUri={user.avatar} size="medium" />}
                        showChevron={false}
                      />
                    </View>
                    <Button
                      label="Add"
                      onPress={() => sendFriendRequest(user)}
                      size="small"
                      style={styles.addButton}
                      testID={`add-friend-${user.id}`}
                    />
                  </View>
                ))
              ) : (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>No users found</Text>
                </View>
              )}
            </Card>
          </View>
        )}

        {/* Current Friends */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Friends ({friends.length})</Text>
          <Card>
            {friends.length > 0 ? (
              friends.map((friend) => (
                <ListItem
                  key={friend.id}
                  title={friend.name}
                  subtitle={friend.email}
                  leftElement={<Avatar name={friend.name} imageUri={friend.avatar} size="medium" />}
                  rightElement={
                    <TouchableOpacity>
                      <MessageCircle size={20} color={theme.colors.primary} />
                    </TouchableOpacity>
                  }
                  onPress={() => router.push(`/social/profile/${friend.id}`)}
                  testID={`friend-item-${friend.id}`}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  No friends yet. Search and add friends to start splitting bills together!
                </Text>
              </View>
            )}
          </Card>
        </View>

        {/* Friend Suggestions */}
        {suggestions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>People You May Know</Text>
            <Card>
              {suggestions.map((suggestion) => (
                <View key={suggestion.id} style={styles.friendItem}>
                  <View style={styles.friendInfo}>
                    <ListItem
                      title={suggestion.name}
                      subtitle={suggestion.email}
                      leftElement={<Avatar name={suggestion.name} imageUri={suggestion.avatar} size="medium" />}
                      showChevron={false}
                    />
                  </View>
                  <Button
                    label="Add"
                    onPress={() => sendFriendRequest(suggestion)}
                    size="small"
                    variant="secondary"
                    style={styles.addButton}
                    testID={`add-suggestion-${suggestion.id}`}
                  />
                </View>
              ))}
            </Card>
          </View>
        )}
      </ScrollView>
    </View>
  );
}