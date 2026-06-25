import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getToken } from "../services/authService";
import "./AdminPage.css";

// ─── API helpers ─────────────────────────────────────────────────────────────

function authHeaders() {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function apiRequest(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: authHeaders(),
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      msg = data.error || msg;
    } catch { /* empty */ }
    throw new Error(msg);
  }
  // Some endpoints return 201/204 with no body
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const navigate = useNavigate();

  // ── Restaurants state ──
  const [restaurants, setRestaurants] = useState([]);
  const [restoLoading, setRestoLoading] = useState(true);
  const [restoError, setRestoError] = useState("");
  const [restoSuccess, setRestoSuccess] = useState("");

  // ── New / edit restaurant form ──
  const [editingResto, setEditingResto] = useState(null); // null = creating new
  const [restoFormOpen, setRestoFormOpen] = useState(false);
  const [restoForm, setRestoForm] = useState({
    name: "",
    address: "",
    phone: "",
    description: "",
  });
  const [restoTouched, setRestoTouched] = useState({});
  const restoNameRef = useRef(null);

  // ── Products state ──
  const [selectedResto, setSelectedResto] = useState(null);
  const [products, setProducts] = useState([]);
  const [prodLoading, setProdLoading] = useState(false);
  const [prodError, setProdError] = useState("");
  const [prodSuccess, setProdSuccess] = useState("");

  // ── New / edit product form ──
  const [editingProd, setEditingProd] = useState(null);
  const [prodFormOpen, setProdFormOpen] = useState(false);
  const [prodForm, setProdForm] = useState({ name: "", description: "", priceCents: "", category: "" });
  const [prodTouched, setProdTouched] = useState({});
  const prodNameRef = useRef(null); // ← useRef requirement

  // ── Fetch all restaurants on mount ──
  useEffect(() => {
    fetchRestaurants();
  }, []);

  // ── Auto-focus form inputs when forms open ──
  useEffect(() => {
    if (restoFormOpen && restoNameRef.current) {
      restoNameRef.current.focus();
    }
  }, [restoFormOpen]);

  useEffect(() => {
    if (prodFormOpen && prodNameRef.current) {
      prodNameRef.current.focus();
    }
  }, [prodFormOpen]);

  async function fetchRestaurants() {
    setRestoLoading(true);
    setRestoError("");
    try {
      const data = await apiRequest("GET", "/api/restaurants");
      setRestaurants(data || []);
    } catch (err) {
      setRestoError(err.message);
    } finally {
      setRestoLoading(false);
    }
  }

  async function fetchProducts(restoId) {
    setProdLoading(true);
    setProdError("");
    try {
      const data = await apiRequest("GET", `/api/restaurants/${restoId}/products`);
      setProducts(data || []);
    } catch (err) {
      setProdError(err.message);
    } finally {
      setProdLoading(false);
    }
  }

  function handleRestoChange(e) {
  const { name, value } = e.target;

  setRestoForm((prev) => ({
    ...prev,
    [name]: value,
  }));
}

  function handleRestoBlur(field) {
    setRestoTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }

  const isRestoNameValid = restoForm.name.trim().length >= 2;
  const isRestoAddressValid = restoForm.address.trim().length >= 3;
  const isRestoPhoneValid = /^\d{10}$/.test(restoForm.phone.trim());

  const isRestoFormValid =
    isRestoNameValid && isRestoAddressValid && isRestoPhoneValid;

  // ── Restaurant CRUD ──

  function openNewRestoForm() {
  setEditingResto(null);
  setRestoForm({
    name: "",
    address: "",
    phone: "",
    description: "",
  });
  setRestoTouched({});
  setRestoFormOpen(true);
  setRestoSuccess("");
  setRestoError("");
}

  function openEditRestoForm(resto) {
  setEditingResto(resto);
  setRestoForm({
    name: resto.name || "",
    address: resto.address || "",
    phone: resto.phone || "",
    description: resto.description || "",
  });
  setRestoTouched({});
  setRestoFormOpen(true);
  setRestoSuccess("");
  setRestoError("");
}

 async function handleRestoSubmit(e) {
  e.preventDefault();

  setRestoTouched({
    name: true,
    address: true,
    phone: true,
  });

  if (!isRestoFormValid) return;

  const body = {
    name: restoForm.name.trim(),
    address: restoForm.address.trim(),
    phone: restoForm.phone.trim(),
    description: restoForm.description.trim(),
  };

  try {
    if (editingResto) {
      await apiRequest("PATCH", `/api/restaurants/${editingResto.id}`, body);
      setRestoSuccess(`Restaurant "${body.name}" updated successfully!`);
    } else {
      await apiRequest("POST", "/api/restaurants", body);
      setRestoSuccess(`Restaurant "${body.name}" created successfully!`);
    }

    setRestoFormOpen(false);
    fetchRestaurants();

    if (editingResto && selectedResto?.id === editingResto.id) {
      setSelectedResto((prev) => ({
        ...prev,
        ...body,
      }));
    }
  } catch (err) {
    setRestoError(err.message);
  }
}

  async function handleDeleteResto(resto) {
    if (!window.confirm(`Delete restaurant "${resto.name}"? This cannot be undone.`)) return;
    try {
      await apiRequest("DELETE", `/api/restaurants/${resto.id}`);
      setRestoSuccess(`Restaurant "${resto.name}" deleted.`);
      if (selectedResto?.id === resto.id) {
        setSelectedResto(null);
        setProducts([]);
      }
      fetchRestaurants();
    } catch (err) {
      setRestoError(err.message);
    }
  }

  function handleSelectResto(resto) {
    setSelectedResto(resto);
    setProdError("");
    setProdSuccess("");
    fetchProducts(resto.id);
    setProdFormOpen(false);
  }

  // ── Product CRUD ──

  function openNewProdForm() {
    setEditingProd(null);
    setProdForm({ name: "", description: "", priceCents: "", category: "" });
    setProdTouched({});
    setProdFormOpen(true);
    setProdSuccess("");
    setProdError("");
  }

  function openEditProdForm(prod) {
    setEditingProd(prod);
    setProdForm({
      name: prod.name || "",
      description: prod.description || "",
      priceCents: prod.priceCents !== undefined ? String(prod.priceCents) : "",
      category: prod.category || "",
    });
    setProdTouched({});
    setProdFormOpen(true);
    setProdSuccess("");
    setProdError("");
  }

  function handleProdChange(e) {
    const { name, value } = e.target;
    setProdForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleProdBlur(field) {
    setProdTouched((prev) => ({ ...prev, [field]: true }));
  }

  const isProdNameValid = prodForm.name.trim().length >= 2;
  const isProdPriceValid = /^\d+$/.test(prodForm.priceCents.trim()) && parseInt(prodForm.priceCents) > 0;
  const isProdFormValid = isProdNameValid && isProdPriceValid;

  async function handleProdSubmit(e) {
    e.preventDefault();
    if (!isProdFormValid || !selectedResto) return;

    const body = {
      name: prodForm.name.trim(),
      description: prodForm.description.trim(),
      priceCents: parseInt(prodForm.priceCents),
      category: prodForm.category.trim(),
    };

    try {
      if (editingProd) {
        await apiRequest("PATCH", `/api/restaurants/${selectedResto.id}/products/${editingProd.id}`, body);
        setProdSuccess(`Product "${body.name}" updated!`);
      } else {
        await apiRequest("POST", `/api/restaurants/${selectedResto.id}/products`, body);
        setProdSuccess(`Product "${body.name}" added to menu!`);
      }
      setProdFormOpen(false);
      fetchProducts(selectedResto.id);
    } catch (err) {
      setProdError(err.message);
    }
  }

  async function handleDeleteProd(prod) {
    if (!window.confirm(`Delete "${prod.name}" from the menu?`)) return;
    try {
      await apiRequest("DELETE", `/api/restaurants/${selectedResto.id}/products/${prod.id}`);
      setProdSuccess(`"${prod.name}" removed from menu.`);
      fetchProducts(selectedResto.id);
    } catch (err) {
      setProdError(err.message);
    }
  }

  // ── Render ──

  return (
    <div className="admin-page">
      <Navbar onSearch={() => {}} />

      <main className="admin-main">
        <div className="admin-header">
          <h1 className="admin-title">🍽️ Restaurant Management</h1>
          <p className="admin-subtitle">
            Create and manage restaurants and their menus.
          </p>
          <button className="admin-back-btn" onClick={() => navigate("/home")}>
            ← Back to Home
          </button>
        </div>

        <div className="admin-columns">
          {/* ── Left column: Restaurants ── */}
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Restaurants</h2>
              <button className="admin-add-btn" onClick={openNewRestoForm}>
                + New Restaurant
              </button>
            </div>

            {restoSuccess && <div className="admin-alert success">{restoSuccess}</div>}
            {restoError && <div className="admin-alert error">{restoError}</div>}

            {/* ── Inline create/edit form ── */}
            {restoFormOpen && (
              <form className="admin-inline-form" onSubmit={handleRestoSubmit}>
                <h3 className="admin-form-title">
                  {editingResto ? "Edit Restaurant" : "New Restaurant"}
                </h3>

                <div
                  className={`admin-form-group ${
                    restoTouched.name ? (isRestoNameValid ? "valid" : "invalid") : ""
                  }`}
                >
                  <label className="admin-label" htmlFor="restoName">
                    Restaurant Name *
                  </label>
                  <input
                    ref={restoNameRef}
                    id="restoName"
                    name="name"
                    type="text"
                    className="admin-input"
                    value={restoForm.name}
                    onChange={handleRestoChange}
                    onBlur={() => handleRestoBlur("name")}
                    placeholder="e.g. Salad Bowl"
                    required
                  />
                  {restoTouched.name && !isRestoNameValid && (
                    <span className="admin-validation-msg">
                      Restaurant name must be at least 2 characters.
                    </span>
                  )}
                </div>

                <div
                  className={`admin-form-group ${
                    restoTouched.address ? (isRestoAddressValid ? "valid" : "invalid") : ""
                  }`}
                >
                  <label className="admin-label" htmlFor="restoAddress">
                    Address *
                  </label>
                  <input
                    id="restoAddress"
                    name="address"
                    type="text"
                    className="admin-input"
                    value={restoForm.address}
                    onChange={handleRestoChange}
                    onBlur={() => handleRestoBlur("address")}
                    placeholder="e.g. Dizengoff 100, Tel Aviv"
                    required
                  />
                  {restoTouched.address && !isRestoAddressValid && (
                    <span className="admin-validation-msg">
                      Address is required.
                    </span>
                  )}
                </div>

                <div
                  className={`admin-form-group ${
                    restoTouched.phone ? (isRestoPhoneValid ? "valid" : "invalid") : ""
                  }`}
                >
                  <label className="admin-label" htmlFor="restoPhone">
                    Phone *
                  </label>
                  <input
                    id="restoPhone"
                    name="phone"
                    type="tel"
                    className="admin-input"
                    value={restoForm.phone}
                    onChange={handleRestoChange}
                    onBlur={() => handleRestoBlur("phone")}
                    placeholder="e.g. 0501234567"
                    required
                  />
                  <span className="admin-hint">
                    Phone must contain exactly 10 digits.
                  </span>
                  {restoTouched.phone && !isRestoPhoneValid && (
                    <span className="admin-validation-msg">
                      Phone must contain exactly 10 digits.
                    </span>
                  )}
                </div>

                <div className="admin-form-group">
                  <label className="admin-label" htmlFor="restoDescription">
                    Description
                  </label>
                  <input
                    id="restoDescription"
                    name="description"
                    type="text"
                    className="admin-input"
                    value={restoForm.description}
                    onChange={handleRestoChange}
                    placeholder="Optional short description"
                  />
                </div>

                <div className="admin-form-actions">
                  <button
                    type="submit"
                    className="admin-submit-btn"
                    disabled={!isRestoFormValid}
                  >
                    {editingResto ? "Save Changes" : "Create Restaurant"}
                  </button>

                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={() => setRestoFormOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* ── Restaurant list ── */}
            {restoLoading ? (
              <p className="admin-loading">Loading restaurants…</p>
            ) : restaurants.length === 0 ? (
              <p className="admin-empty">No restaurants yet. Create one above!</p>
            ) : (
              <ul className="admin-list">
                {restaurants.map((r) => (
                  <li
                    key={r.id}
                    className={`admin-list-item ${selectedResto?.id === r.id ? "selected" : ""}`}
                    onClick={() => handleSelectResto(r)}
                  >
                    <span className="admin-list-name">🏪 {r.name}</span>
                    <div className="admin-list-actions">
                      <button
                        className="admin-edit-btn"
                        title="Edit restaurant"
                        onClick={(e) => { e.stopPropagation(); openEditRestoForm(r); }}
                      >
                        ✏️
                      </button>
                      <button
                        className="admin-delete-btn"
                        title="Delete restaurant"
                        onClick={(e) => { e.stopPropagation(); handleDeleteResto(r); }}
                      >
                        🗑️
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* ── Right column: Products ── */}
          <section className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">
                {selectedResto ? `Menu: ${selectedResto.name}` : "Menu Items"}
              </h2>
              {selectedResto && (
                <button className="admin-add-btn" onClick={openNewProdForm}>
                  + Add Item
                </button>
              )}
            </div>

            {!selectedResto ? (
              <p className="admin-empty">
                👈 Select a restaurant on the left to manage its menu.
              </p>
            ) : (
              <>
                {prodSuccess && <div className="admin-alert success">{prodSuccess}</div>}
                {prodError && <div className="admin-alert error">{prodError}</div>}

                {/* ── Inline create/edit product form ── */}
                {prodFormOpen && (
                  <form className="admin-inline-form" onSubmit={handleProdSubmit}>
                    <h3 className="admin-form-title">
                      {editingProd ? "Edit Menu Item" : "New Menu Item"}
                    </h3>

                    {/* Name */}
                    <div className={`admin-form-group ${prodTouched.name ? (isProdNameValid ? "valid" : "invalid") : ""}`}>
                      <label className="admin-label" htmlFor="prodName">Item Name *</label>
                      <input
                        ref={prodNameRef}
                        id="prodName"
                        name="name"
                        type="text"
                        className="admin-input"
                        value={prodForm.name}
                        onChange={handleProdChange}
                        onBlur={() => handleProdBlur("name")}
                        placeholder="e.g. Margherita Pizza"
                        required
                      />
                      {prodTouched.name && !isProdNameValid && (
                        <span className="admin-validation-msg">Name must be at least 2 characters.</span>
                      )}
                    </div>

                    {/* Description */}
                    <div className="admin-form-group">
                      <label className="admin-label" htmlFor="prodDesc">Description</label>
                      <input
                        id="prodDesc"
                        name="description"
                        type="text"
                        className="admin-input"
                        value={prodForm.description}
                        onChange={handleProdChange}
                        placeholder="Short description of the dish"
                      />
                    </div>

                    {/* Price in agorot (cents) */}
                    <div className={`admin-form-group ${prodTouched.priceCents ? (isProdPriceValid ? "valid" : "invalid") : ""}`}>
                      <label className="admin-label" htmlFor="prodPrice">Price (agorot) *</label>
                      <input
                        id="prodPrice"
                        name="priceCents"
                        type="number"
                        min="1"
                        className="admin-input"
                        value={prodForm.priceCents}
                        onChange={handleProdChange}
                        onBlur={() => handleProdBlur("priceCents")}
                        placeholder="e.g. 4900 = ₪49.00"
                        required
                      />
                      <span className="admin-hint">
                        {isProdPriceValid
                          ? `= ₪${(parseInt(prodForm.priceCents) / 100).toFixed(2)}`
                          : "Enter price in agorot (e.g. 4900 for ₪49.00)"}
                      </span>
                      {prodTouched.priceCents && !isProdPriceValid && (
                        <span className="admin-validation-msg">Enter a valid price in agorot (positive whole number).</span>
                      )}
                    </div>

                    {/* Category */}
                    <div className="admin-form-group">
                      <label className="admin-label" htmlFor="prodCategory">Category</label>
                      <select
                        id="prodCategory"
                        name="category"
                        className="admin-input"
                        value={prodForm.category}
                        onChange={handleProdChange}
                      >
                        <option value="">— Select category —</option>
                        <option value="Pizza">Pizza</option>
                        <option value="Burgers">Burgers</option>
                        <option value="Salads">Salads</option>
                        <option value="Desserts">Desserts</option>
                        <option value="Spicy">Spicy</option>
                        <option value="Drinks">Drinks</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="admin-form-actions">
                      <button
                        type="submit"
                        className="admin-submit-btn"
                        disabled={!isProdFormValid}
                      >
                        {editingProd ? "Save Changes" : "Add to Menu"}
                      </button>
                      <button
                        type="button"
                        className="admin-cancel-btn"
                        onClick={() => setProdFormOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* ── Product list ── */}
                {prodLoading ? (
                  <p className="admin-loading">Loading menu…</p>
                ) : products.length === 0 ? (
                  <p className="admin-empty">No menu items yet. Add one above!</p>
                ) : (
                  <ul className="admin-list products-list">
                    {products.map((p) => (
                      <li key={p.id} className="admin-list-item product-item">
                        <div className="admin-prod-info">
                          <span className="admin-prod-name">{p.name}</span>
                          {p.category && <span className="admin-prod-badge">{p.category}</span>}
                          <span className="admin-prod-price">
                            ₪{(p.priceCents / 100).toFixed(2)}
                          </span>
                          {p.description && (
                            <span className="admin-prod-desc">{p.description}</span>
                          )}
                        </div>
                        <div className="admin-list-actions">
                          <button
                            className="admin-edit-btn"
                            title="Edit item"
                            onClick={() => openEditProdForm(p)}
                          >
                            ✏️
                          </button>
                          <button
                            className="admin-delete-btn"
                            title="Remove item"
                            onClick={() => handleDeleteProd(p)}
                          >
                            🗑️
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
