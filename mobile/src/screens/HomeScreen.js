import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RestaurantCard from '../components/RestaurantCard';
import { AppButton, AppInput, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { getRestaurants } from '../services/api';
import { colors, spacing, typography } from '../theme';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const { user, userToken } = useAuth();
  const { accent } = usePreferences();

  const loadRestaurants = async (isRefreshing = false) => {
    if (isRefreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');
    try {
      const data = await getRestaurants(userToken);
      setRestaurants(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load restaurants.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, [userToken]);

  const results = useMemo(() => {
    return restaurants.filter((item) => 
      `${item.name} ${item.description || ''}`.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [restaurants, query]);

  return (
    <Screen contentStyle={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi, {user?.fullName?.split(' ')[0] || user?.username}</Text>
          <View style={styles.location}>
            <Ionicons name="location" size={15} color={accent} />
            <Text style={[styles.locationText, { color: accent }]} numberOfLines={1}>
              {user?.address || 'Your delivery address'}
            </Text>
          </View>
        </View>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.fallback, { backgroundColor: `${accent}20` }]}>
            <Text style={{ color: accent, fontWeight: '900' }}>
              {(user?.username || 'U')[0].toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.title}>What are you craving?</Text>
      <AppInput 
        placeholder="Search restaurants or food" 
        value={query} 
        onChangeText={setQuery} 
        style={styles.search} 
      />

      <Text style={styles.section}>Popular near you</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={accent} />
          <Text style={styles.loadingText}>Loading restaurants...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <AppButton title="Try Again" onPress={() => loadRestaurants()} style={styles.retryBtn} />
        </View>
      ) : results.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.empty}>
            {query.trim() ? `No restaurants match "${query}".` : 'No restaurants available.'}
          </Text>
        </View>
      ) : (
        <FlatList 
          horizontal 
          data={results} 
          keyExtractor={(item) => item.id} 
          renderItem={({ item }) => (
            <View style={styles.cardWrap}>
              <RestaurantCard 
                restaurant={item} 
                onPress={() => navigation.navigate('RestaurantDetails', { 
                  restaurantId: item.id, 
                  restaurantName: item.name 
                })} 
              />
            </View>
          )} 
          contentContainerStyle={styles.list} 
          showsHorizontalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => loadRestaurants(true)} colors={[accent]} />
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({ 
  screen: { paddingTop: spacing.lg }, 
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, 
  greeting: { fontSize: 19, fontWeight: '800', color: colors.text }, 
  location: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs, maxWidth: 270 }, 
  locationText: { fontSize: 13, fontWeight: '700', flexShrink: 1 }, 
  avatar: { width: 46, height: 46, borderRadius: 23 }, 
  fallback: { alignItems: 'center', justifyContent: 'center' }, 
  title: { ...typography.screenTitle, marginTop: spacing.xl, marginBottom: spacing.lg }, 
  search: { marginBottom: spacing.md }, 
  section: { ...typography.sectionTitle, marginBottom: spacing.md }, 
  list: { paddingRight: spacing.lg, paddingBottom: spacing.xxl }, 
  cardWrap: { width: 300, marginRight: spacing.lg }, 
  empty: { ...typography.body, color: colors.textMuted, paddingVertical: spacing.xl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxl },
  loadingText: { marginTop: spacing.md, color: colors.textMuted, fontWeight: '600' },
  errorText: { color: colors.error, fontWeight: '600', marginBottom: spacing.md, textAlign: 'center' },
  retryBtn: { minWidth: 120 }
});
