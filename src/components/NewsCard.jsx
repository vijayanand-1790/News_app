const NewsCard = ({ article }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer">
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="rounded-lg mb-3"
        />
      )}
      <h2 className="text-lg font-bold mb-2">{article.title}</h2>
      <p className="text-gray-600 mb-3">{article.description || "No description available."}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 font-semibold hover:underline"
      >
        Read more →
      </a>
    </div>
  );
};

export default NewsCard;
