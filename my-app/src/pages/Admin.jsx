import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import HomeLayouts from '../layouts/HomeLayouts';
import './Admin.css'; // Import file CSS


const API_URL = `${import.meta.env.VITE_API_URL}/products`;

export default function Admin() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({ courseTitle: "", price: "", courseHeadline: "" });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);
    

    // --- Logika API ---
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(API_URL);
            setProducts(data);
        } catch (error) {
            console.error("Gagal mengambil data produk:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`${API_URL}/${editingId}`, form);
                alert("Produk berhasil diperbarui!");
            } else {
                await axios.post(API_URL, form);
                alert("Produk berhasil ditambahkan!");
            }
            resetForm();
            fetchProducts();
        } catch (error) {
            console.error("Gagal menyimpan produk:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin ingin menghapus produk ini?")) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                fetchProducts();
            } catch (error) {
                console.error("Gagal menghapus produk:", error);
            }
        }
    };

    // --- Helper Fungsi ---
    const handleEdit = (product) => {
        setForm({ 
            
            id : product.id,
            courseTitle : product.courseTitle,
            courseHeadline : product.courseHeadline,
            instructorImg : product.instructorImg,
            instructorName : product.instructorName,
            instructorRole : product.instructorRole,
            price :  product.price,
            thumbnail : product.thumbnail,
            
            // title: product.title, 
            // price: product.price, 
            // subtitle: product.subtitle 
        });
        setEditingId(product.id);
    };

    const resetForm = () => {
        setForm({ courseTitle: "", price: "", courseHeadline: "" });
        // setForm({ title: "", price: "", subtitle: "" });
        setEditingId(null);
    };

    const filteredProducts = (products && Array.isArray(products)) 
    ? products.filter((product) => product.courseTitle.toLowerCase().includes(search.toLowerCase()))
    : [];

    return (
        <HomeLayouts>
            <div className="admin-container">
                <header className="admin-header">
                    <Link to="/" className="back-button">
                        &#10094;
                    </Link>
                    <h1>Admin Produk</h1>
                </header>

                {/* Form Input Section */}
                <section className="form-section">
                    <form onSubmit={handleSubmit}>
                        <input 
                            type="text" name="courseTitle" placeholder="Judul Produk" 
                            value={form.courseTitle} onChange={(e) => setForm({...form, courseTitle: e.target.value})}
                            required 
                        />
                        <input 
                            type="text" name="courseHeadline" placeholder="Subjudul" 
                            value={form.courseHeadline} onChange={(e) => setForm({...form, courseHeadline: e.target.value})}
                        />
                        <input 
                            type="number" name="price" placeholder="Harga" 
                            value={form.price} onChange={(e) => setForm({...form, price: e.target.value})}
                            required 
                        />
                        <button type="submit" className={editingId ? "btn-update" : "btn-add"}>
                            {editingId ? "Update Produk" : "Tambah Produk"}
                        </button>
                        {editingId && <button type="button" onClick={resetForm} className="btn-cancel">Batal</button>}
                    </form>
                </section>

                {/* Search Section */}
                <div className="search-section">
                    <input
                        type="text"
                        placeholder="Cari produk..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Product List Section */}
                <ul className="product-list">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <li key={product.id} className="product-item">
                                <div className="product-info">
                                    <h3>{product.courseTitle}</h3>
                                    <p className="courseHeadline">{product.courseHeadline}</p>
                                    <p className="price">Rp{Number(product.price).toLocaleString()}</p>
                                    
                                    <img
                                        src={product.thumbnail}
                                        alt="thumbnail"
                                        style={{
                                            width: '300px',
                                            height: '200px',
                                            objectFit: 'cover', 
                                            display: 'block',
                                            flexShrink: 0
                                        }}
                                    />
                            
                                </div>
                                <div className="action-buttons">
                                    <button onClick={() => handleEdit(product)} className="btn-edit">Edit</button>
                                    <button onClick={() => handleDelete(product.id)} className="btn-delete">Hapus</button>
                                </div>
                            </li>
                        ))
                    ) : (
                        <p className="empty-state">Produk tidak ditemukan.</p>
                    )}
                </ul>
            </div>
        </HomeLayouts>
    );
}