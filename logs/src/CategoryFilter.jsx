import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CategoryFilter({ selectedCategory, onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/api/categories`);
        // ✅ Ensure we store an array
        setCategories(res.data.categories || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return <div>Loading categories...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="category-filter">
      {categories.map((cat, idx) => {
        const categoryName = typeof cat === 'string' ? cat : cat.name;
        const isActive = selectedCategory === categoryName;
        return (
          <button
            key={cat.id || idx}
            onClick={() => onSelectCategory(categoryName)}
            className={isActive ? 'active' : ''}
          >
            {categoryName}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
