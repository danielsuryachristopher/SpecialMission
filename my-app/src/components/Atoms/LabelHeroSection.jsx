import React from 'react';
import './LabelHeroSection.css'; // Import file CSS

export default function LabelHeroSection({title, subtitle}) {
    return (
        <section className="hero-container">
            <div className="hero-content">
                <h1 className="hero-title">
                    {title}
                </h1>
                <p className="hero-subtitle">
                    {subtitle}
                </p>
                <a href="#" className="hero-button">
                    Let's Find Your Learning Adventure.
                    <br/>
                    Explore. Elevate. Excel.
                </a>
            </div>
        </section>
    );
}