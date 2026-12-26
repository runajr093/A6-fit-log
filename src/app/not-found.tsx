import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-8xl md:text-9xl font-extrabold text-green-500">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-3 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 px-7 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition duration-300 shadow-md"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;