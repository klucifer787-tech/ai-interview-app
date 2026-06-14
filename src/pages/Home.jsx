import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="flex flex-col items-center justify-center mt-32 px-4 text-center">
        <h1 className="text-6xl font-extrabold text-green-600">
          AI Powered Interview App
        </h1>

        <p className="mt-6 text-xl text-gray-700 max-w-2xl">
          Practice technical and HR interviews with AI, receive instant
          feedback, and improve your confidence before your dream job interview.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Start Interview
          </button>

          <button className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;