import { useNavigate } from "react-router-dom";
import image from "/src/assets/mummh.jpeg";

export default function LandingPage() {
  const navigate = useNavigate();

  const hearts = new Array(20).fill("❤️");

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-pink-100 text-center p-6 overflow-hidden">

      {/* Floating hearts */}
      {hearts.map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 5 + Math.random() * 5 + "s",
            animationDelay: Math.random() * 3 + "s",
          }}
        >
          ❤️
        </span>
      ))}

      {/* Image */}
      <img
        src={image}
        alt="Birthday"
        className="w-56 h-56 rounded-full shadow-2xl object-cover float
        hover:scale-110 hover:rotate-3 transition duration-500
        border-4 border-white"
      />

      {/* Title */}
      <h1 className="text-5xl font-bold mt-6 text-purple-800 drop-shadow-lg">
        Happy Birthday Mummy!
      </h1>

      {/* Text */}
      <p className="mt-4 max-w-md text-gray-700 text-lg">
          May your light continue to shine bright every passing day, weeks, months, and years.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/surprise")}
        className="mt-8 px-8 py-3 bg-purple-600 text-white rounded-full shadow-lg
        hover:bg-purple-700 hover:scale-105 transition animate-bounce"
      >
        Click for a Surprise 🎁
      </button>

    </main>
  );
}