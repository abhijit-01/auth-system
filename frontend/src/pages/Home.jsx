import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Left side - Text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-10">
        <h1 className="text-5xl font-bold leading-tight mb-6">
          Secure. Fast.
          <br />
          Built for modern applications.
        </h1>

        <p className="text-gray-400 text-lg mb-8">
          A production-ready authentication system built with MERN stack.
          Register users, protect routes, and manage sessions with
          industry-standard security and performance.
        </p>

        <div className="flex gap-4">
          <Link
            to="/register"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Right side - Image / Visual */}
      <div className="hidden md:block w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
          alt="Authentication System"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
      </div>
    </div>
  );
};

export default Home;
