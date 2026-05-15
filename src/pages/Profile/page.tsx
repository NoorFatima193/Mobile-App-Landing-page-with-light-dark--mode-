import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="w-[90%] max-w-[1200px] mx-auto py-10 min-h-[70vh]">
      
      {/* Page Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
          User Profile 👤
        </h1>

        <p className="text-gray-600 dark:text-gray-300 max-w-[800px] mx-auto transition-colors duration-300">
          Manage your personal information, account settings, recent activities,
          and application preferences from your profile dashboard.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="lg:w-1/3">
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center transition-colors duration-300">
            
            {/* Avatar */}
            <div className="w-32 h-32 mx-auto bg-blue-500 rounded-full flex items-center justify-center text-5xl text-white shadow-md mb-4 border-4 border-white dark:border-gray-700 transition-colors duration-300">
              👤
            </div>

            <h2 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
              John Doe
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mb-6 transition-colors duration-300">
              Premium Member
            </p>

            {/* Buttons */}
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 mb-4">
              Edit Profile
            </button>

            <button className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-white font-semibold py-3 px-4 rounded-lg transition duration-300">
              Account Settings
            </button>

            {/* Contact Info */}
            <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6 text-left transition-colors duration-300">
              
              <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
                Contact Information
              </h3>

              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 mb-3">
                <span>📧</span>
                <span>john.doe@example.com</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 mb-3">
                <span>📱</span>
                <span>+1 (555) 123-4567</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <span>📍</span>
                <span>New York, USA</span>
              </div>

            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-2/3 flex flex-col gap-8">

          {/* Statistics */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-5 transition-colors duration-300">
              Profile Statistics 📊
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              
              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center transition-colors duration-300">
                <div className="text-3xl font-bold text-blue-500 dark:text-blue-400 mb-2">
                  12
                </div>

                <div className="text-gray-500 dark:text-gray-400">
                  Active Devices
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center transition-colors duration-300">
                <div className="text-3xl font-bold text-blue-500 dark:text-blue-400 mb-2">
                  45GB
                </div>

                <div className="text-gray-500 dark:text-gray-400">
                  Storage Used
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center transition-colors duration-300">
                <div className="text-3xl font-bold text-blue-500 dark:text-blue-400 mb-2">
                  Pro
                </div>

                <div className="text-gray-500 dark:text-gray-400">
                  Current Plan
                </div>
              </div>

            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md transition-colors duration-300">
            
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              Recent Activity 📈
            </h2>

            <div className="flex flex-col gap-6">

              {/* Activity 1 */}
              <div className="flex items-start gap-4">
                
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-green-500 shrink-0">
                  ✓
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    Subscription Renewed
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Your premium plan was successfully renewed for another month.
                  </p>

                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 block">
                    2 days ago
                  </span>
                </div>
              </div>

              {/* Activity 2 */}
              <div className="flex items-start gap-4">
                
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-500 shrink-0">
                  🔄
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    System Backup Completed
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Automatic cloud backup completed successfully.
                  </p>

                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 block">
                    5 days ago
                  </span>
                </div>
              </div>

              {/* Activity 3 */}
              <div className="flex items-start gap-4">
                
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-purple-500 shrink-0">
                  📱
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    New Device Added
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    You recently logged in from a new mobile device.
                  </p>

                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 block">
                    1 week ago
                  </span>
                </div>
              </div>

            </div>

            <button className="mt-8 text-blue-500 hover:text-blue-600 font-semibold transition duration-300">
              View All Activity →
            </button>
          </div>

          {/* Profile Benefits */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-5 transition-colors duration-300">
              Profile Benefits ⭐
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md transition-colors duration-300">
                <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
                  Secure Account
                </h3>

                <p className="text-gray-600 dark:text-gray-300">
                  Your account is protected with advanced authentication systems.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md transition-colors duration-300">
                <h3 className="text-xl font-semibold text-blue-500 dark:text-blue-400 mb-3">
                  Cloud Sync
                </h3>

                <p className="text-gray-600 dark:text-gray-300">
                  Access your profile and data from anywhere in the world.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
                  