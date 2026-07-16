import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import MenuItemCard from '../components/MenuItemCard';
import { AppButton, AppInput, Screen } from '../components/ui';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { createProduct, deleteProduct, getRestaurantProducts, updateProduct, getRestaurantById } from '../services/api';
import { colors, spacing, typography, radii, shadows } from '../theme';
import { PRODUCTS } from '../data/catalog';

const adaptProduct = (product) => ({
  ...product,
  id: product.id || product._id,
  price: product.priceCents ? product.priceCents / 100 : (product.price || 0),
  image: product.image || PRODUCTS.find((item) => item.name === product.name)?.image,
});

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurantId, restaurantName = 'Restaurant' } = route.params || {};
  const { items, addItem, replaceCart, itemCount, subtotal } = useCart();
  const [lastAdded, setLastAdded] = useState('');
  
  // States
  const [restaurant, setRestaurant] = useState({ name: restaurantName });
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Management States
  const [manageModalVisible, setManageModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [actionError, setActionError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user, userToken } = useAuth();
  const { accent, managementMode } = usePreferences();

  // Load restaurant details
  useEffect(() => {
    let active = true;
    getRestaurantById(restaurantId, userToken)
      .then((data) => {
        if (active) setRestaurant(data);
      })
      .catch((err) => console.warn("Failed fetching restaurant detail:", err));
    return () => { active = false; };
  }, [restaurantId, userToken]);

  // Load menu items
  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getRestaurantProducts(restaurantId, userToken);
      if (Array.isArray(data) && data.length > 0) {
        let filtered = data;
        if (!managementMode || user?.isAdmin !== true) {
          filtered = data.filter((item) => item.isAvailable !== false);
        }
        setMenu(filtered.map(adaptProduct));
      } else {
        const mockMenu = PRODUCTS.filter((product) => String(product.restaurantId) === String(restaurantId));
        setMenu(mockMenu);
      }
    } catch (err) {
      console.warn("Failed fetching products from backend:", err);
      const mockMenu = PRODUCTS.filter((product) => String(product.restaurantId) === String(restaurantId));
      setMenu(mockMenu);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [restaurantId, userToken, managementMode]);

  const add = (item) => {
    const currentRestaurant = items[0];
    const isDifferentRestaurant = currentRestaurant && (
      currentRestaurant.restaurantId != null
        ? String(currentRestaurant.restaurantId) !== String(restaurantId)
        : currentRestaurant.restaurantName !== (restaurant.name || restaurantName)
    );

    if (isDifferentRestaurant) {
      Alert.alert(
        'Start a new order?',
        `Your cart contains items from ${currentRestaurant.restaurantName || 'another restaurant'}. You can only order from one restaurant at a time.`,
        [
          { text: 'Keep current cart', style: 'cancel' },
          {
            text: 'Clear and add',
            style: 'destructive',
            onPress: () => {
              replaceCart(item, restaurantId, restaurant.name || restaurantName);
              setLastAdded(`${item.name} added. Your previous cart was cleared.`);
            },
          },
        ],
      );
      return;
    }

    if (addItem(item, restaurantId, restaurant.name || restaurantName)) {
      setLastAdded(`${item.name} added to your cart`);
      return;
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formName.trim()) errors.name = 'Name is required.';
    if (!formPrice.trim()) errors.price = 'Price is required.';
    else {
      const priceNum = parseFloat(formPrice);
      if (isNaN(priceNum) || priceNum <= 0) {
        errors.price = 'Price must be a valid positive number.';
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProduct = async () => {
    if (!validateForm()) return;
    setSubmitting(true);
    setActionError('');
    try {
      const priceVal = parseFloat(formPrice);
      const productData = {
        name: formName.trim(),
        description: formDescription.trim(),
        priceCents: Math.round(priceVal * 100),
        category: formCategory.trim() || 'Mains',
      };

      if (editingProduct) {
        await updateProduct(restaurantId, editingProduct.id, productData, userToken);
      } else {
        await createProduct(restaurantId, productData, userToken);
      }

      setManageModalVisible(false);
      loadProducts();
    } catch (err) {
      setActionError(err.message || 'Operation failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = (product) => {
    Alert.alert(
      'Delete Product?',
      `Are you sure you want to permanently delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProduct(restaurantId, product.id, userToken);
              loadProducts();
            } catch (err) {
              Alert.alert('Error deleting product', err.message);
            }
          }
        }
      ]
    );
  };

  const triggerCreate = () => {
    setEditingProduct(null);
    setFormName('');
    setFormDescription('');
    setFormPrice('');
    setFormCategory('');
    setFormErrors({});
    setActionError('');
    setManageModalVisible(true);
  };

  const triggerEdit = (product) => {
    setEditingProduct(product);
    setFormName(product.name || '');
    setFormDescription(product.description || '');
    setFormPrice(String(product.price || ''));
    setFormCategory(product.category || '');
    setFormErrors({});
    setActionError('');
    setManageModalVisible(true);
  };

  return (
    <Screen contentStyle={styles.screen}>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={accent} />
          <Text style={styles.loadingText}>Loading menu...</Text>
        </View>
      ) : (
        <FlatList 
          data={menu} 
          keyExtractor={(item) => item.id} 
          renderItem={({ item }) => (
            <MenuItemCard 
              item={item} 
              quantity={items.find((cartItem) => cartItem.id === item.id)?.quantity || 0} 
              onAdd={() => add(item)} 
              onEdit={managementMode && user?.isAdmin === true ? () => triggerEdit(item) : undefined}
              onDelete={managementMode && user?.isAdmin === true ? () => handleDeleteProduct(item) : undefined}
            />
          )} 
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.eyebrow}>25–35 min · ₪12 delivery</Text>
              <Text style={styles.title}>{restaurant.name || restaurantName}</Text>
              <Text style={styles.subtitle}>{restaurant.description || 'Freshly made favorites, delivered to your door.'}</Text>
              {lastAdded ? (
                <View style={styles.notice}>
                  <Text style={styles.noticeText}>✓ {lastAdded}</Text>
                </View>
              ) : null}
              {managementMode && user?.isAdmin === true && (
                <AppButton 
                  title="＋ Add Menu Item" 
                  onPress={triggerCreate} 
                  style={styles.addProductBtn} 
                />
              )}
              <Text style={styles.menuTitle}>Menu</Text>
              {!loading && !menu.length ? <Text style={styles.empty}>No menu items available.</Text> : null}
            </View>
          } 
          contentContainerStyle={styles.list} 
          showsVerticalScrollIndicator={false} 
        />
      )}
      {itemCount > 0 && (!managementMode || user?.isAdmin !== true) ? (
        <View style={styles.footer}>
          <AppButton 
            title={`View cart (${itemCount}) · ₪${subtotal.toFixed(2)}`} 
            onPress={() => navigation.navigate('CartTab')} 
          />
        </View>
      ) : null}

      {/* Product management modal */}
      <Modal
        visible={manageModalVisible}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setManageModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <ScrollView contentContainerStyle={styles.modalScroll} keyboardShouldPersistTaps="handled">
            <View style={styles.modalSheet}>
              <View style={styles.sheetHandle} />
              <Text style={styles.modalTitle}>
                {editingProduct ? 'Edit Menu Item' : 'Add Menu Item'}
              </Text>
              
              {actionError ? (
                <View style={styles.modalError}>
                  <Text style={styles.modalErrorText}>{actionError}</Text>
                </View>
              ) : null}

              <AppInput
                label="Product Name"
                placeholder="e.g. Double Cheeseburger"
                value={formName}
                onChangeText={setFormName}
                error={formErrors.name}
              />
              <AppInput
                label="Description"
                placeholder="e.g. Two beef patties, cheddar cheese, pickles, lettuce, special sauce"
                value={formDescription}
                onChangeText={setFormDescription}
                error={formErrors.description}
              />
              <AppInput
                label="Price (₪)"
                placeholder="e.g. 48.50"
                value={formPrice}
                onChangeText={setFormPrice}
                error={formErrors.price}
                keyboardType="decimal-pad"
              />
              <AppInput
                label="Category / Tag"
                placeholder="e.g. Mains, Sides, Drinks, Desserts"
                value={formCategory}
                onChangeText={setFormCategory}
                error={formErrors.category}
              />

              <View style={styles.modalActions}>
                <AppButton
                  title={editingProduct ? 'Save Changes' : 'Add Item'}
                  loading={submitting}
                  onPress={handleSaveProduct}
                  style={styles.modalSubmitBtn}
                />
                <AppButton
                  title="Cancel"
                  variant="secondary"
                  disabled={submitting}
                  onPress={() => setManageModalVisible(false)}
                  style={styles.modalCancelBtn}
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({ 
  screen: { paddingHorizontal: 0 }, 
  list: { paddingHorizontal: spacing.lg, paddingBottom: 110 }, 
  header: { paddingTop: spacing.md }, 
  eyebrow: { ...typography.caption, color: colors.primaryPressed, fontWeight: '700', marginBottom: spacing.sm }, 
  title: { ...typography.screenTitle }, 
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm }, 
  notice: { backgroundColor: '#EAF8F1', padding: spacing.md, borderRadius: 12, marginTop: spacing.lg, marginBottom: spacing.sm }, 
  noticeText: { color: colors.success, fontWeight: '700' }, 
  addProductBtn: { marginTop: spacing.lg, alignSelf: 'stretch' },
  menuTitle: { ...typography.sectionTitle, marginTop: spacing.xl, marginBottom: spacing.md }, 
  empty: { ...typography.body, color: colors.textMuted, marginBottom: spacing.lg },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxl },
  loadingText: { marginTop: spacing.md, color: colors.textMuted, fontWeight: '600' },

  // Modal styles
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(16,24,40,0.55)' },
  modalScroll: { flexGrow: 1, justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: spacing.xl, paddingBottom: spacing.xxl, elevation: 20 },
  sheetHandle: { width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, alignSelf: 'center', marginBottom: spacing.xl },
  modalTitle: { ...typography.sectionTitle, fontSize: 24, marginBottom: spacing.lg },
  modalError: { padding: spacing.md, borderRadius: radii.sm, backgroundColor: colors.errorSoft, marginBottom: spacing.md },
  modalErrorText: { color: colors.error, fontWeight: '600' },
  modalActions: { marginTop: spacing.xl, gap: spacing.sm },
  modalSubmitBtn: { alignSelf: 'stretch' },
  modalCancelBtn: { alignSelf: 'stretch' }
});
