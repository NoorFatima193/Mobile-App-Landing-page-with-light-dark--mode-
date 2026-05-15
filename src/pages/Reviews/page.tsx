import React from 'react';

const Reviews: React.FC = () => {
  const reviewsData = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Product Manager",
      rating: 5,
      comment: "This mobile app has completely transformed how our team manages daily tasks. The interface is intuitive, and the speed is unmatched.",
      avatar: "👨‍💼"
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Freelance Designer",
      rating: 5,
      comment: "I love the dark mode feature! The application is visually stunning and incredibly reliable. Highly recommend it to anyone looking for a productivity boost.",
      avatar: "👩‍🎨"
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Software Engineer",
      rating: 4,
      comment: "Great app overall. The security features are top-notch. I just wish there were a few more customization options for the dashboard.",
      avatar: "👨‍💻"
    },
    {
      id: 4,
      name: "Emma Davis",
      role: "Marketing Director",
      rating: 5,
      comment: "The fast performance and cloud sync have saved me countless hours. It's the best tool I've used this year by far.",
      avatar: "👩‍💼"
    }
  ];

  return (
    <div className="w-[90%] max-w-[1200px] mx-auto py-10 min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4 transition-colors duration-300">
          User Reviews ⭐
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
          Discover what our community is saying about their experience with our mobile application.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviewsData.map((review) => (
          <div key={review.id} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-2xl transition-colors duration-300">
                {review.avatar}
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800 dark:text-white transition-colors duration-300">{review.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">{review.role}</p>
              </div>
            </div>
            
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${i < review.rating ? 'fill-current' : 'text-gray-300 dark:text-gray-600'}`} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <p className="text-gray-700 dark:text-gray-300 italic transition-colors duration-300">
              "{review.comment}"
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 transition-colors duration-300">
          Have you tried our app?
        </h2>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
          Write a Review
        </button>
      </div>
    </div>
  );
};

export default Reviews;
