import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

import "./App.css";

// Temporary page layout for sections still being developed
function Page({ number, title, subtitle, showReturnHome = false }) {
  return (
    <section className="page-placeholder">
      <p className="hero-label">KHISHA'S LAB / {number}</p>

      <h1>{title}</h1>
      <p>{subtitle}</p>
      {showReturnHome && (
        <Link className="page-home-link" to="/">
          Return Home <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="site">
        <Navbar />

        <main>
          <Routes>
            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* PROJECTS — INTERACTIVE WORKBENCH */}
            <Route path="/projects" element={<Projects />} />

            {/* CONTACT */}
            <Route path="/contact" element={<Contact />} />

            {/* RETIRED PAGE ROUTES */}
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="/skills" element={<Navigate to="/" replace />} />
            <Route path="/journey" element={<Navigate to="/" replace />} />
            <Route path="/journal" element={<Navigate to="/" replace />} />

            {/* UNKNOWN ROUTES */}
            <Route
              path="*"
              element={
                <Page
                  number="404"
                  title="Page Not Found."
                  subtitle="Looks like this page hasn't been brewed yet."
                  showReturnHome
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
