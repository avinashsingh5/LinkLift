import { useState } from "react"

export default function UrlList(props) {
    const urlList = props.urlList
    const [copiedIndex, setCopiedIndex] = useState(null)

    function handleCopy(shortUrl, index) {
        navigator.clipboard.writeText(shortUrl)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    function handleShare(shortUrl) {
        if (navigator.share) {
            navigator.share({
                title: 'LinkLift — Shortened URL',
                text: 'Check out this link:',
                url: shortUrl,
            }).catch(() => {})
        } else {
            navigator.clipboard.writeText(shortUrl)
        }
    }

    return <ul className="list grid grid-cols-1 gap-3">
        { urlList.map((element, index) => {
                return <li
                    className="list-item"
                    key={index}
                    id={index}
                    style={{ animationDelay: `${index * 0.05}s` }}
                >
                    <div className="links">
                        <a href={element.url} className="full-url" title={element.url}>{element.url.slice(0, 60)}{element.url.length > 60 ? '...' : ''}</a>
                        <a href={element.shortUrl} className="short-url font-medium" target="_blank" rel="noopener noreferrer">{element.shortUrl}</a>
                    </div>
                    <div className="url-actions">
                        <button
                            type="button"
                            className={`btn-copy ${copiedIndex === index ? 'copied' : ''}`}
                            onClick={() => handleCopy(element.shortUrl, index)}
                        >
                            {copiedIndex === index ? '✓ Copied' : 'Copy'}
                        </button>
                        <button
                            type="button"
                            className="btn-share"
                            onClick={() => handleShare(element.shortUrl)}
                            title="Share link"
                        >
                            ↗
                        </button>
                    </div>
                </li>
            })
        }
    </ul>
}
