

import React from 'react';
import Navbar from '../components/Organisms/Navbar';
import Footer from '../components/Organisms/Footer';
import './HomeLayouts.css';

export default function HomeLayouts({ children }) {
    return (
        <div className="app-container">
            <Navbar />
            
            <main className="main-content">
                {children}
            </main>
            
            <Footer />
        </div>
    );
}

