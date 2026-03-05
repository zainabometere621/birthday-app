export default function Surprise() {
  const petals = new Array(25).fill("🌸");

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-pink-100 overflow-hidden">

      {/* Falling petals */}
      {petals.map((petal, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 5 + Math.random() * 5 + "s",
            animationDelay: Math.random() * 3 + "s"
          }}
        >
          🌸
        </span>
      ))}

      {/* Message */}
      <div className="z-10 text-center p-6">
        <h1 className="text-5xl font-bold text-pink-700 mb-6">
          Happy Birthday Mummy!
        </h1>

        <p className="max-w-lg text-lg text-gray-700">
          Thank you for always supporting my dreams and being there for me. You’ve been a true blessing in my life, and I appreciate you more than words can say.
        </p>
      </div>

    </main>
  );
}