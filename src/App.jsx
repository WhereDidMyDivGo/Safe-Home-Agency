import { useEffect, useState } from "react";
import "./App.css";
import data from "./data.json";

function App() {
  const [route, setRoute] = useState(window.location.pathname || "/");
  const [theme, setTheme] = useState("dark");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path) => {
    if (path === route) return;
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [theme]);

  const Header = () => {
    return (
      <header className="header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="logo">SH</div>
          <div>
            <div className="title">Safe Home Agency</div>
            <div className="muted">Homes & Properties - Listings</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="btn sign-in" onClick={() => {}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zM4 20c0-3.866 3.582-7 8-7s8 3.134 8 7v1H4v-1z" fill="currentColor" />
            </svg>
            <span>Sign in</span>
          </button>

          <button className={`theme-toggle ${theme === "light" ? "on" : ""}`} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            <div className="dot" />
          </button>

          <select className="lang-select" onChange={(e) => {}} aria-label="Language">
            <option>EN</option>
            <option>KA</option>
            <option>RU</option>
          </select>
        </div>
      </header>
    );
  };

  const Home = () => {
    return (
      <div className="app">
        <div className="layout">
          <div className="search-row">
            <input className="search-input" placeholder="Search by name" />
            <button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>
              {filtersOpen ? "Hide Filters" : "Filter"}
            </button>
          </div>
          <div className={`filters ${filtersOpen ? "open" : "closed"}`}>
            <h3>Filter</h3>
            <div className="filter-row">
              <label>Name</label>
              <input placeholder="Property name" />
            </div>
            <div className="filter-row">
              <label>Location</label>
              <input placeholder="Tbilisi, Georgia" />
            </div>
            <div className="filter-row">
              <label>Price</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input placeholder="min" />
                <input placeholder="max" />
              </div>
            </div>
            <div className="filter-row">
              <label>Area (m²)</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input placeholder="min" />
                <input placeholder="max" />
              </div>
            </div>
            <div className="filter-row">
              <label>Rooms</label>
              <input placeholder="e.g. 3" />
            </div>
            <div className="filter-row">
              <label>Floors</label>
              <input placeholder="e.g. 2" />
            </div>
          </div>

          <main className="content">
            <div className="grid">
              {data.map((p) => (
                <article key={p.visible_id} className="card" onClick={() => navigate(`/${p.visible_id}`)} style={{ cursor: "pointer" }}>
                  <img src={p.images[0]} alt={p.name} />
                  <div className="card-body">
                    <div className="card-row">
                      <div>
                        <div style={{ fontWeight: 700 }}>{p.name}</div>
                        <div className="meta muted">
                          {p.location} • {p.street}
                        </div>
                      </div>
                      <div className="price">
                        {p.currency} {p.price.toLocaleString()}
                      </div>
                    </div>

                    <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div className="meta">
                        {p.area} m² • {p.bedrooms} bd • {p.rooms} rooms
                      </div>
                      <div className="meta">
                        Floor {p.floor} • {p.transaction_type}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="pagination">
              <div className="page">Prev</div>
              <div className="page">1</div>
              <div className="page">2</div>
              <div className="page">3</div>
              <div className="page">Next</div>
            </div>
          </main>
        </div>
      </div>
    );
  };

  const Footer = () => {
    return (
      <footer className="site-footer">
        <div>
          <h4>Safe Home Agency</h4>
          <div>123 Mockup Ave, Tbilisi</div>
          <div className="muted">support@safehome.example</div>
        </div>
        <div>
          <h4>Social</h4>
          <div className="socials">
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
        <div>
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <br />
          <a href="#">Contact Us</a>
        </div>
        <div>
          <h4>Information</h4>
          <a href="#">About</a>
          <br />
          <a href="#">Terms</a>
        </div>
      </footer>
    );
  };

  const Details = ({ id }) => {
    const prop = data.find((x) => x.visible_id === id);
    if (!prop)
      return (
        <div className="app">
          <div style={{ padding: 20 }}>
            <div className="back" onClick={() => navigate("/")}>
              ← Back to listings
            </div>
            <div className="muted">Property not found.</div>
          </div>
        </div>
      );

    return (
      <div className="app">
        <div className="back" onClick={() => navigate("/")}>
          ← Back to listings
        </div>
        <div className="details">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ margin: 0 }}>{prop.name}</h2>
              <div className="muted">
                {prop.location} — {prop.street} • ID: {prop.visible_id}
              </div>
            </div>
            <div className="price" style={{ fontSize: 18 }}>
              {prop.currency} {prop.price.toLocaleString()}
            </div>
          </div>

          <div className="gallery" style={{ marginTop: 12 }}>
            {prop.images.slice(0, 3).map((src, i) => (
              <img key={i} src={src} alt={`${prop.name} ${i}`} />
            ))}
          </div>

          <div style={{ marginTop: 8 }}>{prop.description}</div>

          <div className="specs">
            <div className="spec">Area: {prop.area} m²</div>
            <div className="spec">Bedrooms: {prop.bedrooms}</div>
            <div className="spec">Rooms: {prop.rooms}</div>
            <div className="spec">Floor: {prop.floor}</div>
            <div className="spec">Floors in building: {prop.floors_total}</div>
            <div className="spec">Type: {prop.property_type}</div>
            <div className="spec">Transaction: {prop.transaction_type}</div>
            <div className="spec">Status: {prop.statuses}</div>
            <div className="spec">
              Geo: {prop.geolocation.lat}, {prop.geolocation.lng}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const maybe = route.replace(/\//g, "");
  return (
    <>
      <Header />
      {route === "/" || route === "" ? <Home /> : <Details id={maybe} />}
      <Footer />
    </>
  );
}

export default App;
