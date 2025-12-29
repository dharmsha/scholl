"use client";

export default function InquiryPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Admission Inquiry Form
        </h2>

        <form action="/thank-you">
          <div className="mb-4">
            <label className="block mb-1 font-medium">Student Name</label>
            <input
              type="text"
              required
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Mobile Number</label>
            <input
              type="tel"
              required
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Enter mobile number"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Enter email"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Course Interested</label>
            <select className="w-full border rounded-lg px-4 py-2">
              <option>B.Tech</option>
              <option>MBA</option>
              <option>BCA</option>
              <option>MCA</option>
              <option>Diploma</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Message</label>
            <textarea
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Your query..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}
