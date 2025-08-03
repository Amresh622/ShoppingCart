import { useEffect, useState } from "react";

function ItemsPage({ token }) {
  const [items, setItems] = useState([]);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const isAdmin = localStorage.getItem("isAdmin") === "true" || localStorage.getItem("isAdmin") === "1";

  useEffect(() => {
    fetch("http://localhost:8080/items")
      .then((res) => res.json())
      .then(setItems)
      .catch(() => alert("Failed to load items"));
  }, []);

  const addToCart = async (itemId) => {
    const res = await fetch("http://localhost:8080/carts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ itemId }),
    });

    const data = await res.json();
    alert(res.ok ? data.message || "Added to cart" : data.error || "Error adding to cart");
  };

  const viewCart = async () => {
    const res = await fetch("http://localhost:8080/carts", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (res.ok) {
      alert(data.length === 0 ? "Cart is empty" : "🛒 Cart:\n" + data.map((i) => `- ${i.name} ₹${i.price}`).join("\n"));
    } else {
      alert(data.error || "Could not load cart");
    }
  };

  const checkout = async () => {
    const res = await fetch("http://localhost:8080/orders", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    alert(res.ok ? data.message || "Order placed!" : data.error || "Checkout failed");
  };

  const viewOrders = async () => {
    const res = await fetch("http://localhost:8080/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (res.ok) {
      alert(data.length === 0 ? "No past orders" : "📦 Orders:\n" + data.map((i) => `- ${i.name} ₹${i.price}`).join("\n"));
    } else {
      alert(data.error || "Could not fetch orders");
    }
  };

  const addItem = async () => {
    if (!newName || !newPrice) return alert("Enter name and price");

    const res = await fetch("http://localhost:8080/items", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: newName, price: newPrice }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Item added");
      setItems([...items, { id: Date.now(), name: newName, price: newPrice }]);
      setNewName("");
      setNewPrice("");
    } else {
      alert(data.error || "Failed to add item");
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div>
      <h2>🛍️ Items</h2>
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={logout}>🚪 Logout</button>
        <button onClick={checkout}>✅ Checkout</button>
        <button onClick={viewCart}>🛒 View Cart</button>
        <button onClick={viewOrders}>📦 View Orders</button>
      </div>

      {isAdmin && (
        <div style={{ marginBottom: "1rem" }}>
          <h3>➕ Add New Item (Admin)</h3>
          <input placeholder="Item name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <input placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} type="number" />
          <button onClick={addItem}>Add Item</button>
        </div>
      )}

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - ₹{item.price}
            <button onClick={() => addToCart(item.id)} style={{ marginLeft: "1rem" }}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemsPage;
