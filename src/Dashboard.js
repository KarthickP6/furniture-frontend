import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Dashboard({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Modern Chair",
      price: 4999,
      image: "https://images.unsplash.com/photo-1582582429416-3c2b3a5d6c3b"
    },
    {
      id: 2,
      name: "Wooden Table",
      price: 12499,
      image: "https://images.unsplash.com/photo-1567016526105-22da7c130d3b"
    },
    {
      id: 3,
      name: "Comfort Sofa",
      price: 24999,
      image: "https://images.unsplash.com/photo-1585559605152-34c6f4b87f9a"
    }
  ];

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
  };

  return (
    <div>
      <nav className="navbar">
        <h2>FurniStyle</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span style={{marginRight:"15px"}}>
            {localStorage.getItem("userName") || localStorage.getItem("loggedInUser")}
          </span>
          <button
            onClick={() => navigate("/users")}
            style={{
              padding: "8px 15px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            👥 Users
          </button>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <section className="products">
        <h2>Our Products</h2>
        <div className="product-grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>
                {new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR"
                }).format(item.price)}
              </p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;