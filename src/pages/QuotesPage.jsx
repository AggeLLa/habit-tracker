import { useState, useEffect } from "react";

function QuotesPage() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function fetchQuote() {
    setLoading(true);
    setError(null);
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then((data) => {
        setQuote(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Не удалось загрузить цитату 😢");
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="quotes-page">
      <h2>💬 Мотивационные цитаты</h2>
      <p className="quotes-desc">Получи вдохновение для новых привычек!</p>

      {loading && <p className="loading">Загрузка...</p>}
      {error && <p className="error">{error}</p>}

      {quote && !loading && (
        <div className="quote-card">
          <p className="quote-text">"{quote.quote}"</p>
          <p className="quote-author">— {quote.author}</p>
        </div>
      )}

      <button className="quote-btn" onClick={fetchQuote}>
        🔄 Новая цитата
      </button>
    </div>
  );
}

export default QuotesPage;