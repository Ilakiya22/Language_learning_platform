import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>
            Learn Languages <span>Smarter</span> 
          </h1>
          <p>
            Master new languages with interactive lessons, listening,
            speaking, reading, writing, and quizzes.
          </p>

          <div className="hero-buttons">
            <Link to="/languages" className="btn primary">
              Explore Languages
            </Link>
            <Link to="/dashboard" className="btn secondary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Language App?</h2>

        <div className="feature-grid">
          <div className="feature-card"> Listening Practice</div>
          <div className="feature-card"> Speaking Exercises</div>
          <div className="feature-card"> Reading Lessons</div>
          <div className="feature-card"> Writing Practice</div>
          <div className="feature-card"> Quizzes</div>
          <div className="feature-card"> Progress Tracking</div>
        </div>
      </section>

      <section className="languages">
        <h2>Popular Languages</h2>

        <div className="language-grid">
          <div className="language-card">English</div>
          <div className="language-card">Tamil</div>
          <div className="language-card">Hindi</div>
          <div className="language-card">French</div>
          <div className="language-card">Spanish</div>
          <div className="language-card">German</div>
        </div>
      </section>

      <section className="cta">
        <h2>Start Learning Today </h2>
        <p>Improve your skills step by step with real lessons.</p>
        <Link to="/languages" className="btn primary">
          Get Started
        </Link>
      </section>
    </div>
  );
};

export default Home;
