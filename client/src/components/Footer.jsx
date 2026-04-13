export default function Footer() {
    const currentYear = new Date().getFullYear()

    return <footer>
        <div className="footer-grid">
            <div className="footer-brand">
                <a href="/" className="logo-link">
                    <span className="logo-icon">⚡</span>
                    <span className="gradient-text">LinkLift</span>
                </a>
                <p>The modern URL shortening platform. Shorten, share, and track your links with powerful analytics.</p>
            </div>
            <div className="footer-col">
                <h5>Features</h5>
                <a href="#shortener">Link Shortening</a>
                <a href="#analytics">Click Analytics</a>
                <a href="#features">Smart Links</a>
            </div>
            <div className="footer-col">
                <h5>Resources</h5>
                <a href="#features">Documentation</a>
                <a href="#features">API Reference</a>
                <a href="#features">Blog</a>
            </div>
            <div className="footer-col">
                <h5>Company</h5>
                <a href="#features">About</a>
                <a href="#features">Careers</a>
                <a href="#features">Contact</a>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; {currentYear} LinkLift. All rights reserved.</p>
            <div className="footer-socials">
                <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">𝕏</a>
                <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer">⬡</a>
                <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">in</a>
            </div>
        </div>
    </footer>
}
