import { useState } from "react";
import UrlForm from "./components/UrlForm";
import ShortenedUrl from "./components/ShortenUrl";
import UrlHistory from "./components/UrlHistory";
import { shortenUrl } from "./services/urlShortenerAPI";

function App() {
  const [currentUrl, setCurrentUrl] = useState({ original: "", shortened: "" });
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShortenUrl = async (longUrl) => {
    setIsLoading(true);
    setError("");

    try {
      const shortUrl = await shortenUrl(longUrl);

      const newEntry = {
        original: longUrl,
        shortened: shortUrl,
        timestamp: new Date().toISOString(),
      };

      setCurrentUrl(newEntry);
      setHistory((prev) => [newEntry, ...prev]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            URL Shortener
          </h1>
          <p className="text-gray-600 text-lg">
            Transform long URLs into short, shareable links instantly
          </p>
        </div>

        {/* Form */}
        <UrlForm onSubmit={handleShortenUrl} isLoading={isLoading} />

        {/* Error Message */}
        {error && (
          <div className="w-full max-w-3xl mx-auto mt-6">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3">
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Current Shortened URL */}
        <ShortenedUrl
          originalUrl={currentUrl.original}
          shortUrl={currentUrl.shortened}
        />

        {/* History */}
        <UrlHistory history={history} />
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600">
        <p>Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}

export default App;
