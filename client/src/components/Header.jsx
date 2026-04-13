import { useState } from 'react'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    return <header>
        <div className="header padding-xy">
            <a href="/" className="logo-link">
                <span className="logo-icon">⚡</span>
                <span className="gradient-text">LinkLift</span>
            </a>

            <button
                className="nav-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
                <a href="#analytics" onClick={() => setMenuOpen(false)}>Analytics</a>
                <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
                <a href="#shortener" className="nav-cta" onClick={() => setMenuOpen(false)}>Get Started</a>
            </nav>
        </div>
    </header>
}