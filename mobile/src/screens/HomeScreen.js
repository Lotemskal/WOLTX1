import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RestaurantCard from '../components/RestaurantCard';
import { AppInput, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { colors, radii, shadows, spacing, typography } from '../theme';

import { getRestaurants, searchBackend } from '../services/api';

const withRestaurantImage = (restaurant) => ({ ...restaurant, id: restaurant.id || restaurant._id, image: RESTAURANTS.find((item) => item.name === restaurant.name)?.image });
const withProductImage = (product) => ({ ...product, id: product.id || product._id, restaurantId: product.restaurantId?.id || product.restaurantId?._id || product.restaurantId, price: product.priceCents / 100, image: PRODUCTS.find((item) => item.name === product.name)?.image });

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { user, userToken } = useAuth();
  const { accent } = usePreferences();
  const normalizedQuery = query.trim().toLowerCase();

  const [restaurants, setRestaurants] = useState([]);
  const [restaurantResults, setRestaurantResults] = useState([]);
  const [productResults, setProductResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    getRestaurants(userToken).then((data) => {
      if (!active) return;
      const next = data.map(withRestaurantImage);
      setRestaurants(next);
      setRestaurantResults(next);
      setLoadError('');
    }).catch((error) => active && setLoadError(error.message)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [userToken]);

  useEffect(() => {
    let active = true;
    if (!normalizedQuery) {
      setRestaurantResults(restaurants);
      setProductResults([]);
      return () => { active = false; };
    }
    const timer = setTimeout(() => searchBackend(query, userToken).then((data) => {
      if (!active) return;
      const foundRestaurants = data.filter((item) => item.priceCents === undefined && !item.restaurantId).map(withRestaurantImage);
      const foundProducts = data.filter((item) => item.priceCents !== undefined || item.restaurantId).map(withProductImage).map((product) => ({ ...product, restaurant: restaurants.find((restaurant) => restaurant.id === product.restaurantId) }));
      setRestaurantResults(foundRestaurants);
      setProductResults(foundProducts);
      setLoadError('');
    }).catch((error) => active && setLoadError(error.message)), 300);
    return () => { active = false; clearTimeout(timer); };
  }, [normalizedQuery, query, restaurants, userToken]);

const { filterProducts, filterRestaurants } = require('../utils/catalogFilters');

const CATEGORIES = ['All', 'Italian', 'Japanese', 'Burgers', 'Healthy'];

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const { user } = useAuth();
  const { accent } = usePreferences();
  const normalizedQuery = query.trim().toLowerCase();

  const restaurantResults = useMemo(
    () => filterRestaurants(RESTAURANTS, normalizedQuery, category),
    [normalizedQuery, category],
  );

  const productResults = useMemo(() => {
    if (!normalizedQuery) return [];
    const allowedRestaurantIds = filterRestaurants(RESTAURANTS, '', category).map((restaurant) => restaurant.id);
    return filterProducts(PRODUCTS, normalizedQuery, allowedRestaurantIds)
      .map((product) => ({
        ...product,
        restaurant: RESTAURANTS.find((restaurant) => restaurant.id === product.restaurantId),
      }));
  }, [normalizedQuery, category]);


  const openRestaurant = (restaurant) => navigation.navigate('RestaurantDetails', {
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
  });

  const hasResults = restaurantResults.length > 0 || productResults.length > 0;

  return (
    <Screen contentStyle={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, {user?.fullName?.split(' ')[0] || user?.username}</Text>
            <View style={styles.location}>
              <Ionicons name="location" size={15} color={accent} />
              <Text style={[styles.locationText, { color: accent }]} numberOfLines={1}>{user?.address || 'Your delivery address'}</Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open my profile"
            onPress={() => navigation.navigate('ProfileTab')}
            hitSlop={10}
            style={({ pressed }) => [styles.profileButton, pressed && styles.profilePressed]}
          >
            {user?.image
              ? <Image source={{ uri: user.image }} style={styles.avatar} />
              : <View style={[styles.avatar, styles.fallback, { backgroundColor: `${accent}20` }]}><Text style={{ color: accent, fontWeight: '900' }}>{(user?.username || 'U')[0].toUpperCase()}</Text></View>}
          </Pressable>
        </View>

        <Text style={styles.title}>What are you craving?</Text>
        <AppInput placeholder="Search restaurants or food" value={query} onChangeText={setQuery} style={styles.search} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories} keyboardShouldPersistTaps="handled">
          {CATEGORIES.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: category === option }}
              onPress={() => setCategory(option)}
              style={[styles.categoryChip, category === option && { backgroundColor: accent, borderColor: accent }]}
            >
              <Text style={[styles.categoryText, category === option && styles.categoryTextSelected]}>{option}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {loading ? <ActivityIndicator size="large" color={accent} style={styles.loading} /> : null}
        {loadError ? <Text style={styles.error}>{loadError}</Text> : null}

        {normalizedQuery && !hasResults ? <Text style={styles.empty}>No restaurants or dishes match “{query}”.</Text> : null}

        {productResults.length > 0 ? (
          <View style={styles.resultsSection}>
            <Text style={styles.section}>Dishes</Text>
            {productResults.map((product) => (
              <Pressable
                key={product.id}
                accessibilityRole="button"
                accessibilityLabel={`Open ${product.name} from ${product.restaurant?.name}`}
                onPress={() => openRestaurant(product.restaurant || { id: product.restaurantId, name: 'Restaurant' })}
                style={({ pressed }) => [styles.productCard, pressed && styles.pressed]}
              >
                {product.image ? <Image source={product.image} style={styles.productImage} /> : <View style={styles.productImage} />}
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={[styles.restaurantName, { color: accent }]}>{product.restaurant?.name || 'Restaurant'}</Text>
                  <Text numberOfLines={2} style={styles.productDescription}>{product.description}</Text>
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
              renderItem={({ item }) => <View style={styles.cardWrap}><RestaurantCard restaurant={item} onPress={() => openRestaurant(item)} /></View>}
              contentContainerStyle={styles.list}
              showsHorizontalScrollIndicator={false}
              scrollEnabled
            />
          </View>
        ) : null}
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
  profileButton: { borderRadius: 25 },
  profilePressed: { opacity: 0.65, transform: [{ scale: 0.95 }] },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.screenTitle, marginTop: spacing.xl, marginBottom: spacing.lg },
  search: { marginBottom: spacing.md },
  categories: { gap: spacing.sm, paddingBottom: spacing.lg },
  categoryChip: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  categoryText: { color: colors.textMuted, fontWeight: '700' },
  categoryTextSelected: { color: colors.white },
  resultsSection: { marginBottom: spacing.lg },
  section: { ...typography.sectionTitle, marginBottom: spacing.md },
  list: { paddingRight: spacing.lg, paddingBottom: spacing.xxl },
  cardWrap: { width: 300, marginRight: spacing.lg },
  empty: { ...typography.body, color: colors.textMuted, paddingVertical: spacing.xl },
  loading: { marginVertical: spacing.xl },
  error: { ...typography.body, color: colors.error, marginBottom: spacing.lg },
  productCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadows.card },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  productImage: { width: 88, height: 88, borderRadius: radii.md },
  productInfo: { flex: 1, marginHorizontal: spacing.md },
  productName: { fontSize: 17, fontWeight: '800', color: colors.text },
  restaurantName: { fontSize: 14, fontWeight: '800', marginTop: 2 },
  productDescription: { ...typography.caption, marginTop: spacing.xs },
  productPrice: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
});
