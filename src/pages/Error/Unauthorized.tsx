import { Link } from "react-router-dom";
import { Lock } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-4 rounded-full">
            <Lock className="w-10 h-10 text-red-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-6">
          Sorry, you don’t have permission to view this page.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Go Home
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 border border-gray-300 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Login Again
          </Link>
        </div>
      </div>
    </div>
  );
}
