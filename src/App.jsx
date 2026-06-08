import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --white: #ffffff;
    --off-white: #f9f9f6;
    --mint: #d6ede4;
    --dark: #1a1a2e;
    --text: #2d2d2d;
    --muted: #7a7a8c;
    --accent-red: #e05252;
    --accent-pink: #f7c0c0;
    --accent-purple: #5b3fa6;
    --accent-lilac: #c5b8e8;
    --font-display: 'Playfair Display', serif;
    --font-body: 'DM Sans', sans-serif;
    --max-w: 1100px;
    --radius: 12px;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    color: var(--text);
    background: var(--white);
    overflow-x: hidden;
  }

  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 5%;
    position: sticky;
    top: 0;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(12px);
    z-index: 100;
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--dark);
    letter-spacing: -0.02em;
  }
  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }
  .nav-links a {
    text-decoration: none;
    color: var(--muted);
    font-size: 0.9rem;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--dark); }
  .nav-cta {
    background: var(--dark);
    color: var(--white);
    border: none;
    padding: 0.6rem 1.4rem;
    border-radius: 50px;
    font-family: var(--font-body);
    font-size: 0.88rem;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }
  .nav-cta:hover { background: var(--accent-purple); transform: translateY(-1px); }

  .hero {
    padding: 6rem 5% 4rem;
    max-width: var(--max-w);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
    position: relative;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -80px; right: -120px;
    width: 420px; height: 420px;
    background: radial-gradient(circle, rgba(197,184,232,0.35) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-text { position: relative; z-index: 1; }
  .hero-tag {
    display: inline-block;
    background: var(--accent-lilac);
    color: var(--accent-purple);
    font-size: 0.78rem;
    font-weight: 500;
    padding: 0.3rem 0.9rem;
    border-radius: 50px;
    margin-bottom: 1.4rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .hero h1 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 700;
    line-height: 1.2;
    color: var(--dark);
    margin-bottom: 1.4rem;
  }
  .hero h1 em { font-style: italic; color: var(--accent-purple); }
  .hero-sub {
    color: var(--muted);
    font-size: 0.96rem;
    line-height: 1.75;
    max-width: 400px;
    margin-bottom: 2rem;
  }
  .hero-actions { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
  .btn-primary {
    background: var(--dark);
    color: var(--white);
    border: none;
    padding: 0.78rem 1.8rem;
    border-radius: 50px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    background: var(--accent-purple);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(91,63,166,0.25);
  }
  .btn-ghost {
    background: transparent;
    color: var(--muted);
    border: 1px solid #ddd;
    padding: 0.78rem 1.8rem;
    border-radius: 50px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .btn-ghost:hover { border-color: var(--dark); color: var(--dark); }

  .hero-visuals { position: relative; z-index: 1; }
  .avatar-cluster {
    position: relative;
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    height: 320px;
  }
  .avatar-ring {
    position: absolute;
    border-radius: 50%;
    border: 3px solid var(--white);
    box-shadow: 0 6px 20px rgba(0,0,0,0.12);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display);
    font-weight: 600;
    color: var(--white);
    font-size: 1.1rem;
    transition: transform 0.3s;
  }
  .avatar-ring:hover { transform: scale(1.08); }
  .av-1 { width: 90px; height: 90px; top: 10%; left: 5%; background: linear-gradient(135deg,#a18cd1,#fbc2eb); }
  .av-2 { width: 75px; height: 75px; top: 5%; left: 30%; background: linear-gradient(135deg,#f093fb,#f5576c); }
  .av-3 { width: 85px; height: 85px; top: 5%; left: 55%; background: linear-gradient(135deg,#4facfe,#00f2fe); }
  .av-4 { width: 70px; height: 70px; top: 5%; left: 78%; background: linear-gradient(135deg,#43e97b,#38f9d7); }
  .av-5 { width: 80px; height: 80px; top: 50%; left: 15%; background: linear-gradient(135deg,#fa709a,#fee140); }
  .av-6 { width: 95px; height: 95px; top: 45%; left: 42%; background: linear-gradient(135deg,#30cfd0,#5b3fa6); }
  .av-7 { width: 68px; height: 68px; top: 52%; left: 72%; background: linear-gradient(135deg,#ffecd2,#fcb69f); }

  section { padding: 5rem 5%; }
  .container { max-width: var(--max-w); margin: 0 auto; }
  .section-label {
    font-size: 0.78rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 0.6rem;
    font-weight: 500;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2.4rem);
    font-weight: 700;
    color: var(--dark);
    line-height: 1.25;
    margin-bottom: 1rem;
  }
  .section-title em { font-style: italic; color: var(--accent-purple); }
  .section-body {
    color: var(--muted);
    font-size: 0.95rem;
    line-height: 1.8;
    max-width: 480px;
  }

  .tomorrow { background: var(--off-white); }
  .tomorrow-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  .tomorrow-img-wrap { position: relative; }
  .circle-img {
    width: 320px; height: 320px;
    border-radius: 50%;
    background: linear-gradient(135deg, #c5b8e8 0%, #a18cd1 100%);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto;
    box-shadow: 0 20px 60px rgba(91,63,166,0.2);
  }
  .circle-img-inner {
    width: 90%; height: 90%;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex; align-items: center; justify-content: center;
    color: white;
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-style: italic;
    text-align: center;
    padding: 2rem;
  }
  .glow-blob {
    position: absolute;
    top: -30px; right: -30px;
    width: 160px; height: 160px;
    background: radial-gradient(circle, rgba(240,120,120,0.3), transparent 70%);
    border-radius: 50%;
  }
  .tri-red {
    position: absolute;
    bottom: -10px; left: 10px;
    width: 0; height: 0;
    border-left: 40px solid transparent;
    border-right: 40px solid transparent;
    border-bottom: 70px solid var(--accent-red);
    opacity: 0.85;
  }
  .read-more {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--accent-purple);
    font-size: 0.9rem;
    font-weight: 500;
    margin-top: 1.4rem;
    transition: gap 0.2s;
    cursor: pointer;
    border: none;
    background: none;
    font-family: var(--font-body);
  }
  .read-more:hover { gap: 0.7rem; }

  .progress-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  .progress-img-wrap { position: relative; }
  .rect-img {
    width: 100%; height: 280px;
    border-radius: var(--radius);
    background: linear-gradient(135deg, #d6ede4, #a8d5c2);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 16px 48px rgba(0,0,0,0.1);
  }
  .tri-accent-1 {
    position: absolute;
    bottom: -20px; right: -20px;
    width: 0; height: 0;
    border-left: 50px solid transparent;
    border-right: 50px solid transparent;
    border-bottom: 86px solid var(--accent-red);
    opacity: 0.8;
  }
  .tri-accent-2 {
    position: absolute;
    top: -15px; right: 30px;
    width: 0; height: 0;
    border-left: 30px solid transparent;
    border-right: 30px solid transparent;
    border-bottom: 52px solid var(--accent-pink);
    opacity: 0.6;
  }

  .services-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
    margin-top: 1rem;
  }
  .service-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.2rem 0.6rem;
    border-bottom: 1px solid #eee;
    cursor: pointer;
    transition: all 0.2s;
  }
  .service-name {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--dark);
  }
  .service-arrow { color: var(--muted); font-size: 1.1rem; transition: all 0.2s; }
  .service-item:hover .service-arrow { transform: translateX(4px); color: var(--accent-purple); }

  .testimonials { background: var(--off-white); }
  .testimonials-header { text-align: center; margin-bottom: 3rem; }
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }
  .testimonial-card {
    background: var(--white);
    border-radius: var(--radius);
    padding: 1.8rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    position: relative;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .testimonial-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(0,0,0,0.1); }
  .testimonial-card::before {
    content: '"';
    font-family: var(--font-display);
    font-size: 4rem;
    color: var(--accent-lilac);
    position: absolute;
    top: 0.5rem; left: 1.2rem;
    line-height: 1;
  }
  .testimonial-text {
    font-size: 0.93rem;
    color: var(--muted);
    line-height: 1.75;
    margin-top: 2rem;
    margin-bottom: 1.4rem;
  }
  .testimonial-author { display: flex; align-items: center; gap: 0.8rem; }
  .author-avatar {
    width: 42px; height: 42px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-weight: 600; font-size: 0.9rem; color: white; flex-shrink: 0;
  }
  .author-name { font-weight: 500; font-size: 0.9rem; color: var(--dark); }
  .author-role { font-size: 0.78rem; color: var(--muted); margin-top: 1px; }

  .newsletter { background: var(--mint); }
  .newsletter-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    flex-wrap: wrap;
  }
  .newsletter h2 {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3vw, 2.2rem);
    font-weight: 700;
    color: var(--dark);
    max-width: 380px;
    line-height: 1.25;
  }
  .newsletter-form { display: flex; gap: 0.8rem; flex-wrap: wrap; }
  .newsletter-input {
    padding: 0.78rem 1.2rem;
    border: 1.5px solid rgba(0,0,0,0.12);
    border-radius: 50px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    min-width: 240px;
    outline: none;
    background: white;
    transition: border-color 0.2s;
  }
  .newsletter-input:focus { border-color: var(--accent-purple); }
  .newsletter-btn {
    background: var(--dark);
    color: white;
    border: none;
    padding: 0.78rem 1.8rem;
    border-radius: 50px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }
  .newsletter-btn:hover { background: var(--accent-purple); transform: translateY(-1px); }

  footer {
    background: var(--dark);
    color: rgba(255,255,255,0.7);
    padding: 3.5rem 5% 2rem;
  }
  .footer-grid {
    max-width: var(--max-w);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 2.5rem;
    margin-bottom: 2.5rem;
  }
  .footer-logo {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 700;
    color: white;
    margin-bottom: 0.8rem;
  }
  .footer-brand p { font-size: 0.88rem; line-height: 1.7; }
  .footer-col h4 { color: white; font-size: 0.88rem; font-weight: 500; margin-bottom: 1rem; }
  .footer-col ul { list-style: none; }
  .footer-col ul li { margin-bottom: 0.6rem; }
  .footer-col ul li a {
    text-decoration: none;
    color: rgba(255,255,255,0.55);
    font-size: 0.85rem;
    transition: color 0.2s;
  }
  .footer-col ul li a:hover { color: white; }
  .footer-bottom {
    max-width: var(--max-w);
    margin: 0 auto;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255,255,255,0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.82rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .delay-1 { animation-delay: 0.12s; }
  .delay-2 { animation-delay: 0.24s; }

  @media (max-width: 860px) {
    .hero, .tomorrow-inner, .progress-inner, .services-grid { grid-template-columns: 1fr; gap: 2.5rem; }
    .hero { padding: 4rem 5% 3rem; }
    .avatar-cluster { height: 240px; }
    .circle-img { width: 240px; height: 240px; }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .newsletter-inner { flex-direction: column; align-items: flex-start; }
    .nav-links { display: none; }
  }
  @media (max-width: 480px) {
    .footer-grid { grid-template-columns: 1fr; }
    .newsletter-input { min-width: unset; width: 100%; }
    .newsletter-form { flex-direction: column; width: 100%; }
    .newsletter-btn { width: 100%; }
  }
`;

const services = [
  { name: "Collaborative & Partnership", desc: "We build meaningful partnerships that amplify outcomes. Connecting the right people at the right time." },
  { name: "We Talk About Our Weight", desc: "Honest conversations about impact, resource allocation, and what truly matters for growth." },
  { name: "Piloting Digital Confidence", desc: "Navigating digital transformation with clarity and measured steps toward lasting confidence." },
];

const testimonials = [
  { text: "Working with this team transformed how we approach digital strategy. The results spoke for themselves — a 52% increase in conversion within 90 days.", name: "Daniel Abioye", role: "CEO, NovaBridge Ltd", color: "linear-gradient(135deg,#667eea,#764ba2)", initials: "DA" },
  { text: "From day one they had an impressive ability to use technologies that genuinely serve the business. Easy to use and reliable.", name: "Sarah M.", role: "Product Lead, Finstack", color: "linear-gradient(135deg,#f093fb,#f5576c)", initials: "SM" },
  { text: "Exceptional attention to design detail and a team that listens. Delivered above the brief on every milestone.", name: "Rohan Verma", role: "CTO, Meridian Labs", color: "linear-gradient(135deg,#43e97b,#38f9d7)", initials: "RV" },
];

const footerLinks = {
  Company: ["Home", "Guide", "Blog", "Plan"],
  "Terms & Policies": ["Privacy Policy", "Refund Policy", "Terms of Use", "Favourites"],
  "Follow Us": ["LinkedIn", "Sitemap", "Blog", "Help Desk"],
};

export default function App() {
  const [activeService, setActiveService] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  return (
    <>
      <style>{styles}</style>

      <nav>
        <div className="nav-logo">Ottermouth</div>
        <ul className="nav-links">
          {["Home","Services","About","Portfolio","Contact"].map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>
        <button className="nav-cta">Get Started</button>
      </nav>

      <section style={{ padding: 0 }}>
        <div className="hero">
          <div className="hero-text fade-up">
            <span className="hero-tag">Strategy · Design · Growth</span>
            <h1>The thinkers and doers were <em>changing</em> the status quo with</h1>
            <p className="hero-sub">We are a team of strategists, designers, entrepreneurs, researchers. Together, we solve deep-rooted challenges and support you when you bring things to life.</p>
            <div className="hero-actions">
              <button className="btn-primary">Explore Our Work</button>
              <button className="btn-ghost">Learn More</button>
            </div>
          </div>
          <div className="hero-visuals fade-up delay-2">
            <div className="avatar-cluster">
              {["A","B","C","D","E","F","G"].map((l,i) => (
                <div key={i} className={`avatar-ring av-${i+1}`}>{l}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tomorrow">
        <div className="container">
          <div className="tomorrow-inner">
            <div className="tomorrow-img-wrap fade-up">
              <div className="glow-blob" />
              <div className="circle-img">
                <div className="circle-img-inner">Tomorrow should be better than today</div>
              </div>
              <div className="tri-red" />
            </div>
            <div className="fade-up delay-1">
              <p className="section-label">Our Belief</p>
              <h2 className="section-title">Tomorrow should be <em>better</em> than today</h2>
              <p className="section-body">We are a team of strategy, designers, communication, researchers. Together, we create solutions that bring you forward.</p>
              <button className="read-more">Read More →</button>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <div className="progress-inner">
            <div className="fade-up delay-1">
              <p className="section-label">What We Do</p>
              <h2 className="section-title">See how we can help you <em>progress</em></h2>
              <p className="section-body">We build a team of creative thinkers. Helping you get to the next level through research, design, data science and social research.</p>
              <button className="read-more">Read More →</button>
            </div>
            <div className="progress-img-wrap fade-up">
              <div className="rect-img" />
              <div className="tri-accent-1" />
              <div className="tri-accent-2" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" style={{ background: "var(--white)" }}>
        <div className="container">
          <div className="services-grid">
            <div className="fade-up">
              <p className="section-label">What We Offer</p>
              <h2 className="section-title">What we can <em>offer you!</em></h2>
              <p className="section-body" style={{ marginBottom: "1.5rem" }}>{services[activeService].desc}</p>
              <button className="btn-primary">Learn More</button>
            </div>
            <div className="fade-up delay-1">
              {services.map((s, i) => (
                <div key={i} className="service-item"
                  onClick={() => setActiveService(i)}
                  style={{ borderLeft: activeService === i ? "3px solid var(--accent-purple)" : "3px solid transparent" }}>
                  <span className="service-name">{s.name}</span>
                  <span className="service-arrow">→</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials" id="portfolio">
        <div className="container">
          <div className="testimonials-header fade-up">
            <p className="section-label">Social Proof</p>
            <h2 className="section-title">What our <em>customers</em> say about us</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card fade-up">
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar" style={{ background: t.color }}>{t.initials}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter" id="newsletter">
        <div className="container">
          <div className="newsletter-inner">
            <div className="fade-up">
              <h2>Subscribe to our newsletter</h2>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "0.6rem" }}>To make your stay content and access more resources.</p>
            </div>
            {subscribed ? (
              <div style={{ background: "white", padding: "1rem 1.8rem", borderRadius: "50px", fontWeight: 500, color: "var(--accent-purple)" }}>✓ You are subscribed!</div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input className="newsletter-input" type="email" placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} required />
                <button className="newsletter-btn" type="submit">Subscribe Now</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">Ottermouth</div>
            <p>We are a team of strategists and designers building future-ready digital experiences.</p>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div className="footer-col" key={heading}>
              <h4>{heading}</h4>
              <ul>{links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2024 Ottermouth. All rights reserved.</span>
          <span>Built with React · Deployed on Vercel</span>
        </div>
      </footer>
    </>
  );
}