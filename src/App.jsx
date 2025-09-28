// Because of using "Newsapi.org" platform for the API integration, UI of this app will only be seen in Localhost not by the hosted site.

import { useEffect, useState } from "react";
import axios from "axios";
import NewsCard from "./components/NewsCard";
import CategoryFilter from "./components/CategoryFilter";

const API_KEY = "fff0f8e4b5c741a29104ce79cec23621";

const categories = ["general", "technology", "sports", "health", "business"];

function App() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
        if (query) {
          url = `https://newsapi.org/v2/everything?q=${query}&language=en&apiKey=${API_KEY}`;
        }
        const res = await axios.get(url);
        setArticles(res.data.articles);
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchTerm);
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-blue-500 via-pink-500 to-green-400">
      <h1 className="text-3xl font-bold text-center text-white mb-6">📰 Vijay's News App</h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex justify-center mb-6 gap-2">
        <input
          type="text"
          placeholder="Search news..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-l-lg border border-gray-300 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-white text-blue-600 rounded-r-lg font-semibold hover:bg-gray-200 transition"
        >
          Search
        </button>
      </form>

      {/* Category Filter */}
      <CategoryFilter selected={category} onSelect={setCategory} />

      {/* News Articles */}
      {loading ? (
        <p className="text-center text-white">Loading...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.length > 0 ? (
            articles.map((article, idx) => <NewsCard key={idx} article={article} />)
          ) : (
            <p className="text-center col-span-full text-white">
              No articles found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
