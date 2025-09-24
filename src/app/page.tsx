export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-700 to-purple-600 text-white text-center px-6 border-8 border-indigo-300">
      <h1 className="text-6xl font-extrabold mb-6">AI & Technology</h1>
      <p className="text-lg max-w-2xl">
        Latest innovations in artificial intelligence, machine learning, and robotics shaping the future.
      </p>
      <button className="mt-6 bg-white text-indigo-700 font-bold px-6 py-3 rounded-lg shadow hover:bg-indigo-100 transition">
        Explore AI
      </button>
    </div>
  );
}
