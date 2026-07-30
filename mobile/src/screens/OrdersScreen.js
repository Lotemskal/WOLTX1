import React, { useCallback, useState, useEffect } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, ErrorMessage, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { deleteOrder, getOrders, getRestaurants, getRestaurantProducts, updateOrder, setOrderHidden } from '../services/api';
import { PRODUCTS, RESTAURANTS } from '../data/catalog';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { usePreferences } from '../context/PreferencesContext';

export default function OrdersScreen() {
  const { user, logout, userToken } = useAuth();
  const { accent, managementMode } = usePreferences();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingVisibility, setUpdatingVisibility] = useState(false);
  const [showingHidden, setShowingHidden] = useState(false);
  
  // Restaurant caching and product fetching for active order
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [selectedOrderProducts, setSelectedOrderProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Edit order states
  const [isEditingOrder, setIsEditingOrder] = useState(false);
  const [editingOrderItems, setEditingOrderItems] = useState([]); // [{ id, quantity }]

  const getRestaurantName = (id) => {
    const found = restaurantsList.find((r) => String(r.id) === String(id));
    if (found) return found.name;
    return RESTAURANTS.find((restaurant) => restaurant.id === id)?.name || 'Restaurant';
  };

  const getProductDetail = (id) => {
    const found = selectedOrderProducts.find((p) => String(p.id) === String(id));
    if (found) return found;
    return PRODUCTS.find((product) => product.id === id);
  };

  const describeProducts = (orderItems = []) => {
    return orderItems.map((item) => {
      const product = PRODUCTS.find((p) => String(p.id) === String(item.id)) || 
                      selectedOrderProducts.find((p) => String(p.id) === String(item.id));
      return `${item.quantity}× ${product?.name || 'Menu item'}`;
    }).join(', ');
  };

  const calculateTotal = (orderItems = []) => {
    const subtotal = orderItems.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => String(p.id) === String(item.id)) || 
                      selectedOrderProducts.find((p) => String(p.id) === String(item.id));
      return sum + (product?.price || 0) * item.quantity;
    }, 0);
    return subtotal + (orderItems.length ? 12 : 0);
  };

  const formatDate = (value) => {
    if (!value) return 'Just now';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Recently';
    return date.toLocaleString('en-IL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const getRestaurantImage = (id) => {
    const found = restaurantsList.find((r) => String(r.id) === String(id));
    if (found?.image) return found.image;
    const catalogMatch = RESTAURANTS.find(
      (restaurant) => String(restaurant.id) === String(id) || restaurant.name === found?.name
    );
    return catalogMatch?.image;
  };

  // Load all restaurants to resolve names and images dynamically
  const loadRestaurants = async () => {
    try {
      const data = await getRestaurants(userToken);
      if (Array.isArray(data)) {
        setRestaurantsList(data.map((restaurant) => {
          const catalogMatch = RESTAURANTS.find(
            (cr) => String(cr.id) === String(restaurant.id) || cr.name === restaurant.name,
          );
          return {
            ...restaurant,
            image: restaurant.image || catalogMatch?.image,
          };
        }));
      }
    } catch (err) {
      console.warn("Failed fetching restaurants for orders history:", err);
    }
  };

  // Load products of the selected order's restaurant to resolve item details dynamically
  useEffect(() => {
    if (!selectedOrder) {
      setSelectedOrderProducts([]);
      return;
    }
    
    let active = true;
    setLoadingProducts(true);
    getRestaurantProducts(selectedOrder.restaurantId, userToken)
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setSelectedOrderProducts(data.map(p => ({
            ...p,
            price: p.priceCents ? p.priceCents / 100 : (p.price || 0),
            image: p.image || PRODUCTS.find(catP => catP.name === p.name)?.image
          })));
        } else {
          const mockP = PRODUCTS.filter(p => String(p.restaurantId) === String(selectedOrder.restaurantId));
          setSelectedOrderProducts(mockP);
        }
      })
      .catch((err) => {
        console.warn("Error getting order products:", err);
        if (active) {
          const mockP = PRODUCTS.filter(p => String(p.restaurantId) === String(selectedOrder.restaurantId));
          setSelectedOrderProducts(mockP);
        }
      })
      .finally(() => {
        if (active) setLoadingProducts(false);
      });
      
    return () => {
      active = false;
    };
  }, [selectedOrder, userToken]);

  const visibleOrders = orders.filter((order) => showingHidden === !!order.isHidden);

  const updateSelectedOrderVisibility = async (isHidden) => {
    if (!selectedOrder) return;
    setUpdatingVisibility(true);
    try {
      await setOrderHidden(selectedOrder.id, isHidden, userToken);
      setOrders(current => current.map(o => o.id === selectedOrder.id ? { ...o, isHidden } : o));
      setSelectedOrder(null);
    } catch (err) {
      Alert.alert('Could not change order visibility', err.message);
    } finally {
      setUpdatingVisibility(false);
    }
  };

  const confirmDeleteOrder = () => {
    if (!selectedOrder) return;
    Alert.alert(
      'Delete this order?',
      'This removes the order permanently from your history. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              await deleteOrder(selectedOrder.id, userToken);
              setOrders((current) => current.filter((order) => order.id !== selectedOrder.id));
              setSelectedOrder(null);
            } catch (requestError) {
              Alert.alert('Could not delete order', requestError.message);
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  };

  const confirmLogout = () => Alert.alert(
    'Log out?',
    'You will return to the login screen.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ],
  );

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getOrders(userToken);
      setOrders(Array.isArray(data) ? [...data].reverse() : []);
      loadRestaurants();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [userToken]);

  useFocusEffect(useCallback(() => { loadOrders(); }, [loadOrders]));

  const triggerEditOrder = () => {
    if (!selectedOrder) return;
    setEditingOrderItems(selectedOrder.products.map(p => ({ ...p })));
    setIsEditingOrder(true);
  };

  const handleEditQuantity = (productId, delta) => {
    setEditingOrderItems((current) => {
      return current.map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter((item) => item.quantity > 0);
    });
  };

  const handleSaveOrderChanges = async () => {
    if (editingOrderItems.length === 0) {
      Alert.alert(
        'Empty Order',
        'An order must have at least one item. If you want to delete the order, use the "Delete order permanently" button.',
        [{ text: 'OK' }]
      );
      return;
    }

    setDeleting(true);
    try {
      await updateOrder(selectedOrder.id, { products: editingOrderItems }, userToken);
      
      // Update local states
      setOrders(current => current.map(o => o.id === selectedOrder.id ? { ...o, products: editingOrderItems } : o));
      setSelectedOrder(prev => ({ ...prev, products: editingOrderItems }));
      setIsEditingOrder(false);
    } catch (err) {
      Alert.alert('Could not update order', err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Screen contentStyle={styles.screen}>
      <FlatList
        data={visibleOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, !visibleOrders.length && styles.emptyList]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={(
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.eyebrow}>WOLT CLIENT</Text>
                <Text style={styles.title}>My orders</Text>
                <Text style={styles.subtitle}>Your real order history</Text>
              </View>
              <AppButton title="Log out" variant="danger" onPress={confirmLogout} accessibilityLabel="Log out of the app" style={styles.logout} />
            </View>
            <ErrorMessage message={error} />
            <View style={styles.orderTabs}>
              <Pressable onPress={() => setShowingHidden(false)} style={[styles.orderTab, !showingHidden && { backgroundColor: accent }]}><Ionicons name="receipt-outline" size={18} color={!showingHidden ? colors.white : colors.textMuted} /><Text style={[styles.orderTabText, !showingHidden && styles.orderTabTextActive]}>Orders ({orders.filter(o => !o.isHidden).length})</Text></Pressable>
              <Pressable onPress={() => setShowingHidden(true)} style={[styles.orderTab, showingHidden && { backgroundColor: accent }]}><Ionicons name="eye-off-outline" size={18} color={showingHidden ? colors.white : colors.textMuted} /><Text style={[styles.orderTabText, showingHidden && styles.orderTabTextActive]}>Hidden ({orders.filter(o => o.isHidden).length})</Text></Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={loading
          ? <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /><Text style={styles.emptyText}>Loading your orders...</Text></View>
          : error
            ? <View style={styles.center}><AppButton title="Try again" onPress={loadOrders} /></View>
            : <View style={styles.center}><Ionicons name={showingHidden ? 'eye-off-outline' : 'receipt-outline'} size={48} color={colors.primary} /><Text style={styles.emptyTitle}>{showingHidden ? 'No hidden orders' : 'No orders yet'}</Text><Text style={styles.emptyText}>{showingHidden ? 'Orders you hide will appear here.' : 'Your completed orders will appear here.'}</Text></View>}
        renderItem={({ item }) => {
          const restaurantImg = getRestaurantImage(item.restaurantId);
          return (
            <Pressable accessibilityRole="button" accessibilityLabel={`Open order from ${getRestaurantName(item.restaurantId)}`} onPress={() => setSelectedOrder(item)} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
              {restaurantImg ? (
                <Image source={typeof restaurantImg === 'string' ? { uri: restaurantImg } : restaurantImg} style={styles.cardImage} />
              ) : (
                <View style={[styles.icon, { backgroundColor: `${accent}14` }]}><Ionicons name="bag-handle-outline" size={20} color={accent} /></View>
              )}
              <View style={styles.content}>
                <View style={styles.top}>
                  <Text style={styles.name}>{getRestaurantName(item.restaurantId)}</Text>
                  <Text style={styles.total}>₪{calculateTotal(item.products).toFixed(2)}</Text>
                </View>
                <Text style={styles.items} numberOfLines={2}>{describeProducts(item.products)}</Text>
                <View style={styles.statusRow}>
                  <View style={styles.cardStatusDot} />
                  <Text style={styles.date}>Preparing</Text>
                  <Text style={styles.dateSeparator}>•</Text>
                  <Text style={styles.orderTime}>{formatDate(item.createdAt)}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={21} color={colors.textSubtle} />
            </Pressable>
          );
        }}
      />
      
      {/* Details sheet modal */}
      <Modal visible={Boolean(selectedOrder)} transparent animationType="slide" statusBarTranslucent onRequestClose={() => { setSelectedOrder(null); setIsEditingOrder(false); }}>
        <View style={styles.overlay}>
          <View style={styles.detailSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.detailHeader}>
              <View style={[styles.detailBrand, { backgroundColor: `${accent}18` }]}>
                {getRestaurantImage(selectedOrder?.restaurantId) ? (
                  <Image source={typeof getRestaurantImage(selectedOrder?.restaurantId) === 'string' ? { uri: getRestaurantImage(selectedOrder?.restaurantId) } : getRestaurantImage(selectedOrder?.restaurantId)} style={styles.detailBrandImage} />
                ) : (
                  <View style={[styles.detailBrandIcon, { backgroundColor: accent }]}>
                    <Text style={styles.detailBrandLetter}>W</Text>
                  </View>
                )}
                <View>
                  <Text style={[styles.detailEyebrow, { color: accent }]}>WOLT ORDER</Text>
                  <Text style={styles.detailTitle}>{getRestaurantName(selectedOrder?.restaurantId)}</Text>
                </View>
              </View>
              <Pressable accessibilityRole="button" accessibilityLabel="Close order details" onPress={() => { setSelectedOrder(null); setIsEditingOrder(false); }} style={styles.closeButton}>
                <Ionicons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>
            
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.detailDate}>Preparing · {formatDate(selectedOrder?.createdAt)}</Text>
            </View>
            
            {loadingProducts ? (
              <View style={styles.loadingProductsContainer}>
                <ActivityIndicator size="small" color={accent} />
                <Text style={styles.loadingProductsText}>Loading items details...</Text>
              </View>
            ) : (
              <ScrollView style={styles.detailItems} showsVerticalScrollIndicator={false}>
                {isEditingOrder ? (
                  editingOrderItems.map((item) => {
                    const product = getProductDetail(item.id);
                    return (
                      <View key={item.id} style={styles.detailItem}>
                        {product?.image && typeof product.image === 'string' ? (
                          <Image source={{ uri: product.image }} style={styles.detailImage} />
                        ) : product?.image ? (
                          <Image source={product.image} style={styles.detailImage} />
                        ) : null}
                        <View style={styles.detailItemInfo}>
                          <Text style={styles.detailItemName}>{product?.name || 'Menu item'}</Text>
                          <Text style={styles.detailPrice}>₪{((product?.price || 0) * item.quantity).toFixed(2)}</Text>
                        </View>
                        <View style={styles.stepper}>
                          <Pressable style={styles.stepperBtn} onPress={() => handleEditQuantity(item.id, -1)}>
                            <Ionicons name="remove" size={16} color={accent} />
                          </Pressable>
                          <Text style={styles.stepperText}>{item.quantity}</Text>
                          <Pressable style={styles.stepperBtn} onPress={() => handleEditQuantity(item.id, 1)}>
                            <Ionicons name="add" size={16} color={accent} />
                          </Pressable>
                        </View>
                      </View>
                    );
                  })
                ) : (
                  (selectedOrder?.products || []).map((item) => {
                    const product = getProductDetail(item.id);
                    return (
                      <View key={item.id} style={styles.detailItem}>
                        {product?.image && typeof product.image === 'string' ? (
                          <Image source={{ uri: product.image }} style={styles.detailImage} />
                        ) : product?.image ? (
                          <Image source={product.image} style={styles.detailImage} />
                        ) : null}
                        <View style={styles.detailItemInfo}>
                          <Text style={styles.detailItemName}>{product?.name || 'Menu item'}</Text>
                          <Text style={styles.detailQuantity}>Quantity: {item.quantity}</Text>
                        </View>
                        <Text style={styles.detailPrice}>₪{((product?.price || 0) * item.quantity).toFixed(2)}</Text>
                      </View>
                    );
                  })
                )}
                
                <View style={styles.detailSummary}>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Items</Text>
                    <Text style={styles.summaryValue}>
                      ₪{Math.max(0, calculateTotal(isEditingOrder ? editingOrderItems : selectedOrder?.products) - 12).toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Delivery</Text>
                    <Text style={styles.summaryValue}>₪12.00</Text>
                  </View>
                  <View style={styles.summaryDivider} />
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryTotal}>Total</Text>
                    <Text style={styles.summaryTotal}>
                      ₪{calculateTotal(isEditingOrder ? editingOrderItems : selectedOrder?.products).toFixed(2)}
                    </Text>
                  </View>
                </View>
              </ScrollView>
            )}

            {isEditingOrder ? (
              <View style={styles.editActions}>
                <AppButton title="Save Changes" loading={deleting} onPress={handleSaveOrderChanges} />
                <AppButton title="Cancel" variant="secondary" disabled={deleting} onPress={() => setIsEditingOrder(false)} style={styles.cancelBtn} />
              </View>
            ) : (
              <View style={styles.normalActions}>
                {managementMode && user?.isAdmin === true && (
                  <AppButton title="Edit Order Items" variant="secondary" onPress={triggerEditOrder} style={styles.actionBtn} />
                )}
                <AppButton title={selectedOrder?.isHidden ? 'Show order again' : 'Hide order'} variant="secondary" loading={updatingVisibility} onPress={() => updateSelectedOrderVisibility(!selectedOrder?.isHidden)} style={styles.actionBtn} />
                <AppButton title="Delete order permanently" variant="danger" loading={deleting} onPress={confirmDeleteOrder} style={styles.deleteButton} />
              </View>
            )}
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingTop: 0 },
  list: { paddingTop: spacing.xl, paddingBottom: spacing.xxxl },
  emptyList: { flexGrow: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.xl },
  eyebrow: { color: colors.primary, fontSize: 11, lineHeight: 15, fontWeight: '900', letterSpacing: 1.6, marginBottom: spacing.xs },
  title: { ...typography.screenTitle },
  subtitle: { ...typography.caption, marginTop: spacing.xs, maxWidth: 230 },
  logout: { minHeight: 42, paddingHorizontal: spacing.lg },
  
  orderTabs: { flexDirection: 'row', gap: spacing.xs, padding: 4, backgroundColor: '#EAECF0', borderRadius: radii.md, marginBottom: spacing.xl },
  orderTab: { flex: 1, minHeight: 44, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center', borderRadius: radii.sm },
  orderTabText: { color: colors.textMuted, fontWeight: '800' },
  orderTabTextActive: { color: colors.white },
  
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: '#EAECF0', ...shadows.card },
  cardPressed: { opacity: 0.75, transform: [{ scale: 0.99 }] },
  icon: { width: 50, height: 50, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  cardImage: { width: 50, height: 50, borderRadius: radii.md, marginRight: spacing.md },
  
  content: { flex: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  name: { fontSize: 17, fontWeight: '800', color: colors.text, flex: 1 },
  total: { fontSize: 16, fontWeight: '800', color: colors.text },
  items: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  cardStatusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.success, marginRight: spacing.xs },
  date: { ...typography.caption, color: colors.success, fontWeight: '800' },
  dateSeparator: { ...typography.caption, color: colors.textSubtle, marginHorizontal: spacing.xs },
  orderTime: { ...typography.caption, color: colors.textMuted },
  
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxxl },
  emptyTitle: { ...typography.sectionTitle, marginTop: spacing.lg },
  emptyText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(16,24,40,0.55)' },
  detailSheet: { maxHeight: '88%', backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: spacing.xl, paddingBottom: spacing.xxl },
  sheetHandle: { width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, alignSelf: 'center', marginBottom: spacing.xl },
  detailHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailBrand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.lg, padding: spacing.md, marginRight: spacing.md },
  detailBrandIcon: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  detailBrandImage: { width: 46, height: 46, borderRadius: 15 },
  detailBrandLetter: { color: colors.white, fontSize: 25, fontWeight: '900', fontStyle: 'italic' },
  detailEyebrow: { ...typography.caption, color: colors.primary, fontWeight: '900', letterSpacing: 1.5 },
  detailTitle: { ...typography.screenTitle, fontSize: 26, marginTop: spacing.xs },
  closeButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  statusPill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: '#EAF8F1', borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, marginTop: spacing.md, marginBottom: spacing.lg },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  detailDate: { ...typography.caption, color: colors.success, fontWeight: '800' },
  
  // Loading sub-section styles
  loadingProductsContainer: { height: 160, alignItems: 'center', justifyContent: 'center' },
  loadingProductsText: { marginTop: spacing.md, color: colors.textMuted, fontWeight: '600' },

  detailItems: { flexGrow: 0 },
  detailItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  detailImage: { width: 64, height: 64, borderRadius: radii.md, marginRight: spacing.md },
  detailItemInfo: { flex: 1 },
  detailItemName: { fontSize: 16, fontWeight: '800', color: colors.text },
  detailQuantity: { ...typography.caption, marginTop: spacing.xs },
  detailPrice: { fontSize: 15, fontWeight: '800', color: colors.text },
  detailSummary: { backgroundColor: colors.background, borderRadius: radii.lg, padding: spacing.lg, marginVertical: spacing.lg },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: spacing.xs },
  summaryLabel: { ...typography.body, color: colors.textMuted },
  summaryValue: { ...typography.body },
  summaryDivider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  summaryTotal: { fontSize: 18, fontWeight: '900', color: colors.text },
  
  // Action buttons
  editActions: { gap: spacing.sm, marginTop: spacing.md },
  normalActions: { gap: spacing.sm },
  actionBtn: { alignSelf: 'stretch' },
  cancelBtn: { alignSelf: 'stretch' },
  deleteButton: { alignSelf: 'stretch' },
  
  // Inline stepper
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primarySoft, borderRadius: radii.pill, overflow: 'hidden' },
  stepperBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
  stepperText: { minWidth: 24, textAlign: 'center', fontWeight: '800', color: colors.text }
});
