import React from 'react';
import Logo from '../../assets/images/Videobelajar.png';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-container">
                <div className="footer-content">

                    {/* Brand Section */}
                    <div className="footer-brand">
                        <img src={Logo} alt="Video Belajar Logo" className="footer-logo" />
                        <p className="brand-tagline">
                            Gali Potensi Anda Melalui <br />
                            Pembelajaran Video di hariesok.id
                        </p>
                        <address className="brand-address">
                            Jl. Usman Effendi No. 50<br />
                            Lowokwaru, Malang<br />
                            +62-877-7123-1234
                        </address>
                    </div>

                    {/* Links Navigation */}
                    <nav className="footer-nav">
                        <div className="nav-group">
                            <h4 className="nav-title">Kategori</h4>
                            <ul className="nav-list">
                                <li><a href="#">Digital & Teknologi</a></li>
                                <li><a href="#">Pemasaran</a></li>
                                <li><a href="#">Manajemen Bisnis</a></li>
                                <li><a href="#">Pengembangan Diri</a></li>
                                <li><a href="#">Desain</a></li>
                            </ul>
                        </div>

                        <div className="nav-group">
                            <h4 className="nav-title">Perusahaan</h4>
                            <ul className="nav-list">
                                <li><a href="#">Tentang Kami</a></li>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Kebijakan Privasi</a></li>
                                <li><a href="#">Ketentuan Layanan</a></li>
                                <li><a href="#">Bantuan</a></li>
                            </ul>
                        </div>

                        <div className="nav-group">
                            <h4 className="nav-title">Komunitas</h4>
                            <ul className="nav-list">
                                <li><a href="#">Tips Sukses</a></li>
                                <li><a href="#">Blog</a></li>
                            </ul>

                        </div>
                    </nav>

                </div>
            </div>
        </footer>
    );
}