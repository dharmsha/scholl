export default function ThankYou() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Thank You!
        </h1>
        <p className="text-lg">
          Your admission inquiry has been submitted successfully.
        </p>

        <a
          href="/"
          className="inline-block mt-6 text-blue-600 font-semibold"
        >
          Go Back to Home
        </a>
      </div>
    </div>
  );
}
