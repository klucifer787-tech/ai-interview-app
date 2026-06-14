function Login() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
        <h1 className="text-3xl font-bold text-green-600 text-center">
          AI Interview
        </h1>

        <p className="text-gray-600 text-center mt-2">
          Login to continue
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mt-6 p-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mt-4 p-3 border rounded-lg"
        />

        <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
          Login
        </button>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{" "}
          <span className="text-green-600 font-semibold cursor-pointer">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;