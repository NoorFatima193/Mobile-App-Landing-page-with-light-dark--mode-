import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/page';

const Cart: React.FC = () => {
  return (
    <>
      <Header
        title="Your Subscription Cart 🛒"
        description1="Manage your selected mobile app services, subscriptions, and storage plans easily."
        description2="Review your items securely before proceeding to checkout."
        isCentered={true}
      />

      <div className="w-[90%] max-w-[1200px] mx-auto py-10 min-h-[70vh]">
        
        {/* Features Cards */}
        <section className="flex flex-wrap justify-center gap-5 mb-10">

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              🔒 Secure Payments
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              All payment transactions are encrypted and fully protected.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              ⚡ Fast Checkout
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Complete your subscription process quickly without delays.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              ☁️ Cloud Services
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Upgrade storage and app features anytime from your account.
            </p>
          </div>

        </section>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Cart Items */}
          <div className="lg:w-2/3">

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md transition-colors duration-300">

              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white transition-colors duration-300">
                Cart Items
              </h2>

              <div className="flex flex-col gap-6">

                {/* Item 1 */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-6 transition-colors duration-300">

                  <div className="flex items-center gap-4 mb-4 sm:mb-0">

                    <div className="w-20 h-20 bg-blue-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-3xl transition-colors duration-300">
                      📱
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
                        Premium App Subscription
                      </h3>

                      <p className="text-gray-500 dark:text-gray-400 text-sm transition-colors duration-300">
                        Monthly Plan
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-6">

                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden transition-colors duration-300">

                      <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">
                        -
                      </button>

                      <span className="px-4 font-semibold dark:text-white transition-colors duration-300">
                        1
                      </span>

                      <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">
                        +
                      </button>

                    </div>

                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 w-16 text-right">
                      $19.99
                    </p>

                    <button
                      className="text-red-500 hover:text-red-700 transition duration-300"
                      aria-label="Remove item"
                    >
                      ❌
                    </button>

                  </div>

                </div>

                {/* Item 2 */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-6 transition-colors duration-300">

                  <div className="flex items-center gap-4 mb-4 sm:mb-0">

                    <div className="w-20 h-20 bg-blue-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-3xl transition-colors duration-300">
                      ☁️
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
                        Cloud Storage Add-on
                      </h3>

                      <p className="text-gray-500 dark:text-gray-400 text-sm transition-colors duration-300">
                        100 GB Storage
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-6">

                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden transition-colors duration-300">

                      <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">
                        -
                      </button>

                      <span className="px-4 font-semibold dark:text-white transition-colors duration-300">
                        1
                      </span>

                      <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white transition-colors duration-300">
                        +
                      </button>

                    </div>

                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 w-16 text-right">
                      $4.99
                    </p>

                    <button
                      className="text-red-500 hover:text-red-700 transition duration-300"
                      aria-label="Remove item"
                    >
                      ❌
                    </button>

                  </div>

                </div>

              </div>

              {/* Continue Shopping */}
              <div className="mt-8">

                <Link
                  to="/"
                  className="text-blue-500 hover:text-blue-600 font-semibold transition duration-300"
                >
                  ← Continue Browsing
                </Link>

              </div>

            </div>

          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md transition-colors duration-300">

              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white transition-colors duration-300">
                Order Summary
              </h2>

              <div className="flex flex-col gap-4 mb-6">

                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
                    $24.98
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                    Tax
                  </span>

                  <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
                    $2.00
                  </span>
                </div>

                <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-4 mt-2 transition-colors duration-300">

                  <span className="font-bold text-lg text-gray-800 dark:text-white transition-colors duration-300">
                    Total
                  </span>

                  <span className="font-bold text-lg text-blue-500">
                    $26.98
                  </span>

                </div>

              </div>

              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-bold transition duration-300 mb-4">
                Proceed to Checkout
              </button>

              <div className="text-center text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                🔐 Secure Checkout Enabled
              </div>

            </div>

          </div>

        </div>

        {/* Extra Benefits Section */}
        <section className="flex flex-wrap justify-center gap-5 mt-10">

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">

            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              🚀 Instant Activation
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Premium services activate immediately after payment confirmation.
            </p>

          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">

            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              📱 Mobile Friendly
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Access and manage subscriptions easily on all devices.
            </p>

          </div>

          <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">

            <h3 className="text-xl font-semibold text-blue-500 mb-3">
              💬 24/7 Support
            </h3>

            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
              Our support team is always available for billing assistance.
            </p>

          </div>

        </section>

      </div>
    </>
  );
};

export default Cart;