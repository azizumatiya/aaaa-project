// src/components/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-10 pb-8 bg-transparent sm:pb-12">
            <main className="mt-10 mx-auto max-w-2xl sm:mt-12 lg:mt-16">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  SIRAMIK
                  <span className="block text-2xl font-bold text-blue-200 sm:text-3xl lg:text-4xl">WELDING</span>
                  <span className="block text-2xl font-bold text-blue-200 sm:text-3xl lg:text-4xl">WORKERS</span>
                </h1>
                <p className="mt-6 text-lg text-blue-100 max-w-3xl mx-auto">
                  Professional Welding Services in Banas, Danta
                </p>
                <div className="mt-8 flex justify-center">
                  <div className="inline-flex rounded-md shadow">
                    <Link
                      to="/login"
                      className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Login to Your Account
                    </Link>
                  </div>
                  <div className="ml-3 inline-flex rounded-md shadow">
                    <Link
                      to="/register"
                      className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Create New Account
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Welcome to SIRAMIK WELDING WORKERS
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
              Your trusted welding service provider in Banas, Danta
            </p>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center">
                    <i className="fas fa-welding text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Quality Welding</h3>
                  <p className="mt-2 text-base text-gray-600">
                    Professional welding services with modern equipment
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-green-500 flex items-center justify-center">
                    <i className="fas fa-file-invoice text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Invoice Management</h3>
                  <p className="mt-2 text-base text-gray-600">
                    Easy invoice creation and tracking system
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-purple-500 flex items-center justify-center">
                    <i className="fas fa-tools text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Expert Team</h3>
                  <p className="mt-2 text-base text-gray-600">
                    Experienced welders at your service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="lg:text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Visit Us
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center">
                    <i className="fas fa-map-marker-alt text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Our Location</h3>
                  <p className="mt-2 text-base text-gray-600">
                    Opposite Banas Complex<br />
                    Near Rajasthan Marbal<br />
                    Navavas, Danta<br />
                    Pin-Code: 385120, B.K
                  </p>
                  <p className="mt-2 text-base text-gray-600">
                    <i className="fas fa-phone text-blue-500"></i> 9428354635
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-green-500 flex items-center justify-center">
                    <i className="fas fa-clock text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Working Hours</h3>
                  <p className="mt-2 text-base text-gray-600">
                    Monday - Saturday<br />
                    9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex-shrink-0">
                  <div className="mx-auto h-24 w-24 rounded-full bg-purple-500 flex items-center justify-center">
                    <i className="fas fa-envelope text-3xl text-white"></i>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-gray-900">Contact</h3>
                  <p className="mt-2 text-base text-gray-600">
                    <i className="fas fa-envelope text-blue-500"></i> yourname@gmail.com<br />
                    <i className="fas fa-globe text-blue-500"></i> www.siramikwelder.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;