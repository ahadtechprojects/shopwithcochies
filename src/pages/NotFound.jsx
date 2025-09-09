import { Link } from "react-router-dom";
import { Ghost, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6">
      {/* Floating Ghost Icon */}
      <div className="relative mb-6">
        <Ghost className="w-24 h-24 text-gray-500 animate-bounce drop-shadow-lg" />
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-indigo-300/40 rounded-full blur-md animate-pulse"></div>
      </div>

      {/* Error Code */}
      <h1 className="text-8xl font-extrabold text-gray-900 tracking-tight mb-4">
        404
      </h1>

      {/* Message */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-3">
        Oops! Page not found
      </h2>
      <p className="text-gray-500 text-center max-w-md mb-8">
        The page you’re looking for might have been moved, deleted, or never
        existed. Don’t worry, let’s get you back on track!
      </p>

      {/* Back Home Button */}
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl text-lg font-medium shadow-md hover:bg-gray-800 transition-all"
      >
        <Home className="w-5 h-5" />
        Go Back Home
      </Link>
    </div>
  );
}
