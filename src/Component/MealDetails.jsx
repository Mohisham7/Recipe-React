import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "./Loader.jsx";
import Error from "./Error.jsx";

export default function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMeal(data.meals ? data.meals[0] : null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!meal) return <Error message="Meal Not Found ❌" />;

  // Ingredients
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push({
        ingredient: meal[`strIngredient${i}`],
        measure: meal[`strMeasure${i}`],
      });
    }
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <Link to="/" className="font-semibold font-[pacifico]">
        <h2 className="text-3xl font-bold mb-4">{meal.strMeal}</h2>
      </Link>

      <div className="grid md:grid-cols-3 gap-10 mt-8">
        {/* IMAGE + BUTTONS */}
        <div className="flex flex-col">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-2xl w-full mb-4"
          />

          <div className="flex gap-3 mt-3">
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 
                 bg-red-500 hover:bg-red-600 
                 text-white text-lg font-large font-semibold  
                 px-6 py-3 rounded-full transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.121 2.136c1.872.55 9.377.55 9.377.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.75 15.568V8.432L15.818 12 9.75 15.568Z" />
                </svg>
                youtube
              </a>
            )}

            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 
                 bg-green-500 hover:bg-green-600 
                 text-white text-lg font-large  font-medium 
                 px-6 py-3 rounded-full transition"
              >
                🌐 source
              </a>
            )}
          </div>
        </div>

        <div>
          <p className="text-black leading-relaxed font-[pacifico]">
            {meal.strInstructions}
          </p>
        </div>

        <div className="bg-white shadow rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4">Ingredients</h3>
          <ul className="space-y-2">
            {ingredients.map((item, index) => (
              <li key={index} className="flex justify-between border-b pb-1">
                <span>{item.ingredient}</span>
                <span className="text-black">{item.measure}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
