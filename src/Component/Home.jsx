import { useEffect, useState } from "react";
import Categories from "./Categories.jsx";
import MealCard from "./MealCard.jsx";
import Loader from "./Loader.jsx";
import Error from "./Error.jsx";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMeals = (url) => {
    setLoading(true);
    setError("");

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) {
          setMeals(data.meals);
        } else {
          setMeals([]);
          setError("No meals found ❌");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong ❌");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMeals("https://www.themealdb.com/api/json/v1/1/search.php?s=");
  }, []);

  const getByCategory = (cat) => {
    const url =
      cat === "All"
        ? "https://www.themealdb.com/api/json/v1/1/search.php?s="
        : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`;

    fetchMeals(url);
  };

  return (
    <div className="container mx-auto px-6 py-10 bg-[#F9F8F6]">
      <h1
        className="mb-8 text-4xl md:text-5xl font-pacifico bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent font-[cursive] font-bold
"
      >
        Learn, Cook, Eat Your Food
      </h1>

      <Categories onSelect={getByCategory} />

      {loading && <Loader />}
      {error && <Error message={error} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-24 mt-10">
        {meals.map((meal) => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}
