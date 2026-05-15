
          import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const validateSignup = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      alert('Please fill all fields ❌');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match ❌');
      return;
    }

    alert('Account Created Successfully ✅');

    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
  };

  return (
    <>
      <Header
        title="Create Your Account"
        description1="Join MobileApp today and unlock premium features, dashboard access, and secure services."
        description2="Register now to enjoy a secure and modern mobile application experience."
        isCentered={true}
      />

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 py-8">

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            ⭐ Free Registration
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            No hidden charges, completely free registration process.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            🔐 Secure Platform
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Your data is protected with advanced security systems.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            ⚡ Fast Registration
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Create your account in less than 2 minutes.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
          <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
            📱 Mobile Friendly
          </h3>

          <p className="text-gray-600 dark:text-gray-300">
            Fully optimized for mobile, tablet, and desktop devices.
          </p>
        </div>

      </section>

      <section className="w-[90%] max-w-[1200px] mx-auto py-8">

        <div className="text-center mb-6">

          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3 transition-colors duration-300">
            Registration Form 📝
          </h2>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Fill all details correctly to create your account.
          </p>

        </div>

        <form
          className="w-full max-w-[450px] mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex flex-col gap-4 transition-colors duration-300"
          onSubmit={validateSignup}
        >

          <label className="font-semibold text-gray-700 dark:text-gray-300">
            Full Name
          </label>

          <input
            type="text"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-md outline-none focus:border-blue-500 transition-colors duration-300"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label className="font-semibold text-gray-700 dark:text-gray-300">
            Email Address
          </label>

          <input
            type="email"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-md outline-none focus:border-blue-500 transition-colors duration-300"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <label className="font-semibold text-gray-700 dark:text-gray-300">
            Password
          </label>

          <input
            type="password"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-md outline-none focus:border-blue-500 transition-colors duration-300"
            placeholder="Create password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <label className="font-semibold text-gray-700 dark:text-gray-300">
            Confirm Password
          </label>

          <input
            type="password"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-md outline-none focus:border-blue-500 transition-colors duration-300"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                confirmPassword: e.target.value,
              })
            }
          />

          <div className="text-center mt-4">

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 transition duration-300 text-white px-6 py-3 rounded-lg shadow-md"
            >
              Create Account
            </button>

          </div>

        </form>

      </section>

      <Header
        title="Why Register?"
        description1="Registration provides secure access to all premium features and services."
        isCentered={true}
      >

        <div className="flex flex-wrap justify-center gap-5 mt-6">

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              ✔ Personalized Experience
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Get features based on your usage and preferences.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              ✔ Dashboard Access
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Manage everything from your personal dashboard.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              ✔ Updates & Notifications
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Stay updated with latest improvements and features.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              ✔ 24/7 Support
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Our team is always available to help you anytime.
            </p>
          </div>

        </div>

      </Header>

      <section className="w-[90%] max-w-[1200px] mx-auto py-8">

        <div className="text-center mb-6">

          <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
            Frequently Asked Questions ❓
          </h2>

        </div>

        <div className="flex flex-wrap justify-center gap-5">

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              Is registration free?
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Yes, completely free for all users.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              Can I update my details?
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Yes, you can edit your profile anytime.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 w-[250px] p-5 rounded-xl shadow-md text-center transition-colors duration-300">
            <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
              Is my data safe?
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              Yes, we use strong security systems.
            </p>
          </div>

        </div>

      </section>
    </>
  );
};

export default Register;