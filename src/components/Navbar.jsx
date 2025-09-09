import React from 'react';

export const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <img src="/assets/logo.svg" alt="Logo" className="h-8 w-8" />
          <h1 className="text-xl font-semibold text-gray-800">Air Quality Tracker</h1>
        </div>
        <div className="flex space-x-4">
          <button className="text-gray-600 hover:text-gray-800">Home</button>
          <button className="text-gray-600 hover:text-gray-800">Favorites</button>
        </div>
      </div>
    </nav>
  );
};
