import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Pages/Login";
import Signup from "./components/Pages/Signup";
import { productsData } from "./data/products";

/* ===================== COMPONENTS ===================== */

const Sidebar = ({ onLogout }) => (
  <div style={{
    width: 250,
    background: "linear-gradient(135deg, #0b1220 0%, #1e293b 100%)",
    color: "#fff",
    minHeight: "100vh",
    padding: 20,
    boxShadow: "2px 0 10px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column"
  }}>
    <h2 style={{ marginBottom: 30, fontSize: 24, fontWeight: "bold" }}>Ecom</h2>
    <p style={{ fontSize: 12, opacity: 0.7, marginBottom: 5 }}>Logged in as:</p>
    <p style={{ marginBottom: 30, fontWeight: 500 }}>gg@gmail.com</p>

    <nav style={{ display: "flex", flexDirection: "column", gap: 15, marginBottom: "auto" }}>
      <Link to="/products" style={{
        color: "#fff",
        textDecoration: "none",
        padding: 12,
        borderRadius: 8,
        transition: "background 0.3s",
        background: "rgba(255,255,255,0.1)",
        fontWeight: 500
      }}>📦 Products</Link>
      <Link to="/users" style={{
        color: "#fff",
        textDecoration: "none",
        padding: 12,
        borderRadius: 8,
        transition: "background 0.3s",
        background: "rgba(255,255,255,0.1)",
        fontWeight: 500
      }}>👥 Users</Link>
    </nav>

    <button onClick={onLogout} style={{
      padding: 12,
      background: "#ef4444",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      fontWeight: 600,
      transition: "background 0.3s"
    }} onMouseOver={(e) => e.target.style.background = "#dc2626"} onMouseOut={(e) => e.target.style.background = "#ef4444"}>Logout</button>
  </div>
);

const ProductCard = ({ p }) => (
  <div style={{
    background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    borderRadius: 12,
    padding: 16,
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    overflow: "hidden"
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-5px)";
    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
  }}>
    <img src={p.image} alt={p.name} style={{
      width: "100%",
      height: 200,
      objectFit: "cover",
      borderRadius: 8,
      marginBottom: 12
    }} />
    <h3 style={{ color: "#fff", fontSize: 18, marginBottom: 8, fontWeight: 600 }}>{p.name}</h3>
    <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 4 }}>{p.brand} • {p.category}</p>
    <p style={{ color: "#facc15", fontSize: 16, marginBottom: 8 }}>⭐ {p.rating}</p>
    <p style={{ color: "#10b981", fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>₹{p.price}</p>
    <button style={{
      width: "100%",
      padding: 10,
      background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      fontWeight: 600,
      cursor: "pointer",
      transition: "background 0.3s"
    }}
    onMouseOver={(e) => e.target.style.background = "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)"}
    onMouseOut={(e) => e.target.style.background = "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"}>
      Add to Cart
    </button>
  </div>
);

/* ===================== PAGES ===================== */

const Products = () => {
  const [rating, setRating] = useState("all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const categories = ["all", ...new Set(productsData.map(p => p.category))];

  const filtered = productsData
    .filter(p => rating === "all" || p.rating >= rating)
    .filter(p => category === "all" || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ flex: 1, padding: 20, background: "#020617", minHeight: "100vh" }}>
      <h1 style={{ color: "#fff", fontSize: 32, marginBottom: 30, fontWeight: "bold" }}>Products</h1>

      <div style={{ display: "flex", gap: 20, marginBottom: 30, flexWrap: "wrap", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#1e293b",
            color: "#fff",
            fontSize: 16,
            minWidth: 250
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#1e293b",
            color: "#fff",
            fontSize: 16
          }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat === "all" ? "All Categories" : cat}</option>
          ))}
        </select>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          style={{
            padding: 12,
            borderRadius: 8,
            border: "1px solid #374151",
            background: "#1e293b",
            color: "#fff",
            fontSize: 16
          }}
        >
          <option value="all">All Ratings</option>
          <option value="4">4 ⭐ & above</option>
          <option value="4.5">4.5 ⭐ & above</option>
        </select>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 20
      }}>
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: "#9ca3af", textAlign: "center", fontSize: 18, marginTop: 50 }}>
          No products found matching your criteria.
        </p>
      )}
    </div>
  );
};

const Users = () => (
  <div style={{
    flex: 1,
    padding: 20,
    background: "#020617",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  }}>
    <h1 style={{ color: "#fff", fontSize: 32, marginBottom: 20, fontWeight: "bold" }}>Users</h1>
    <div style={{
      background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
      borderRadius: 12,
      padding: 40,
      textAlign: "center",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
      maxWidth: 500
    }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>👥</div>
      <p style={{ color: "#9ca3af", fontSize: 18 }}>
        User management dashboard coming soon!
      </p>
      <p style={{ color: "#64748b", fontSize: 14, marginTop: 10 }}>
        This section will display user analytics, profiles, and management tools.
      </p>
    </div>
  </div>
);

/* ===================== APP ===================== */

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {loggedIn ? (
        <div style={{
          display: "flex",
          background: "linear-gradient(135deg, #020617 0%, #0f172a 100%)",
          minHeight: "100vh"
        }}>
          <Sidebar onLogout={() => setLoggedIn(false)} />

          <Routes>
            <Route path="/products" element={<Products />} />
            <Route path="/users" element={<Users />} />
            <Route path="*" element={<Navigate to="/products" />} />
          </Routes>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
