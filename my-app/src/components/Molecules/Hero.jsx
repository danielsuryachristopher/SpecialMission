import React from 'react';
import LabelHeroSection from '../Atoms/LabelHeroSection.jsx';
import './Hero.css';

export default function Hero() {
    return (
        <header className="hero-container">
            <section className="hero-card">
                {/* pakai Overlay di CSS*/}
                <div className="hero-content">
                    <LabelHeroSection 
                        title="Learning Evolved: Master New Skills via Interactive Video."
                        subtitle="Experience next-generation education through thousands of world-class contents, masterfully crafted for your unique journey."
                    />
                </div>
            </section>
        </header>
    );
}