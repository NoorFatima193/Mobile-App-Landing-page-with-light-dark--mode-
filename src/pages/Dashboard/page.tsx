import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
    return (
        <>
            {/* Header Section */}
            <header className="text-center py-8 px-4">
                <h1 className="text-4xl font-bold text-gray-800 dark:text-white transition-colors duration-300 mb-4">Welcome to Your Dashboard 👋</h1>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-[900px] mx-auto mb-3">
                    This mobile application dashboard is developed to provide users
                    with a centralized system for accessing all important services
                    and pages efficiently.
                </p>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-[900px] mx-auto mb-3">
                    The project is built using React JS TypeScript and follows
                    a modern component-based architecture for better performance
                    and code organization.
                </p>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-[900px] mx-auto">
                    Explore the modules below and manage your activities easily
                    from one place.
                </p>
            </header>

            {/* Intro Section */}
            <section className="text-center py-4 px-4">
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-[900px] mx-auto mb-3">
                    Use the cards below to navigate through different modules
                    such as features, authentication, support, and homepage access.
                </p>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-[900px] mx-auto">
                    Everything is organized to help you save time and
                    improve user experience.
                </p>
            </section>

            {/* Navigation Cards */}
            <main className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-6 py-8">
                {/* App Features */}
                <Link to="/features" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">📱 App Features</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Explore advanced mobile app features including
                        live chat, cloud storage, security tools,
                        notifications, and modern UI components.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        This section explains all functionalities
                        available inside the application.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        View Features →
                    </p>
                </Link>

                {/* About Us */}
                <Link to="/about" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">ℹ️ About Us</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Learn about the purpose, goals, and development
                        process of the mobile application.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Get information about technologies used,
                        team members, and project background.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        Learn More →
                    </p>
                </Link>

                {/* Contact */}
                <Link to="/contact" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">📞 Contact Support</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Contact our support team for help,
                        report issues, ask questions,
                        or share suggestions.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        We are always ready to assist users
                        and provide the best support services.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        Contact Now →
                    </p>
                </Link>

                {/* Login */}
                <Link to="/login" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">🔐 Login</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Access your account securely using
                        your email and password credentials.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Authentication protects user accounts
                        and maintains account privacy.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        Login Now →
                    </p>
                </Link>

                {/* Signup */}
                <Link to="/signup" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">📝 Signup</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Create a new account and become part
                        of our mobile application system.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        The signup process is simple and allows
                        users to access all application services.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        Create Account →
                    </p>
                </Link>

                {/* Home */}
                <Link to="/" className="group bg-white dark:bg-gray-800 transition-colors duration-300 w-[280px] p-5 rounded-xl shadow-md hover:bg-blue-500 hover:-translate-y-2 transition duration-300 text-center flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold text-blue-500 mb-3 group-hover:text-white transition duration-300">🏠 Home</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Return to the main landing page
                        of the mobile application anytime.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-3 group-hover:text-white transition duration-300">
                        Explore homepage content, services,
                        and overall project information.
                    </p>
                    <p className="font-bold text-gray-800 dark:text-white transition-colors duration-300 group-hover:text-white transition duration-300">
                        Go to Home →
                    </p>
                </Link>
            </main>

            {/* Statistics Section */}
            <section className="text-center py-8 px-4">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300 mb-4">Application Statistics 📊</h2>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-8 max-w-[900px] mx-auto">
                    The mobile application continues to improve user engagement
                    and system performance through modern technologies.
                </p>
                <div className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5">
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">1000+ Users</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Thousands of users can access and use
                            the application efficiently.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">24/7 Support</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Support services are available anytime
                            for user assistance and guidance.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">Secure System</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Advanced authentication methods improve
                            account and data security.
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="text-center py-8 px-4">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300 mb-4">Why Choose Our Application? ⭐</h2>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-8 max-w-[900px] mx-auto">
                    Our mobile application is designed to provide users
                    with speed, security, and simplicity.
                </p>
                <div className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5">
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ User Experience</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Clean interface improves usability
                            and navigation experience.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ High Performance</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Optimized React structure improves
                            application speed and responsiveness.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Reliable Services</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Users can depend on secure
                            and stable system functionality.
                        </p>
                    </div>
                </div>
            </section>

            {/* Dashboard Guide */}
            <section className="text-center py-8 px-4 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white transition-colors duration-300 mb-4">Dashboard Guide 📈</h2>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-8 max-w-[900px] mx-auto">
                    The dashboard is designed with important principles
                    to provide a smooth and user-friendly experience.
                </p>
                <div className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5">
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Secure Authentication</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Login and signup systems protect user accounts
                            from unauthorized access.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Responsive Design</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            The dashboard works efficiently on desktop,
                            tablet, and mobile devices.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Easy Accessibility</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Simple navigation helps users access
                            all sections without confusion.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Modern Interface</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Modern layouts and organized cards
                            improve visual appearance.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Fast Navigation</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            React Router provides smooth page navigation
                            without unnecessary reloads.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-blue-500 mb-3">✔ Organized Components</h3>
                        <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">
                            Component-based structure makes
                            code reusable and manageable.
                        </p>
                    </div>
                </div>
            </section>

        </>
    );
};

export default Dashboard;