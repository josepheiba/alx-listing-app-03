import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          ALX Listing App
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome to our booking platform
        </p>
        <Link 
          href="/booking" 
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
        >
          Go to Booking Page
        </Link>
      </div>
    </div>
  );
}
