import React from "react";
import backgroundImage from "../../assets/images/Background-image.png";
import "./Newsletter.css";

export default function Newsletter() {
    return (
        <section
            className="newsletter-banner"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >

            <div className="banner-overlay"></div>

            <div className="newsletter-container">
                <header className="newsletter-header">
                    <span className="newsletter-label">NEWSLETTER</span>
                    <h2 className="newsletter-title">Mau Belajar Lebih Banyak?</h2>
                    <p className="newsletter-desc">
                        Daftarkan dirimu untuk mendapatkan informasi terbaru dan <br className="hide-on-mobile" />
                        penawaran spesial dari program-program terbaik hariesok.id
                    </p>
                </header>

                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Masukkan Emailmu"
                            className="newsletter-input"
                            required
                        />
                        <button type="submit" className="newsletter-btn">
                            SUBSCRIBE
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}