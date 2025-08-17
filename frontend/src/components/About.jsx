import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function About() {
  const navigate = useNavigate();

  return (
    <>
      <div className="max-w-screen-lg mx-auto px-4 py-20">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
        >
          ⬅ Back
        </button>

        <h1 className="text-3xl font-bold mb-6 text-center  text-pink-500">About Us</h1>

        <p className="text-gray-700 leading-relaxed mb-6 text-lg">
          Welcome to <span className="font-semibold  text-pink-500">Book Store</span> — your one-stop
          destination for exploring, learning, and growing through books.
          We are passionate about providing quality books, learning resources,
          and courses to help readers and learners of all ages expand their
          knowledge.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6 text-lg">
          Our mission is to create a community where book lovers can connect,
          discover new reads, and deepen their love for literature.
          Whether you’re a student, a professional, or a casual reader,
          we have something special for you.
        </p>

        <h2 className="text-2xl font-semibold mb-3  text-pink-500">Why Choose Us?</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Wide collection of books and courses</li>
          <li>Free and paid learning resources</li>
          <li>Easy-to-use and modern website</li>
          <li>Trusted by thousands of readers worldwide</li>
        </ul>
      </div>

      <Footer />
    </>
  );
}

export default About;
