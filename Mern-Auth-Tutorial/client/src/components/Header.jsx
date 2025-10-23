import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContent } from '../context/AppContext';

const Header = () => {

    const {userData} = useContext(AppContent)

  return (
    <div className="flex flex-col items-center text-center py-20 px-5 rounded-2xl shadow-lg bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <img 
        src={assets.header_image} 
        alt="Header" 
        className="w-44 h-44 md:w-52 md:h-52  rounded-full shadow-lg mt-8 mb-6 border-4 border-white"
      />
      <h1 className="text-4xl font-extrabold flex items-center gap-3">
        Hey {userData ? userData.name : 'Developer'}!
        <img src={assets.hand_wave} alt="Wave" className="w-9 h-9 animate-waving-hand" />
      </h1>
      <h2 className="text-2xl font-semibold mt-3">Welcome to our App</h2>
      <h3 className="text-lg text-gray-300 mt-2">
        Let's start connecting with like-minded developers now
      </h3>
      <p className="text-md text-gray-400 mt-4 max-w-lg leading-relaxed">
        Join a community of developers to collaborate, learn, and grow together. 
        Explore new opportunities, share your knowledge, and enhance your skills.
      </p>
      
      <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all duration-300">
        Get Started
      </button>
    </div>
  );
};

export default Header;