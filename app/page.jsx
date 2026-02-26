"use client";

import { useEffect, useMemo, useState } from "react";
import quotesList from "./qoutesArray";
import "./globals.css";

const getRandomQuote = (excludeQuote) => {
  if (!quotesList.length) {
    return { quote: "No quotes available.", author: "System" };
  }

  if (quotesList.length === 1) {
    return quotesList[0];
  }

  let candidate = quotesList[Math.floor(Math.random() * quotesList.length)];

  while (excludeQuote && candidate.quote === excludeQuote.quote && candidate.author === excludeQuote.author) {
    candidate = quotesList[Math.floor(Math.random() * quotesList.length)];
  }

  return candidate;
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [quote, setQuote] = useState(() => getRandomQuote());
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode");
    if (savedDarkMode === "true") {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
    document.body.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  const handleNextQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setQuote((prevQuote) => getRandomQuote(prevQuote));
      setIsAnimating(false);
    }, 140);
  };

  const subtitle = useMemo(
    () => (darkMode ? "Moody, focused, and elegant." : "Clean, warm, and readable."),
    [darkMode]
  );

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <h1>Quote Generator</h1>
          <p>{subtitle}</p>
        </div>

        <label className="theme-toggle" htmlFor="theme-toggle">
          <span>{darkMode ? "Dark" : "Light"} mode</span>
          <input
            id="theme-toggle"
            type="checkbox"
            checked={darkMode}
            onChange={(event) => setDarkMode(event.target.checked)}
            aria-label="Toggle dark mode"
          />
          <span className="track" aria-hidden="true" />
        </label>
      </header>

      <section className={`quote-card ${isAnimating ? "is-swapping" : ""}`} aria-live="polite">
        <p className="quote-text">{quote.quote}</p>
        <footer className="quote-footer">
          <p className="quote-author">— {quote.author}</p>
          <button type="button" className="next-button" onClick={handleNextQuote}>
            New quote
          </button>
        </footer>
      </section>
    </main>
  );
}
