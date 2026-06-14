function Signup() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
        <h1 className="text-3xl font-bold text-green-600 text-center">
          Create Account
        </h1>

        <p className="text-gray-600 text-center mt-2">
          Join AI Interview
        </p>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full mt-6 p-3 border rounded-lg"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mt-4 p-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mt-4 p-3 border rounded-lg"
        />

        <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default Signup;