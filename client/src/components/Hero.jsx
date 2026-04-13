export default function Hero() {
    return <section className="hero">
        <div className='hero-inner'>
            <div className="site-desc flex flex-col gap-6 lg:gap-5 animate-fade-in-up">
                <h1 className="title">
                    Shorten. Share.{' '}
                    <span className="highlight">Track.</span>
                </h1>
                <p className="subtitle">
                    Transform long, messy URLs into clean, powerful short links.
                    Track every click with real-time analytics and boost your digital presence.
                </p>
                <div className="hero-cta-group">
                    <a href="#shortener" className="btn-hero-primary">
                        Start Shortening →
                    </a>
                    <a href="#features" className="btn-hero-secondary">
                        Learn More
                    </a>
                </div>
                <div className="hero-stats animate-fade-in-up delay-3">
                    <div className="stat-item">
                        <div className="stat-number gradient-text">10M+</div>
                        <div className="stat-label">Links Created</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number gradient-text">50M+</div>
                        <div className="stat-label">Clicks Tracked</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number gradient-text">100K+</div>
                        <div className="stat-label">Active Users</div>
                    </div>
                </div>
            </div>
            <div className="hero-visual animate-fade-in delay-2">
                <div className="hero-orb">
                    <div className="orbit-dot"></div>
                    <div className="orbit-dot"></div>
                    <div className="orbit-dot"></div>
                </div>
            </div>
        </div>
    </section>
}