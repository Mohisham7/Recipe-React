import { Link } from "react-router-dom";

export default function MealCard({ meal }) {
  return (
    <div
      className="relative bg-white rounded-3xl shadow-md 
                 pt-28 lg:pt-18 pb-4 text-center 
                 transition hover:scale-105 group"
    >
      <div className="absolute -top-16 left-1/2 -translate-x-1/2">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-32 h-32 rounded-full object-cover 
                     group-hover:rotate-[360deg] duration-700 
                     transition-all translate-y-9 
                     drop-shadow-xl shadow-2xl"
        />
      </div>

      <h3 className="text-lg mt-6 lg:mt-10 font-semibold font-[pacifico]">
        {meal.strMeal.split(" ").slice(0, 2).join(" ")}
      </h3>

      {meal.strArea && (
        <p className="flex items-center justify-center gap-2 text-green-600 mt-2">
          🌍 {meal.strArea}
        </p>
      )}

      <Link
        to={`/meal/${meal.idMeal}`}
        className="inline-block mt-6 bg-green-500 hover:bg-green-600 
                   transition text-white px-8 py-3 rounded-full font-medium"
      >
        View Recipe
      </Link>
    </div>
  );
}
