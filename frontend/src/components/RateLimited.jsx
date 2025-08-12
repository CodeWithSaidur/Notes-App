import { AlertTriangle } from 'lucide-react'
export const RateLimited = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center bg-red-600-700-50 shadow-lg rounded-2xl p-8">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-12 h-12 text-red-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Too Many Requests
        </h1>
        <p className="text-gray-600 mb-6">
          Don't worry, you can try again in a few minutes.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition">
          Try Again
        </button>
      </div>
    </div>
  )
}
