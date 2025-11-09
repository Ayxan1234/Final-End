import React, { useEffect, useState } from "react";
import axios from "axios";
import "./products.css";
import { Link } from "react-router-dom";

const API_URL = "https://678536e71ec630ca33a7b680.mockapi.io/product";

const Products = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(API_URL);
        setUsers(res.data);
      } catch (err) {
        console.error("API error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("🗑 İstifadəçini silmək istədiyinizə əminsiniz?");
    if (!confirmDelete) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id.toString() !== id.toString()));
      alert("✅ İstifadəçi silindi!");
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Silinmə əməliyyatı alınmadı!");
    }
  };


  const handleEdit = (user) => setEditing(user);

  const handleSave = async () => {
    const safeMoney = editing.money < 0 ? 0 : editing.money;
    const updatedUser = { ...editing, money: safeMoney };

    try {
      const res = await axios.put(`${API_URL}/${editing.id}`, updatedUser);
      setUsers((prev) => prev.map((u) => (u.id === editing.id ? res.data : u)));
      setEditing(null);
      alert("✅ Məlumat yeniləndi!");
    } catch (err) {
      console.error("Update error:", err);
      alert("❌ Yeniləmə alınmadı!");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="admin-home">
      <Link to={"/adminhome"}><h1>👥 User Management Dashboard</h1></Link>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <section className="admin-section">
        <h2>Manage Users</h2>
        <div className="user-grid">
          {filteredUsers.length === 0 ? (
            <p>No users found.</p>
          ) : (
            filteredUsers.map((user) =>
              editing?.id === user.id ? (
                <div className="user-card edit" key={user.id}>
                  <input
                    type="text"
                    value={editing.username}
                    onChange={(e) =>
                      setEditing({ ...editing, username: e.target.value })
                    }
                    placeholder="Username"
                  />
                  <input
                    type="email"
                    value={editing.email}
                    onChange={(e) =>
                      setEditing({ ...editing, email: e.target.value })
                    }
                    placeholder="Email"
                  />
                  <input
                    type="password"
                    value={editing.password}
                    onChange={(e) =>
                      setEditing({ ...editing, password: e.target.value })
                    }
                    placeholder="Password"
                  />
                  <input
                    type="number"
                    min="0"
                    value={editing.money}
                    onChange={(e) => {
                      const val = e.target.value < 0 ? 0 : e.target.value;
                      setEditing({ ...editing, money: val });
                    }}
                    placeholder="Money"
                  />
                  <div className="actions">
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
                </div>
              ) : (
                <div className="user-card" key={user.id}>
                  <h3>{user.username}</h3>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Password:</strong> {user.password}
                  </p>
                  <p>
                    <strong>Money:</strong> ${user.money}
                  </p>
                  <div className="actions">
                    <button
                      onClick={() => handleEdit(user)}
                      className="edit-btn"
                    >
                      ✏ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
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

export default Products;
