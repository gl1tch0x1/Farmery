import React from 'react';
import { Sprout } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Sprout className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Farm Fresh</h1>
            <p className="text-xl text-gray-600">Connecting local farmers with conscious consumers</p>
          </div>

          <div className="prose prose-lg mx-auto">
            <p className="text-gray-700 mb-6">
              Farm Fresh is dedicated to revolutionizing the way people access fresh, locally-grown produce. 
              Our platform bridges the gap between farmers and consumers, ensuring that you get the freshest 
              products straight from local farms to your table.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6">
              We believe in supporting local agriculture while providing consumers with access to the 
              freshest, highest-quality produce available. By eliminating unnecessary middlemen, we 
              ensure that farmers receive fair compensation for their hard work while customers enjoy 
              better prices for premium products.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Fresh & Local</h3>
                <p className="text-gray-600">All our products come directly from local farms, ensuring maximum freshness and supporting local communities.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Fair Prices</h3>
                <p className="text-gray-600">By connecting you directly with farmers, we eliminate unnecessary markups while ensuring farmers get fair compensation.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Practices</h3>
                <p className="text-gray-600">We partner with farmers who prioritize sustainable and environmentally friendly farming practices.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Focus</h3>
                <p className="text-gray-600">We're building a community of conscious consumers and dedicated farmers, fostering direct relationships.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;