import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from '../Molecules/Card';
import './Collection.css';

export default function Collection() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const API_URL = import.meta.env.VITE_API_URL;
    const DEFAULT_AVATAR = "https://via.placeholder.com/150";

    // Fungsi Fetching
    const fetchCatalog = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/products`);
            const rawData = response.data;

            // Logika standarisasi data API
            const finalData = Array.isArray(rawData) ? rawData : (rawData?.data || rawData?.products || []);

            // Mapping langsung ke nama key baru kita
            const formatted = finalData.map(item => ({
                id: item.id,
                courseTitle: item.courseTitle || item.title,
                courseHeadline: item.courseHeadline || item.subtitle,
                thumbnail: item.thumbnail || item.photos || "https://via.placeholder.com/300",
                instructorName: item.instructorName || item.mentor,
                instructorRole: item.instructorRole || item.rolementor,
                instructorImg: item.instructorImg || (item.title ? `https://robohash.org/${encodeURIComponent(item.title)}.png?set=set2` : DEFAULT_AVATAR),
                price: item.price ? `Rp${item.price}` : "Rp 0"
            }));

            setProducts(formatted);
        } catch (error) {
            console.error("Fetch Error:", error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCatalog();
    }, [API_URL]);

    return (
        <section className="collection-wrapper">
            <div className="collection-content">
                <header className="content-header">
                    <h2 className="main-heading">Koleksi Video Pembelajaran Unggulan</h2>
                    <p className="sub-heading">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
                </header>

                <nav className="tab-navigation">
                    {['Semua Kelas', 'Pemasaran', 'Desain', 'Pengembangan Diri', 'Bisnis'].map((cat, i) => (
                        <button key={cat} className={`tab-link ${i === 0 ? 'active' : ''}`}>
                            {cat}
                        </button>
                    ))}
                </nav>

                {loading ? (
                    <div className="status-container">
                        <div className="spinner"></div>
                        <p>Memproses data terbaik...</p>
                    </div>
                ) : (
                    <div className="grid-layout">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <Card key={product.id} {...product} />
                            ))
                        ) : (
                            <p className="status-empty">Maaf, Produk tidak ditemukan.</p>
                        )}
                    </div>
                )}

                <footer className="action-footer">
                    <button className="btn-load-more">Lihat Semua Video</button>
                </footer>
            </div>
        </section>
    );
}
