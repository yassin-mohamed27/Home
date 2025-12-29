import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import About from '../about/About';
import Portfolio from '../portfolio/Portfolio';
import Conatct from '../conatct/conatct';

export default function Hero() {
    return (
        
            <nav className="navbar navbar-expand-lg navbar-dark  py-4" style={{ background : '#2C3E50'}}>
                <div className="container">
                    <NavLink className="navbar-brand" to={'/'}>START FRAMEWORK</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item"><NavLink className="nav-link" to={'/About'}>ABOUT</NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to={'/Portfolio'}>PORTFOLIO</NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to={'/Conatct'}>CONTACT</NavLink></li>
                        </ul>
                    </div>
                </div>
            </nav>
        
    );
}
