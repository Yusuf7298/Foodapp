import styles from './food.module.css';
import { useState, useEffect, use } from "react";

const BASE_URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "0a1298cc75b94255baa3cbd18c6aa7de";
export default function Search({ foodData, setFoodData }) {
  const [query, setQuery] = useState("pasta");
  useEffect(() => {
    async function fetchFood() {
      const response = await fetch(`${BASE_URL}?query=${query}&apiKey=${API_KEY}`);
      const data = await response.json();
      setFoodData(data.results);
    }
    fetchFood();
  }, [query]);

  return (
    <div className={styles.search}>
      <input
        value={query}
        type="text"
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search food..."
      />
    </div>
  );
}
