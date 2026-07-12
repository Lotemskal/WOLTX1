import React, { useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, AppInput, Screen } from '../components/ui';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { usePreferences } from '../context/PreferencesContext';

export default function CartScreen({ navigation }) {
  const { items, changeQuantity, removeItem, clearCart, subtotal, itemCount } = useCart();
  const { user, userToken } = useAuth();
  const { accent } = usePreferences();
  const [addressModal, setAddressModal] = useState(false);
  const [useOtherAddress, setUseOtherAddress] = useState(false);
  const [otherAddress, setOtherAddress] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(null);
  const delivery = items.length ? 12 : 0;
  const total = subtotal + delivery;
  const checkout = () => {
    const restaurantKeys = [...new Set(items.map((item) => item.restaurantId != null ? `id:${item.restaurantId}` : `name:${item.restaurantName}`))];
    if (restaurantKeys.length > 1) {
      Alert.alert(
        'Items from different restaurants',
        'One order can contain items from only one restaurant. Clear this old cart and start a new order.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Clear cart', style: 'destructive', onPress: clearCart },
        ],
      );
      return;
    }
    setOrderError('');
    setAddressModal(true);
  };
  const placeOrder = async () => {
    const address = useOtherAddress ? otherAddress.trim() : user?.address;
    if (!address) { setOrderError('Enter a delivery address before placing the order.'); return; }
    const restaurantIds = [...new Set(items.map((item) => item.restaurantId))];
    if (restaurantIds.length !== 1) { setOrderError('Please order from one restaurant at a time.'); return; }
    setPlacingOrder(true); setOrderError('');
    try {
      await createOrder({ restaurantId: restaurantIds[0], products: items.map(({ id, quantity }) => ({ id, quantity })) }, userToken);
      setAddressModal(false);
      setOrderSuccess({ address });
    } catch (error) {
      setOrderError(error.message);
    } finally {
      setPlacingOrder(false);
    }
  };
  if (!items.length) return <Screen><Text style={styles.title}>Your cart</Text><View style={styles.empty}><View style={styles.emptyIcon}><Ionicons name="basket-outline" size={42} color={colors.primary} /></View><Text style={styles.emptyTitle}>Nothing here yet</Text><Text style={styles.emptyText}>Explore nearby restaurants and add something delicious.</Text><AppButton title="Browse restaurants" onPress={() => navigation.navigate('HomeTab')} style={styles.browse} /></View></Screen>;
  return <Screen contentStyle={styles.screen}><View style={styles.heading}><View><Text style={styles.title}>Your cart</Text><Text style={styles.subtitle}>{itemCount} {itemCount === 1 ? 'item' : 'items'}</Text></View><Pressable accessibilityRole="button" onPress={() => Alert.alert('Clear cart?', 'All items will be removed.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Clear', style: 'destructive', onPress: clearCart }])}><Text style={styles.clear}>Clear</Text></Pressable></View>
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>{items.map((item) => <View key={item.id} style={styles.card}><Image source={item.image} style={styles.image} /><View style={styles.info}><Text style={styles.itemName}>{item.name}</Text><Text style={styles.restaurant}>{item.restaurantName}</Text><Text style={styles.price}>₪{(item.price * item.quantity).toFixed(2)}</Text><View style={styles.actions}><View style={styles.stepper}><QuantityButton icon="remove" label={`Remove one ${item.name}`} onPress={() => changeQuantity(item.id, -1)} /><Text style={styles.quantity}>{item.quantity}</Text><QuantityButton icon="add" label={`Add one ${item.name}`} onPress={() => changeQuantity(item.id, 1)} /></View><Pressable accessibilityRole="button" accessibilityLabel={`Remove ${item.name} from cart`} onPress={() => removeItem(item.id)}><Ionicons name="trash-outline" size={21} color={colors.error} /></Pressable></View></View></View>)}
      <View style={styles.summary}><Row label="Subtotal" value={`₪${subtotal.toFixed(2)}`} /><Row label="Delivery fee" value={`₪${delivery.toFixed(2)}`} /><View style={styles.line} /><Row label="Total" value={`₪${total.toFixed(2)}`} strong /></View></ScrollView>
    <View style={styles.footer}><AppButton title={`Choose address · ₪${total.toFixed(2)}`} onPress={checkout} accessibilityLabel="Choose delivery address" /></View>
    <Modal visible={addressModal} transparent animationType="slide" statusBarTranslucent onRequestClose={() => setAddressModal(false)}><View style={styles.overlay}><View style={styles.sheet}><View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>Where should we deliver?</Text><Text style={styles.sheetHelper}>Confirm your saved address or choose another location.</Text>{orderError ? <View style={styles.orderError}><Text style={styles.orderErrorText}>{orderError}</Text></View> : null}<Pressable accessibilityRole="radio" accessibilityState={{ checked: !useOtherAddress }} onPress={() => { setUseOtherAddress(false); setOrderError(''); }} style={[styles.addressOption, !useOtherAddress && styles.addressSelected]}><Ionicons name="home-outline" size={23} color={colors.primary} /><View style={styles.addressCopy}><Text style={styles.addressTitle}>Saved address</Text><Text style={styles.addressText}>{user?.address || 'No saved address'}</Text></View>{!useOtherAddress ? <Ionicons name="checkmark-circle" size={24} color={colors.success} /> : null}</Pressable><Pressable accessibilityRole="radio" accessibilityState={{ checked: useOtherAddress }} onPress={() => { setUseOtherAddress(true); setOrderError(''); }} style={[styles.addressOption, useOtherAddress && styles.addressSelected]}><Ionicons name="location-outline" size={23} color={colors.primary} /><Text style={styles.addressTitle}>Use a different address</Text>{useOtherAddress ? <Ionicons name="checkmark-circle" size={24} color={colors.success} /> : null}</Pressable>{useOtherAddress ? <AppInput label="Delivery address" placeholder="Street, number and city" value={otherAddress} onChangeText={(value) => { setOtherAddress(value); setOrderError(''); }} autoFocus /> : null}<AppButton title="Place order" loading={placingOrder} onPress={placeOrder} /><AppButton title="Cancel" variant="secondary" disabled={placingOrder} onPress={() => setAddressModal(false)} style={styles.cancel} /></View></View></Modal>
    <Modal visible={Boolean(orderSuccess)} transparent animationType="fade" statusBarTranslucent onRequestClose={() => { clearCart(); setOrderSuccess(null); navigation.navigate('OrdersTab'); }}>
      <View style={styles.successOverlay}>
        <View style={styles.successCard}>
          <View style={[styles.woltBadge, { backgroundColor: accent }]}><Text style={styles.woltLetter}>W</Text></View>
          <Text style={[styles.woltTag, { color: accent }]}>WOLT</Text>
          <View style={styles.successCheck}><Ionicons name="checkmark" size={34} color={colors.white} /></View>
          <Text style={styles.successTitle}>Order confirmed!</Text>
          <Text style={styles.successText}>Your order is being prepared and will be delivered to</Text>
          <View style={styles.successAddress}><Ionicons name="location" size={18} color={accent} /><Text style={styles.successAddressText}>{orderSuccess?.address}</Text></View>
          <AppButton title="View my orders" onPress={() => { clearCart(); setOrderSuccess(null); navigation.navigate('OrdersTab'); }} style={styles.successPrimary} />
          <AppButton title="Continue browsing" variant="secondary" onPress={() => { clearCart(); setOrderSuccess(null); navigation.navigate('HomeTab'); }} style={styles.cancel} />
        </View>
      </View>
    </Modal>
  </Screen>;
}
function QuantityButton({ icon, label, onPress }) { return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.quantityButton, pressed && styles.pressed]}><Ionicons name={icon} size={18} color={colors.primaryPressed} /></Pressable>; }
function Row({ label, value, strong }) { return <View style={styles.row}><Text style={strong ? styles.strong : styles.muted}>{label}</Text><Text style={strong ? styles.strong : styles.rowValue}>{value}</Text></View>; }
const styles = StyleSheet.create({ screen: { paddingHorizontal: 0 }, heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: spacing.lg, marginVertical: spacing.lg }, title: { ...typography.screenTitle }, subtitle: { ...typography.caption, marginTop: spacing.xs }, clear: { color: colors.error, fontWeight: '700', padding: spacing.sm }, scroll: { paddingHorizontal: spacing.lg, paddingBottom: 110 }, card: { flexDirection: 'row', padding: spacing.md, marginBottom: spacing.md, backgroundColor: colors.surface, borderRadius: radii.lg, ...shadows.card }, image: { width: 92, height: 112, borderRadius: radii.md }, info: { flex: 1, marginLeft: spacing.md }, itemName: { fontSize: 17, fontWeight: '800', color: colors.text }, restaurant: { ...typography.caption, marginTop: 2 }, price: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: spacing.sm }, actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md }, stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primarySoft, borderRadius: radii.pill }, quantityButton: { width: 36, height: 34, alignItems: 'center', justifyContent: 'center' }, pressed: { opacity: 0.55 }, quantity: { minWidth: 26, textAlign: 'center', color: colors.text, fontWeight: '800' }, summary: { marginTop: spacing.md, padding: spacing.lg, backgroundColor: colors.surface, borderRadius: radii.lg }, row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: spacing.sm }, muted: { ...typography.body, color: colors.textMuted }, rowValue: { ...typography.body }, strong: { fontSize: 18, fontWeight: '800', color: colors.text }, line: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm }, footer: { position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 10, elevation: 10, padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border }, empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: spacing.xxxl }, emptyIcon: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl }, emptyTitle: { ...typography.sectionTitle }, emptyText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm, maxWidth: 300 }, browse: { marginTop: spacing.xl, alignSelf: 'stretch' }, overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(16,24,40,0.45)' }, sheet: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: spacing.xl, paddingBottom: spacing.xxl, elevation: 20 }, sheetHandle: { width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, alignSelf: 'center', marginBottom: spacing.xl }, sheetTitle: { ...typography.sectionTitle, fontSize: 24 }, sheetHelper: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm, marginBottom: spacing.lg }, orderError: { padding: spacing.md, borderRadius: radii.sm, backgroundColor: colors.errorSoft, marginBottom: spacing.md }, orderErrorText: { color: colors.error, fontWeight: '600' }, addressOption: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.lg, marginBottom: spacing.md }, addressSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft }, addressCopy: { flex: 1 }, addressTitle: { fontSize: 16, fontWeight: '700', color: colors.text, flex: 1 }, addressText: { ...typography.caption, marginTop: spacing.xs }, cancel: { marginTop: spacing.sm }, successOverlay: { flex: 1, justifyContent: 'center', padding: spacing.xl, backgroundColor: 'rgba(16,24,40,0.62)' }, successCard: { alignItems: 'center', backgroundColor: colors.surface, borderRadius: 28, padding: spacing.xl, elevation: 24, ...shadows.card }, woltBadge: { width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center' }, woltLetter: { color: colors.white, fontSize: 32, fontWeight: '900', fontStyle: 'italic' }, woltTag: { fontSize: 14, fontWeight: '900', letterSpacing: 3, marginTop: spacing.sm }, successCheck: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.success, marginTop: spacing.xl }, successTitle: { ...typography.screenTitle, fontSize: 27, marginTop: spacing.lg }, successText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm }, successAddress: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, alignSelf: 'stretch', justifyContent: 'center', backgroundColor: colors.primarySoft, borderRadius: radii.md, padding: spacing.md, marginVertical: spacing.lg }, successAddressText: { color: colors.text, fontWeight: '700', flexShrink: 1 }, successPrimary: { alignSelf: 'stretch' } });
