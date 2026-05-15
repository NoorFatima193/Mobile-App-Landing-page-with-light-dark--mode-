import React from 'react';

interface HeaderProps {
    title: string;
    description1?: string;
    description2?: string;
    isCentered?: boolean;
    children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, description1, description2, isCentered = false, children }) => {
    return (
        <section className="w-[90%] max-w-[1200px] mx-auto py-8 px-5 text-center">
            <h1 className={`text-3xl font-bold text-gray-800 dark:text-white mb-3 transition-colors duration-300 ${isCentered ? "text-center" : ""}`}>{title}</h1>
            {description1 && <p className={`text-gray-600 dark:text-gray-300 mb-2 transition-colors duration-300 ${isCentered ? "text-center" : ""}`}>{description1}</p>}
            {description2 && <p className={`text-gray-600 dark:text-gray-300 mb-2 transition-colors duration-300 ${isCentered ? "text-center" : ""}`}>{description2}</p>}
            {children}
        </section>
    );
};

export default Header;
