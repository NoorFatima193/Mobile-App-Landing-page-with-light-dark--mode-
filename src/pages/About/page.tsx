import React from 'react';
import Header from '../../components/Header/page';

const About: React.FC = () => {
  return (
    <>
      <Header
        title="About Our Mobile App"
        description1="We are dedicated to revolutionizing how you interact with technology. Our application is built with the user in mind, ensuring that every feature serves a purpose."
        description2="We combine high-end security with a seamless user interface to give you the best mobile experience possible in 2026."
        isCentered={true}
      />

      {/* Core Objectives */}
      <h2 className="text-3xl font-bold text-center mt-10 mb-6 text-gray-800 dark:text-white transition-colors duration-300">
        Our Core Objectives
      </h2>

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5">

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🔒 User Privacy
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            We implement end-to-end encryption to keep user data secure and private.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            ⚡ High Speed
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Optimized servers provide fast and smooth app performance for all users.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🛠 24/7 Support
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Our support team is always available to solve technical problems quickly.
          </p>
        </div>

      </section>

      {/* Global Impact */}
      <h2 className="text-3xl font-bold text-center mt-12 mb-6 text-gray-800 dark:text-white transition-colors duration-300">
        Our Global Impact
      </h2>

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5">

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            📱 1M+ Downloads
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Millions of users trust our application for productivity and daily tasks.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🌍 50+ Countries
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Our platform supports users from different regions around the world.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            ⭐ Top Rated
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Ranked among the best productivity applications for modern users.
          </p>
        </div>

      </section>

      {/* Mission & Vision */}
      <h2 className="text-3xl font-bold text-center mt-12 mb-6 text-gray-800 dark:text-white transition-colors duration-300">
        Mission & Vision
      </h2>

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 mb-10">

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🎯 Our Mission
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            To provide smart digital solutions that improve everyday productivity.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-all duration-300 hover:-translate-y-2">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🚀 Our Vision
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            To become the most trusted and innovative mobile platform worldwide.
          </p>
        </div>

      </section>

      {/* Team Section */}
      <h2 className="text-3xl font-bold text-center mt-12 mb-6 text-gray-800 dark:text-white transition-colors duration-300">
        Meet Our Team
      </h2>

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-8 mb-12">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-[250px] transition-all duration-300 hover:-translate-y-2">

          <div className="w-24 h-24 mx-auto bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-4xl mb-4 transition-colors duration-300">
            👩‍💻
          </div>

          <h3 className="text-xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
            Alice Smith
          </h3>

          <p className="text-blue-500 dark:text-blue-400 font-semibold mb-2 transition-colors duration-300">
            Lead Developer
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Expert in React and modern UI architecture development.
          </p>

        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-[250px] transition-all duration-300 hover:-translate-y-2">

          <div className="w-24 h-24 mx-auto bg-green-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-4xl mb-4 transition-colors duration-300">
            👨‍🎨
          </div>

          <h3 className="text-xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
            Bob Johnson
          </h3>

          <p className="text-blue-500 dark:text-blue-400 font-semibold mb-2 transition-colors duration-300">
            UI/UX Designer
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Creates modern, attractive, and user-friendly app interfaces.
          </p>

        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg text-center w-[250px] transition-all duration-300 hover:-translate-y-2">

          <div className="w-24 h-24 mx-auto bg-purple-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-4xl mb-4 transition-colors duration-300">
            👩‍💼
          </div>

          <h3 className="text-xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
            Carol White
          </h3>

          <p className="text-blue-500 dark:text-blue-400 font-semibold mb-2 transition-colors duration-300">
            Product Manager
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Ensures the application delivers the best experience to users.
          </p>

        </div>

      </section>
    </>
  );
};

export default About;