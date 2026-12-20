
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Wind, ArrowRight } from "lucide-react";
import "./landing.css";

function LandingPage() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const cityName = city.trim();

    if (!cityName) return;

    navigate(`/dashboard?city=${encodeURIComponent(cityName)}`);
  };

  return (
    <div className="landing-page">
      <div className="city-background">
        <div className="sky-glow"></div>
        <div className="city-silhouette"></div>
        <div className="city-lights"></div>
        <div className="atmosphere"></div>
        <div className="particles"></div>
      </div>

      <header className="landing-header">
        <div className="brand">
          <div className="brand-icon">
            <Wind size={23} />
          </div>
          <span className="brand-wordmark">
            <span>Aether</span><span className="brand-highlight">AI</span>
          </span>
        </div>

        <div className="header-status">
          <span className="status-dot"></span>
          AIR QUALITY INTELLIGENCE
        </div>
      </header>

      <main className="landing-content">
        <section className="hero-copy">
          <div className="hero-label"><span></span>AI-POWERED AIR QUALITY INTELLIGENCE</div>

          <h1>Understand the Air.<br /><span>Predict a Better Tomorrow.</span></h1>

          <p className="hero-description">
            Explore real-time air-quality insights, atmospheric conditions,
            pollution patterns, and intelligent environmental analysis — all in one place.
          </p>

          <form className="city-search" onSubmit={handleSearch}>
            <Search size={21} className="search-icon" />
            <input
              type="text"
              placeholder="Enter a city to explore its air quality..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label="City name"
            />
            <button type="submit" aria-label="Search city">
              <span>Explore air quality</span><ArrowRight size={18} />
            </button>
          </form>
          <p className="search-hint"><span className="hint-line" /> Select a city to begin exploring</p>
        </section>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-grid" />
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="atmosphere-core"><div className="core-ring" /><Wind size={40} strokeWidth={1.2} /></div>
          <span className="molecule molecule-one" /><span className="molecule molecule-two" /><span className="molecule molecule-three" />
          <div className="visual-caption"><span className="caption-mark" /><span>ENVIRONMENTAL<br />INTELLIGENCE</span></div>
          <div className="visual-coordinate">AETHER / ATMOSPHERE</div>
        </div>
      </main>

      <footer className="landing-footer">
        <span>POWERED BY AETHERAI</span>
        <span>UNDERSTAND YOUR AIR. MAKE BETTER CHOICES.</span>
      </footer>
    </div>
  );
}

export default LandingPage;
