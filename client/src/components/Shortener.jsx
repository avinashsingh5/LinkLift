import { useState } from "react"
import PulseLoader from "react-spinners/PulseLoader";
const apiUrl = process.env.REACT_APP_API_URL

export default function Shortener(props) {
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    function handleInputChange(e) {
        const { value } = e.target
        setInput(value)
        if (error) setError("")
    }

    async function handleClick() {
        if (input === '') {
            setError("Please paste a URL to shorten")
            return;
        }

        setLoading(true)
        setError("")
        try {
            const response = await fetch(`${apiUrl}/`, {
                method: 'POST',
                body: JSON.stringify({ url: input }),
                headers: {
                    "Content-type": "application/json"
                },
            })
            if(response.status === 404) {
                setError('Unable to reach server. Please try again.')
                setInput("")
                setLoading(false)
                return;
            }

            const data = await response.json()

            if (!response.ok) {
                setError(data.message || 'Something went wrong')
                setInput("")
                setLoading(false)
                return;
            }

            const newItem = {
                url: input,
                shortUrl: data.shortUrl
            }
            props.addLink(newItem)
            setInput("")
            setLoading(false)
        }
        catch (err) {
            setError('Server error. Please check your connection.')
            setInput("")
            setLoading(false)
        }
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleClick()
        }
    }

    const override = {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    }

    return <div className="shortener" id="shortener">
        <p className="shortener-title">
            Paste your link and <span className="gradient-text">shorten it</span> instantly
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
            <div className="input-area">
                <span className="input-icon">🔗</span>
                <input
                    type="url"
                    placeholder="Paste your long URL here..."
                    id="input"
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    value={input}
                    className={error ? 'error' : ''}
                />
                {error && <p className="warning" style={{ display: 'block' }}>{error}</p>}
            </div>
            <button className="btn-cta" type="button" onClick={handleClick} disabled={loading}>
                {loading ?
                <PulseLoader
                    color={'white'}
                    cssOverride={override}
                    size={10}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                />
                : 'Shorten Link →'}
            </button>
        </form>
    </div>
}