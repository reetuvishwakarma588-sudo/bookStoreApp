import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Contact() {
  const navigate = useNavigate();

  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 py-20">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
        >
          ⬅ Back
        </button>

        <h1 className="text-3xl font-bold mb-8 text-center  text-pink-500">Contact Us</h1>

        <form className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Email address"
              className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Message */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              placeholder="Type your message"
              rows="4"
              className="w-full border px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-800 duration-200"
          >
            Submit
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
