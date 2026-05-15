import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const validateLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      alert('Please fill all fields ❌');
      return;
    }

    alert('Login Successful ✅');
  };

  return (
    <>
      <Header
        title="Welcome Back 👋"
        description1="Login to your account to access all features of the Mobile App including dashboard, settings, and updates."
        description2="Secure login system ensures your personal data remains protected at all times."
        isCentered={true}
      />

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 py-8">
        
        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            🔐 Secure Login
          </h3>
          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Your account is protected with advanced encryption and secure authentication system.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            ⚡ Fast Access
          </h3>
          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Login process is optimized for quick access without delays or loading issues.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            📱 Multi Device Support
          </h3>
          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Access your account from mobile, tablet, or desktop anytime, anywhere.
          </p>
        </div>

      </section>

      <section className="w-[90%] max-w-[1200px] mx-auto py-8">
        
        <div className="text-center mb-6">
          
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300 mb-3">
            User Login Form 🧾
          </h2>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-2">
            Please enter your registered email and password to continue.
          </p>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Make sure your credentials are correct to avoid login errors.
          </p>

        </div>

        <form
          className="w-full max-w-[450px] mx-auto bg-white dark:bg-gray-800 transition-colors duration-300 p-6 rounded-xl shadow-md flex flex-col gap-4"
          onSubmit={validateLogin}
        >
          
          <label className="font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">
            Email Address
          </label>

          <input
            type="email"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white transition-colors duration-300 p-3 rounded-md outline-none focus:border-blue-500"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <label className="font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">
            Password
          </label>

          <input
            type="password"
            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white transition-colors duration-300 p-3 rounded-md outline-none focus:border-blue-500"
            placeholder="Enter your password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 transition duration-300 text-white px-6 py-3 rounded-lg"
            >
              Login
            </button>
          </div>

        </form>

      </section>

      <Header
        title="Need Help? ❓"
        description1="If you are facing any issue while logging in, you can check the help cards below."
        isCentered={true}
      >
        
        <div className="flex flex-wrap justify-center gap-5 mt-6">
          
          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              🔑 Forgot Password
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Reset your password easily using your registered email address.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              📝 New User
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Create a new account from the signup page in just a few steps.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              📞 Support Team
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Contact our support team for login or technical assistance anytime.
            </p>
          </div>

        </div>

      </Header>

      <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 py-8">
        
        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            🛡️ Account Safety
          </h3>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            We use strong security systems to protect your personal data.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            📡 Real-Time Monitoring
          </h3>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Suspicious activity is monitored to keep your account safe.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
          <h3 className="text-xl font-semibold text-blue-500 mb-3">
            🔒 Data Protection
          </h3>

          <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
            Your login information is never shared or exposed to third parties.
          </p>
        </div>

      </section>
    </>
  );
};

export default Login;