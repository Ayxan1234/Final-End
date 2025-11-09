import React, { useEffect, useState } from "react";
import axios from "axios";
import "./adminhome.css";

const API_URL = "https://678536e71ec630ca33a7b680.mockapi.io/person";
const USERS_KEY = "users";

const AdminHome = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem(USERS_KEY)) || []
  );
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [newProduct, setNewProduct] = useState({
    id: "",
    name: "",
    price: "",
    brand: "",
    type: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(API_URL);
        const formatted = res.data.map((item) => ({
          id: item.id,
          name: item.title,
          price: item.next_price,
          brand: item.additional_information.brand,
          type: item.categories[0] || "",
          image: item.image,
          description: item.description,
        }));
        setProducts(formatted);
      } catch (err) {
        console.error("API error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAdd = async () => {
    if (!newProduct.name || !newProduct.price)
      return alert("Name and price are required!");

    try {
      const res = await axios.post(API_URL, {
        title: newProduct.name,
        next_price: newProduct.price,
        additional_information: { brand: newProduct.brand },
        categories: [newProduct.type],
        image: newProduct.image,
        description: newProduct.description,
      });

      const addedProduct = {
        id: res.data.id,
        name: res.data.title,
        price: res.data.next_price,
        brand: res.data.additional_information.brand,
        type: res.data.categories[0] || "",
        image: res.data.image,
        description: res.data.description,
      };

      setProducts((prev) => [...prev, addedProduct]);
      setNewProduct({
        name: "",
        price: "",
        brand: "",
        type: "",
        image: "",
        description: "",
      });
      alert("✅ Product added!");
    } catch (err) {
      console.error("Add error:", err);
      alert("❌ Failed to add product");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "🗑 Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    try {
      console.log("Deleting id:", id);
      await axios.delete(`${API_URL}/${id}`);
      setProducts((prev) => prev.filter((item) => item.id.toString() !== id.toString()));
      alert("✅ Product deleted successfully!");
    } catch (error) {
      console.error("❌ Delete error:", error);
      alert("❌ Failed to delete product. Check API or ID!");
    }
  };

  const handleEdit = (item) => setEditing(item);

  const handleSave = async () => {
    try {
      const payload = {
        title: editing.name,
        next_price: editing.price,
        additional_information: { brand: editing.brand },
        categories: [editing.type],
        image: editing.image,
        description: editing.description,
      };
      const res = await axios.put(`${API_URL}/${editing.id}`, payload);
      const updatedProduct = {
        id: res.data.id,
        name: res.data.title,
        price: res.data.next_price,
        brand: res.data.additional_information.brand,
        type: res.data.categories[0] || "",
        image: res.data.image,
        description: res.data.description,
      };
      setProducts((prev) =>
        prev.map((p) => (p.id === editing.id ? updatedProduct : p))
      );
      setEditing(null);
      alert("✅ Product updated!");
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="admin-home">
      <h1>💄 Cosmetics Admin Dashboard</h1>
      <section className="admin-section">
        <h2>Add New Product</h2>
        <div className="add-form">
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Brand"
            value={newProduct.brand}
            onChange={(e) =>
              setNewProduct({ ...newProduct, brand: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Type (e.g. Lipstick, Cream)"
            value={newProduct.type}
            onChange={(e) =>
              setNewProduct({ ...newProduct, type: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />
          <textarea
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          ></textarea>
          <button className="add-btn" onClick={handleAdd}>
             Add Product
          </button>
        </div>
      </section>

  
      <section className="admin-section">
        <h2>Manage Cosmetics</h2>
        <div className="product-grid">
          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            products.map((item) =>
              editing?.id === item.id ? (
                <div className="product-card edit" key={item.id}>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                  />
                  <input
                    type="number"
                    value={editing.price}
                    onChange={(e) =>
                      setEditing({ ...editing, price: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    value={editing.brand}
                    onChange={(e) =>
                      setEditing({ ...editing, brand: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    value={editing.type}
                    onChange={(e) =>
                      setEditing({ ...editing, type: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    value={editing.image}
                    onChange={(e) =>
                      setEditing({ ...editing, image: e.target.value })
                    }
                  />
                  <textarea
                    value={editing.description}
                    onChange={(e) =>
                      setEditing({ ...editing, description: e.target.value })
                    }
                  />
                  <button onClick={handleSave} className="save-btn">
                    💾 Save
                  </button>
                  <button
                    onClick={() => setEditing(null)}
                    className="cancel-btn"
                  >
                    ❌ Cancel
                  </button>
                </div>
              ) : (
                <div className="product-card" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  <p className="brand">Brand: {item.brand}</p>
                  <p className="type">Type: {item.type}</p>
                  <p className="price">${item.price}</p>
                  <p className="desc">{item.description}</p>
                  <div className="actions">
                    <button
                      onClick={() => handleEdit(item)}
                      className="edit-btn"
                    >
                      ✏ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="delete-btn"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminHome;
