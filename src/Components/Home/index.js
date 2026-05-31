import { Link } from "react-router-dom";
import "./index.css";

const SPECIALS = [
  {
    emoji: "☕",
    name: "Coffee",
    desc: "Healthy and delicious coffee made with the finest beans",
    price: "₹30"
  },
  {
    emoji: "🫖",
    name: "Hazelnut Latte",
    desc: "Roasted hazelnut, oat milk, double espresso.",
    price: "₹240"
  },
  {
    emoji: "🥐",
    name: "Butter Croissant",
    desc: "Flaky, golden layers with house berry preserve.",
    price: "₹160"
  },
  {
    emoji: "🍫",
    name: "Mocha Delight",
    desc: "Dark chocolate, espresso, silky steamed milk.",
    price: "₹260"
  }
];


function HomePage() {

  return (
    <main className="hp">

      {/* HERO */}
      <section className="hp-hero">

        <div className="hp-hero__noise" aria-hidden="true" />

        <div className="hp-hero__left">

          <p className="hp-eyebrow">
            Est. 2019 · Palvoncha
          </p>

          <h1 className="hp-hero__headline">
            The Art
            <br />
            of a Good
            <br />
            <span className="hp-hero__accent">
              Morning.
            </span>
          </h1>

          <p className="hp-hero__body">
            Hand-pulled espresso, oven-warm bakes, and a corner
            that's always waiting for you.
          </p>

          <div className="hp-hero__cta">

            <Link
              to="/menu"
              className="hp-btn hp-btn--dark"
            >
              View Menu
            </Link>

            <Link
              to="/register"
              className="hp-btn hp-btn--ghost"
            >
              Join Free
            </Link>

          </div>

        </div>

        <div className="hp-hero__right" aria-hidden="true">

          <div className="hp-hero__big-num">
            ☕
          </div>

          <div className="hp-hero__badge">

            <span className="hp-hero__badge-score">
              4.9
            </span>

            <span className="hp-hero__badge-star">
              ★★★★★
            </span>

            <span className="hp-hero__badge-label">
              1,200+ reviews
            </span>

          </div>

          <div className="hp-hero__tag">
            Open · 7 AM – 10 PM
          </div>

        </div>

      </section>

      {/* TICKER */}
      <div className="hp-ticker" aria-hidden="true">

        <div className="hp-ticker__track">

          {
            Array(4)
              .fill([
                "Freindly Enviroment",
                "·",
                "Professional Cheif",
                "·",
                "Always Fresh",
                "·",
                "Bhadradri Kothagudem ,palvoncha near by petro bunk",
                "·"
              ])
              .flat()
              .map((w, i) => (

                <span
                  key={i}
                  className={w === "·" ? "hp-ticker__dot" : ""}
                >
                  {w}
                </span>

              ))
          }

        </div>

      </div>

      {/* MENU */}
      <section className="hp-menu">

        <div className="hp-menu__inner">

          <div className="hp-menu__head">

            <p className="hp-eyebrow">
              Today's Picks
            </p>

            <h2 className="hp-section-title">
              Crafted for You
            </h2>

          </div>

          <div className="hp-menu__grid">

            {
              SPECIALS.map((item, i) => (

                <div
                  className="hp-item"
                  key={i}
                  style={{ "--i": i }}
                >

                  <div className="hp-item__emoji">
                    {item.emoji}
                  </div>

                  <div className="hp-item__info">

                    <h3 className="hp-item__name">
                      {item.name}
                    </h3>

                    <p className="hp-item__desc">
                      {item.desc}
                    </p>

                  </div>

                  <span className="hp-item__price">
                    {item.price}
                  </span>

                </div>

              ))
            }

          </div>

        </div>

      </section>

    </main>
  );
}

export default HomePage;