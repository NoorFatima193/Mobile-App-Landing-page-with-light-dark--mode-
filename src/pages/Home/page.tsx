import React, { useEffect } from 'react';
import Header from '../../components/Header/page';

const Home: React.FC = () => {
  useEffect(() => {
    console.log("Mobile App Landing Page Loaded 🚀");
  }, []);

  const downloadApp = () => {
    alert("Download Started Successfully 🚀");
  };

  return (
    <>
      <Header
        title="Welcome to Our Mobile App"
        description1="Smart, Fast and Secure Mobile Application for your daily life."
        description2="Manage your tasks, stay secure, and enjoy a modern user experience."
        isCentered={true}
      >
        <button
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition duration-300"
          onClick={downloadApp}
        >
          Download Now
        </button>
      </Header>

      <section className="flex flex-wrap justify-center gap-5 p-5">
        <div className="w-[200px] p-2.5 bg-white dark:bg-gray-800 text-center rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-colors duration-300">
          <img
            src="/images/fast.jpg"
            alt="Fast Performance App Feature"
            className="w-[180px] h-[180px] object-cover rounded-lg block mx-auto"
          />
          <h3 className="text-xl font-bold mt-4 dark:text-white">Fast Performance</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Our app gives high speed and smooth performance.
          </p>
        </div>

        <div className="w-[200px] p-2.5 bg-white dark:bg-gray-800 text-center rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-colors duration-300">
          <img
            src="/images/secure.jpg"
            alt="Secure Data Protection Feature"
            className="w-[180px] h-[180px] object-cover rounded-lg block mx-auto"
          />
          <h3 className="text-xl font-bold mt-4 dark:text-white">Secure Data</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Your data is fully protected with strong security.
          </p>
        </div>

        <div className="w-[200px] p-2.5 bg-white dark:bg-gray-800 text-center rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-colors duration-300">
          <img
            src="/images/easy.jpg"
            alt="Easy to Use Interface Feature"
            className="w-[180px] h-[180px] object-cover rounded-lg block mx-auto"
          />
          <h3 className="text-xl font-bold mt-4 dark:text-white">Easy to Use</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Simple and beautiful interface for all users.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-6 dark:text-white">
          Pricing Plans
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 dark:border-gray-700 text-center transition-colors duration-300">
            <tbody>
              <tr className="bg-blue-500 text-white">
                <th className="p-3 border dark:border-gray-700">Plan</th>
                <th className="p-3 border dark:border-gray-700">Price</th>
                <th className="p-3 border dark:border-gray-700">Users</th>
              </tr>

              <tr className="dark:bg-gray-800 transition-colors duration-300">
                <td className="p-3 border dark:border-gray-700">Basic</td>
                <td className="p-3 border dark:border-gray-700">$10</td>
                <td className="p-3 border dark:border-gray-700">1 User</td>
              </tr>

              <tr className="dark:bg-gray-800 transition-colors duration-300">
                <td className="p-3 border dark:border-gray-700">Standard</td>
                <td className="p-3 border dark:border-gray-700">$20</td>
                <td className="p-3 border dark:border-gray-700">5 Users</td>
              </tr>

              <tr className="dark:bg-gray-800 transition-colors duration-300">
                <td className="p-3 border dark:border-gray-700">Premium</td>
                <td className="p-3 border dark:border-gray-700">$30</td>
                <td className="p-3 border dark:border-gray-700">Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default Home;
