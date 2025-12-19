const categories = [
  "All",
  "Beef",
  "Breakfast",
  "Chicken",
  "Dessert",
  "Goat",
  "Lamb",
  "Miscellaneous",
  "Pasta",
  "Pork",
  "Seafood",
  "Side",
  "Starter",
  "Vegan",
  "Vegetarian",
];

export default function Categories({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-10 pb-24">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className="px-5 py-2 rounded-full border hover:bg-black  hover:text-white transition font-[pacifico]"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
