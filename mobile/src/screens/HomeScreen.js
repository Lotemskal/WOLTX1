import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RestaurantCard from '../components/RestaurantCard';
import { AppButton, AppInput, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { getRestaurants } from '../services/api';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { PRODUCTS } from '../data/catalog';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const { user, userToken } = useAuth();
  const { accent } = usePreferences();
  const normalizedQuery = query.trim().toLowerCase();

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

  const restaurantResults = useMemo(() => {
    return restaurants.filter((restaurant) => 
      `${restaurant.name} ${restaurant.description || ''}`.toLowerCase().includes(normalizedQuery)
    );
  }, [restaurants, normalizedQuery]);

  const productResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return PRODUCTS
      .filter((product) => `${product.name} ${product.description || ''}`.toLowerCase().includes(normalizedQuery))
      .map((product) => ({
        ...product,
        restaurant: restaurants.find((restaurant) => String(restaurant.id) === String(product.restaurantId)),
      }));
  }, [restaurants, normalizedQuery]);

  const openRestaurant = (restaurant) => navigation.navigate('RestaurantDetails', {
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
  });

  const hasResults = restaurantResults.length > 0 || productResults.length > 0;

  return (
    <Screen contentStyle={styles.screen}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => loadRestaurants(true)} colors={[accent]} />
        }
      >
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
        ) : (
          <>
            {normalizedQuery && !hasResults ? (
              <Text style={styles.empty}>No restaurants or dishes match “{query}”.</Text>
            ) : null}

            {productResults.length > 0 ? (
              <View style={styles.resultsSection}>
                <Text style={styles.section}>Dishes</Text>
                {productResults.map((product) => (
                  <Pressable
                    key={product.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${product.name} from ${product.restaurant?.name}`}
                    onPress={() => product.restaurant && openRestaurant(product.restaurant)}
                    style={({ pressed }) => [styles.productCard, pressed && styles.pressed]}
                  >
                    <Image source={product.image} style={styles.productImage} />
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={[styles.restaurantName, { color: accent }]}>
                        {product.restaurant?.name || 'Restaurant'}
                      </Text>
                      <Text numberOfLines={2} style={styles.productDescription}>
                        {product.description}
                      </Text>
                      <Text style={styles.productPrice}>₪{product.price.toFixed(2)}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={22} color={colors.textSubtle} />
                  </Pressable>
                ))}
              </View>
            ) : null}

            {restaurantResults.length > 0 ? (
              <View>
                <Text style={styles.section}>{normalizedQuery ? 'Restaurants' : 'Popular near you'}</Text>
                <FlatList
                  horizontal
                  data={restaurantResults}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <View style={styles.cardWrap}>
                      <RestaurantCard restaurant={item} onPress={() => openRestaurant(item)} />
                    </View>
                  )}
                  contentContainerStyle={styles.list}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled
                />
              </View>
            ) : null}
          </>
        )}
      </ScrollView>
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
  resultsSection: { marginBottom: spacing.lg },
  section: { ...typography.sectionTitle, marginBottom: spacing.md },
  list: { paddingRight: spacing.lg, paddingBottom: spacing.xxl },
  cardWrap: { width: 300, marginRight: spacing.lg },
  empty: { ...typography.body, color: colors.textMuted, paddingVertical: spacing.xl },
  productCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadows.card },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  productImage: { width: 88, height: 88, borderRadius: radii.md },
  productInfo: { flex: 1, marginHorizontal: spacing.md },
  productName: { fontSize: 17, fontWeight: '800', color: colors.text },
  restaurantName: { fontSize: 14, fontWeight: '800', marginTop: 2 },
  productDescription: { ...typography.caption, marginTop: spacing.xs },
  productPrice: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxl },
  loadingText: { marginTop: spacing.md, color: colors.textMuted, fontWeight: '600' },
  errorText: { color: colors.error, fontWeight: '600', marginBottom: spacing.md, textAlign: 'center' },
  retryBtn: { minWidth: 120 }
});
