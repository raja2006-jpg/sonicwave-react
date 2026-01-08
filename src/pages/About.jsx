import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar cartCount={0} toggleCart={() => {}} />

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>About SonicWave</h1>
        <p>
          Crafting powerful sound experiences with modern design,
          smart technology, and studio-level quality.
        </p>
      </section>

      {/* STORY SECTION */}
      <section className="about-section">
        <div className="about-card">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, SonicWave was built with a simple goal —
            deliver premium audio experiences at honest prices.
            From casual listeners to professionals, our products
            are designed to impress.
          </p>
        </div>

        <div className="about-card">
          <h2>What We Do</h2>
          <p>
            We design portable speakers, home audio systems,
            studio monitors, and smart sound devices that combine
            deep bass, clarity, and durability.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="value-card">
          <h3>🎧 Premium Sound</h3>
          <p>Deep bass, crystal-clear mids, and rich highs.</p>
        </div>

        <div className="value-card">
          <h3>✨ Modern Design</h3>
          <p>Minimal, elegant, and built to match your lifestyle.</p>
        </div>

        <div className="value-card">
          <h3>🌍 Trusted Worldwide</h3>
          <p>Loved by thousands of customers across the globe.</p>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="stat-box">
          <h2>50K+</h2>
          <p>Customers</p>
        </div>
        <div className="stat-box">
          <h2>120+</h2>
          <p>Products</p>
        </div>
        <div className="stat-box">
          <h2>15+</h2>
          <p>Countries</p>
        </div>
        <div className="stat-box">
          <h2>4.8★</h2>
          <p>Rating</p>
        </div>
      </section>
    </>
  );
}

export default About;
