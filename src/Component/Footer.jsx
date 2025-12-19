import logoo from "../assets/logoo.png";

export default function Footer() {
  return (
    <footer className="w-full bg-white py-6 mt-10 relative z-50">
      <div className="container mx-auto flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img src={logoo} alt="Recipe Logo" className="w-10 h-10" />
          <span className="text-xl font-semibold">Recipe</span>
        </div>

        <a
          href="#"
          className="text-xl font-semibold text-blue-600 hover:underline"
        >
          Route
        </a>
      </div>

      <hr className="my-6 border-gray-200" />

      <p className="text-center text-gray-500 text-sm">
        © 2025 Nagy Osama™. All Rights Reserved.
      </p>
    </footer>
  );
}
