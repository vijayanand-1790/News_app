const categories = ["general", "technology", "sports", "health", "business"];

const CategoryFilter = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer ${
            selected === cat
              ? "bg-gray-700 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
