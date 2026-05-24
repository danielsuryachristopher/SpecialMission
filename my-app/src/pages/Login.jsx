import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Organisms/Navbar'; 
import GoogleIcon from '../assets/images/Google.png'; 
import './Login.css';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", { email, password });
        navigate('/beranda'); 
    };

    return (
        <div className="login-page-wrapper">
            <Navbar showMenu={false} />

            <main className="container">
                <div className="login">
                    <h2>Masuk ke Akun</h2>
                    <p>Yuk lanjutin belajarmu di videobelajar</p>
                    
                    <form onSubmit={handleSubmit}>
                        {/* Input Email */}
                        <div className="input-field-group">
                            <label htmlFor="email">Email<span className="wajib-diisi">*</span></label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Masukkan email anda"
                                required 
                            />
                        </div>

                        {/* Input Kata Sandi */}
                        <div className="input-field-group">
                            <label htmlFor="password">Kata Sandi<span className="wajib-diisi">*</span></label>
                            <div className="password-wrapper">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    id="password" 
                                    name="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan kata sandi"
                                    required 
                                />
                                <span 
                                    className="toggle-password" 
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? '⌣' : '👁️'}
                                </span>
                            </div>
                        </div>

                        <div className="lupa-password">
                            <button type="button">Lupa Password</button>
                        </div>

                        <div className="posisi-button">
                            <Link to="/" style={{ textDecoration: 'none', marginTop: '10px' }}>
                                <button type="submit" className="masuk">Masuk</button>
                            </Link>
                            
                            
                            <Link to="/register" style={{ textDecoration: 'none', marginTop: '10px' }}>
                                <button type="button" className="daftar">Daftar</button>
                            </Link>
                            
                            <div className="atau">atau</div>

                            <button type="button" className="sign-in-google">
                                <img src={GoogleIcon} alt="Google" />
                                <span>Daftar dengan Google</span>
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}