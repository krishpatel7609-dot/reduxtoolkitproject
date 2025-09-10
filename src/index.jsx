import React, { useState } from 'react';
import { configureStore } from "@reduxjs/toolkit";

const NameToggle = () => {
  const [name, setName] = useState('krish');

  const handleClick = () => {
    setName(name === 'krish' ? 'krunal' : 'krish');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-pink-900 flex flex-col justify-center items-center p-4">
      <div className="bg-white rounded-4xl shadow-xl p-8 max-w-md w-full text-center">
       <h1>hello kris</h1>
        <div className="h-20 flex items-center justify-center">
          <h2 className="text-5xl font-extrabold text-pink-600 transition-all duration-500 transform hover:scale-105">
            {name}
          </h2>
        </div>
       
        <button
          onClick={handleClick}
          className="bg-gradient-to-r from-yellow-500 to-sky-600 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
        >
          Change Name
        </button>
      </div>
    </div>
  );
};

export default NameToggle;