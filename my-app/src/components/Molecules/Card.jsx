

import React from 'react';
import { Link } from 'react-router-dom';
import './Card.css';

export default function Card({
    id,
    courseTitle,
    courseHeadline,
    instructorImg,
    instructorName,
    instructorRole,
    price,
    thumbnail,
}) {
    return (
        <article className="course-card">
            <Link to={`/product/${id}`} className="card-link">
                <figure className="image-wrapper">
                    <img src={thumbnail} alt={courseTitle} className="course-image" />
                    <figcaption className="price-tag">{price}</figcaption>
                </figure>
                
                <div className="card-body">
                    <header className="card-header">
                        <h3 className="course-title">{courseTitle}</h3>
                        <p className="course-subtitle">{courseHeadline}</p>
                    </header>
                    
                    <section className="mentor-info">
                        <img src={instructorImg} alt={instructorName} className="mentor-avatar" />
                        <div className="mentor-text">
                            <p className="mentor-name">{instructorName}</p>
                            <p className="mentor-role">{instructorRole}</p>
                        </div>
                    </section>
                    
                    <footer className="card-footer">
                        <div className="rating" aria-label="Rating: 4 of 5 stars">
                            <span className="stars" aria-hidden="true">★★★★☆</span>
                            <span className="reviews">(30)</span>
                        </div>
                        <span className="cta-text">Learn More</span>
                    </footer>
                </div>
            </Link>
        </article>
    );
}

