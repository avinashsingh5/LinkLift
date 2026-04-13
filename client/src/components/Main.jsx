import Shortener from "./Shortener"
import CallToAction from "./CallToAction"
import UrlList from "./UrlList"
import { useState, useEffect } from "react"

const getLocalStorage = () => {
    if(!localStorage.getItem('links')) return []
    return JSON.parse(localStorage.getItem('links'))
}

export default function Main() {

    const [links, setLinks] = useState(getLocalStorage)

    useEffect(() => {
        localStorage.setItem('links', JSON.stringify(links))
    }, [links])

    function addLink(newItem) {
        setLinks([...links, newItem])
    }

    function hideLinks() {
        if (window.confirm('Clear all shortened links?')) {
            setLinks([])
        }
    }

    return <main>
        <Shortener addLink={addLink} />
        <UrlList urlList={links} />
        <div className="flex justify-center">
            { links.length > 0 &&
                <button className="btn-clear-all" onClick={hideLinks}>
                    <span>✕</span> Clear All Links
                </button>
            }
        </div>
        <section className="stats pb-11 lg:pb-20" id="analytics">
            <h3 className="title pb-2">
                Powerful <span className="gradient-text">Analytics</span>
            </h3>
            <p className="subtitle">Track how your shortened URLs perform. Monitor clicks, measure engagement, and optimize your sharing strategy.</p>
            <div className="features-grid" id="features">
                <div className="feature-card animate-fade-in-up delay-1">
                    <div className="feature-icon purple">📊</div>
                    <h4>Click Tracking</h4>
                    <p>Monitor every click on your shortened links in real-time. See exactly how your audience engages.</p>
                </div>
                <div className="feature-card animate-fade-in-up delay-2">
                    <div className="feature-icon teal">🔗</div>
                    <h4>Smart Links</h4>
                    <p>Generate clean, memorable short URLs that are easy to share across any platform or medium.</p>
                </div>
                <div className="feature-card animate-fade-in-up delay-3">
                    <div className="feature-icon green">⚡</div>
                    <h4>Lightning Fast</h4>
                    <p>Instant redirects with near-zero latency. Your links work seamlessly on any device worldwide.</p>
                </div>
            </div>
        </section>
        <CallToAction />
    </main>
}
