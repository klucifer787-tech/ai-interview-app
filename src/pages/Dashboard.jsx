function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold text-green-600">
        Welcome, Dinesh! 👋
      </h1>

      <p className="text-gray-600 mt-2">
        Ready for your next AI-powered interview?
      </p>

      <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
        Start New Interview
      </button>

      <div className="grid grid-cols-3 gap-6 mt-10">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Interviews Completed</h2>
          <p className="text-3xl font-bold text-green-600 mt-3">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Average Score</h2>
          <p className="text-3xl font-bold text-green-600 mt-3">84%</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">AI Feedback</h2>
          <p className="text-3xl font-bold text-green-600 mt-3">Good</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;