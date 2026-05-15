import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const validateContact = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, message } = formData;
        if (!name || !email || !message) {
            alert("Please fill all fields ❌");
            return;
        }
        alert("Message Sent Successfully ✅");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <>
            <Header 
                title="Contact Us"
                description1="We are always ready to assist you with any questions, technical issues, or feedback."
                description2="Our support team ensures quick response and reliable solutions for every user."
                isCentered={true}
            />

            <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 py-8">
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">📞 Phone Support</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-2">+92 300 0000000</p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 text-sm">Available Monday to Saturday</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">📧 Email Support</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-2">support@mobileapp.com</p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 text-sm">Response within 24 hours</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">📍 Office Location</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 mb-2">Gujranwala, Punjab, Pakistan</p>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 text-sm">Visit by appointment only</p>
                </div>
            </section>

            <Header 
                title="💡 Why Contact Us?"
                description1="We provide fast, secure, and reliable support for all MobileApp users."
                isCentered={true}
            />

            <section className="w-[90%] max-w-[1200px] mx-auto py-8">
                <form className="w-full max-w-[450px] mx-auto bg-white dark:bg-gray-800 transition-colors duration-300 p-6 rounded-xl shadow-md flex flex-col gap-4" onSubmit={validateContact}>
                    <label className="font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">Your Name</label>
                    <input type="text" className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white transition-colors duration-300 p-3 rounded-md outline-none focus:border-blue-500" placeholder="Enter your name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />

                    <label className="font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">Email Address</label>
                    <input type="email" className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white transition-colors duration-300 p-3 rounded-md outline-none focus:border-blue-500" placeholder="Enter your email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />

                    <label className="font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-300">Message</label>
                    <textarea className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white transition-colors duration-300 p-3 rounded-md outline-none focus:border-blue-500" rows={5} placeholder="Write your message" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>

                    <div className="text-center mt-2">
                        <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition duration-300">
                            Send Message
                        </button>
                    </div>
                </form>
            </section>

            <section className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-center gap-5 py-8">
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">🚨 Emergency Support</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Instant help for urgent technical problems anytime.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">💬 Live Chat</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Talk directly with our support team in real-time.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">🛠 Technical Assistance</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">We solve login, bugs, and app issues quickly.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">⚡ Priority Response</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Urgent queries are handled on top priority.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">📞 Direct Helpline</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Call us directly for immediate human support.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 transition-colors duration-300 w-[250px] p-5 rounded-xl shadow-md text-center">
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">📨 Feedback System</h3>
                    <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Share your suggestions to improve our app.</p>
                </div>
            </section>
        </>
    );
};

export default Contact;
