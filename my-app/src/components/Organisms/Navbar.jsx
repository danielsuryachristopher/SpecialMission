import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/images/Videobelajar.png';
import Avatar from '../../assets/images/Photo.png';
import './Navbar.css';

// Saya tambahkan prop { showMenu = true } untuk bisa di-hide di page login 
export default function Navbar({ showMenu = true }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    return (
        <header className="main-header">
            <div className="navbar-container">
                {/* Brand Logo */}
                <Link to="/" className="navbar-brand">
                    <img src={Logo} alt="VideoBelajar Logo" className="logo-img" />
                </Link>

                {/* Bagian Navigasi Kanan supaya bisa dihide maka dibungkus kondisi */}
                {showMenu && (
                    <nav className="navbar-actions">
                        <a href="#categories" className="nav-link">Kategori</a>
                        
                        <div className="user-profile-area">
                            <div className="avatar-wrapper" onClick={toggleDropdown}>
                                <img 
                                    src={Avatar} 
                                    alt="Profile" 
                                    className="user-avatar" 
                                />
                            </div>

                            {isDropdownOpen && (
                                <div className="profile-dropdown">
                                    <div className="dropdown-header">
                                        <p className="user-greeting">Welcome, Daniel</p>
                                    </div>
                                    <ul className="dropdown-menu">
                                        <li><Link>Login</Link></li>
                                        <li className="divider"></li>
                                        <li><Link className="btn-logout" to ="/login">Logout</Link></li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}