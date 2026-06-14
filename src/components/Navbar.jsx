function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-green-600">
        AI Interview
      </h1>

      <div className="space-x-6">
        <a href="#" className="text-gray-700 hover:text-green-600">Home</a>
        <a href="#" className="text-gray-700 hover:text-green-600">Features</a>
        <a href="#" className="text-gray-700 hover:text-green-600">Login</a>
      </div>
    </nav>
  );
}

export default Navbar;