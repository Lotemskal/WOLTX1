import { useState } from "react";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
import { getCurrentUser } from "../services/authService";
import "./CartDrawer.css";

export default function CartDrawer({ isOpen, onClose }) {
  const {
    cart,
    cartRestaurant,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal
  } = useCart();

  const [isPlacing, setIsPlacing] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [useOtherAddress, setUseOtherAddress] = useState(false);
  const [otherAddress, setOtherAddress] = useState("");
  const user = getCurrentUser();

  const handlePlaceOrder = async () => {
    if (!cartRestaurant || cart.length === 0) return;
    const deliveryAddress = useOtherAddress ? otherAddress.trim() : user?.address?.trim();
    if (!deliveryAddress) {
      setOrderError("Please choose or enter a delivery address.");
      return;
    }
    setIsPlacing(true);
    setOrderError("");
    try {
      await placeOrder(cartRestaurant.id, cart);
      setIsSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
      setOrderError(err.message || "Failed to place order. Please try again.");
    } finally {
      setIsPlacing(false);
    }
  };

  if (!isOpen) return null;

  const subtotal = cartTotal / 100;
  const deliveryFee = cart.length > 0 ? 12.00 : 0;
  const total = subtotal + deliveryFee;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("cart-drawer-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="cart-drawer-backdrop" onClick={handleBackdropClick}>
      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title-group">
            <h3>Your Order</h3>
            {cartRestaurant && (
              <span className="cart-restaurant-name">from {cartRestaurant.name}</span>
            )}
          </div>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="cart-drawer-content">
          {isSuccess ? (
            <div className="cart-success-state">
              <div className="cart-success-icon">🎉</div>
              <h4>Order Placed!</h4>
              <p>Your order has been sent to the kitchen and will arrive shortly.</p>
              <button 
                className="checkout-btn" 
                style={{ marginTop: "32px", width: "100%", justifyContent: "center" }}
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="cart-empty-state">
              <div className="cart-empty-icon">🛒</div>
              <h4>Your cart is empty</h4>
              <p>Add items from a restaurant's menu to start your order.</p>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="cart-items-list">
                {cart.map((item) => {
                  const itemTotal = (item.priceCents * item.quantity) / 100;
                  return (
                    <div key={item.id} className="cart-item-row">
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-price">₪{itemTotal.toFixed(2)}</span>
                      </div>
                      
                      <div className="cart-item-actions">
                        <div className="cart-quantity-control">
                          <button
                            className="qty-btn minus"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            –
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button
                            className="qty-btn plus"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="cart-item-delete-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="cart-summary-section">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₪{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>₪{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span>₪{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Clear Cart link */}
              <button className="cart-clear-all-btn" onClick={clearCart}>
                Clear Cart
              </button>

              <div className="delivery-address-section">
                <h4>Delivery address</h4>
                <label className={`address-choice ${!useOtherAddress ? "selected" : ""}`}>
                  <input type="radio" name="delivery-address" checked={!useOtherAddress} onChange={() => { setUseOtherAddress(false); setOrderError(""); }} />
                  <span><strong>Saved address</strong><small>{user?.address || "No saved address"}</small></span>
                </label>
                <label className={`address-choice ${useOtherAddress ? "selected" : ""}`}>
                  <input type="radio" name="delivery-address" checked={useOtherAddress} onChange={() => { setUseOtherAddress(true); setOrderError(""); }} />
                  <span><strong>Use a different address</strong></span>
                </label>
                {useOtherAddress && (
                  <input
                    className="other-address-input"
                    type="text"
                    value={otherAddress}
                    onChange={(event) => { setOtherAddress(event.target.value); setOrderError(""); }}
                    placeholder="Street, number and city"
                    aria-label="Different delivery address"
                  />
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !isSuccess && (
          <div className="cart-drawer-footer">
            {orderError && (
              <div className="cart-error-banner">
                <span className="error-icon">⚠️</span>
                <span className="error-text">{orderError}</span>
              </div>
            )}
            <button 
              className="checkout-btn"
              disabled={isPlacing}
              onClick={handlePlaceOrder}
            >
              <span>{isPlacing ? "Placing Order..." : "Place Order to this address"}</span>
              <span className="checkout-total-badge">₪{total.toFixed(2)}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
