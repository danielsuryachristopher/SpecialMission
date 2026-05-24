import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Organisms/Navbar';
import GoogleIcon from '../assets/images/Google.png';
import Indonesia from '../assets/images/Indonesia.png';
import './Register.css';


const Register = () => {
    return (

        <div className="login-page-wrapper">
            <Navbar showMenu={false} />

            <main className="container">
                <div className="login-card">
                    <h2>Pendaftaran Akun</h2>
                    <p>Yuk, daftarkan akunmu sekarang juga!</p>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="input-group">
                            <label>Nama Lengkap<span className="wajib-diisi">*</span></label>
                            <input type="text" placeholder="Masukkan nama lengkap" required />
                        </div>

                        <div className="input-group">
                            <label>E-Mail<span className="wajib-diisi">*</span></label>
                            <input type="email" placeholder="contoh@mail.com" required />
                        </div>

                        <div className="input-group">
                            <label>No. Hp<span className="wajib-diisi">*</span></label>
                            <div className="phone-input-group">
                                <div className="country-code">
                                    <img src={Indonesia} alt="ID" />
                                    <span>+62</span>
                                    <span className="arrow">⌄</span>
                                </div>
                                <input type="tel" placeholder="81xxxxxxxx" required />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Kata Sandi<span className="wajib-diisi">*</span></label>
                            <div className="password-wrapper">
                                <input type="password" required />
                                <span className="toggle-password">👁️</span>
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Konfirmasi Kata Sandi<span className="wajib-diisi">*</span></label>
                            <div className="password-wrapper">
                                <input type="password" required />
                                <span className="toggle-password">👁️</span>
                            </div>
                        </div>

                        <div className="lupa-password">
                            <a href="#forgot">Lupa Password?</a>
                        </div>

                        <div className="posisi-button">
                            <button type="submit" className="btn-daftar">Daftar</button>
                            <button type="button" className="btn-masuk">Masuk</button>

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
};

export default Register;