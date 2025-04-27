import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Check, ShieldCheck, Leaf } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-primary-700">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover"
            src="https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Fresh produce from farms"
          />
          <div className="absolute inset-0 bg-primary-700 mix-blend-multiply" aria-hidden="true"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Farm Fresh Groceries <br />
            Delivered to Your Door
          </h1>
          <p className="mt-6 max-w-xl text-xl text-gray-100">
            Support local farmers and enjoy the freshest seasonal produce delivered directly from farms to your home.
          </p>
          <div className="mt-10 flex space-x-4">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-accent-600 hover:bg-accent-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500"
            >
              Shop Now
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500"
            >
              Join as Farmer
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50 overflow-hidden lg:py-24">
        <div className="relative max-w-xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-w-7xl">
          <div className="relative">
            <h2 className="text-center text-3xl leading-8 font-heading font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Farmery?
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-xl text-gray-500">
              We connect local farmers with consumers looking for the freshest and highest quality produce.
            </p>
          </div>

          <div className="relative mt-12 lg:mt-20 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
            <div className="mt-10 sm:mt-0 lg:mt-0 lg:col-start-1 animate-fade-in">
              <dl className="space-y-10">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                      <Truck size={24} />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900">Farm-to-Door Delivery</dt>
                    <dd className="mt-2 text-base text-gray-500">
                      Skip the middleman and get farm-fresh produce delivered directly to your doorstep.
                    </dd>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                      <Check size={24} />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900">Premium Quality</dt>
                    <dd className="mt-2 text-base text-gray-500">
                      Our farmers harvest at peak ripeness to ensure maximum flavor and nutrition.
                    </dd>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                      <ShieldCheck size={24} />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900">Verified Farmers</dt>
                    <dd className="mt-2 text-base text-gray-500">
                      All our farmers are personally vetted to ensure they meet our quality and sustainability standards.
                    </dd>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                      <Leaf size={24} />
                    </div>
                  </div>
                  <div className="ml-4">
                    <dt className="text-lg leading-6 font-medium text-gray-900">Sustainable Practices</dt>
                    <dd className="mt-2 text-base text-gray-500">
                      Support environmentally conscious farming practices that protect our planet.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="relative lg:col-start-2">
              <div className="relative rounded-lg shadow-xl overflow-hidden">
                <img
                  className="w-full h-full object-center object-cover"
                  src="https://images.pexels.com/photos/2284170/pexels-photo-2284170.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Farmer with fresh produce"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <h2 className="text-2xl font-heading font-bold tracking-tight text-gray-900">Featured Products</h2>
            <Link to="/products" className="hidden sm:block text-sm font-semibold text-primary-600 hover:text-primary-500">
              Browse all products<span aria-hidden="true"> &rarr;</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {/* Product Card 1 */}
            <div className="group relative bg-white rounded-lg shadow-sm overflow-hidden transition transform hover:-translate-y-1 hover:shadow-md">
              <div className="w-full min-h-80 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75">
                <img
                  src="https://images.pexels.com/photos/2286776/pexels-photo-2286776.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Organic Strawberries"
                  className="w-full h-60 object-center object-cover"
                />
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-primary-600 font-medium">Green Valley Farm</p>
                <h3 className="mt-1 text-lg font-medium text-gray-900">Organic Strawberries</h3>
                <div className="mt-1 flex justify-between items-center">
                  <p className="text-lg font-medium text-gray-900">$4.99</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    In Season
                  </span>
                </div>
                <button className="mt-4 w-full bg-primary-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group relative bg-white rounded-lg shadow-sm overflow-hidden transition transform hover:-translate-y-1 hover:shadow-md">
              <div className="w-full min-h-80 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75">
                <img
                  src="https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Fresh Carrots"
                  className="w-full h-60 object-center object-cover"
                />
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-primary-600 font-medium">Hillside Organics</p>
                <h3 className="mt-1 text-lg font-medium text-gray-900">Fresh Carrots Bundle</h3>
                <div className="mt-1 flex justify-between items-center">
                  <p className="text-lg font-medium text-gray-900">$3.49</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    In Season
                  </span>
                </div>
                <button className="mt-4 w-full bg-primary-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group relative bg-white rounded-lg shadow-sm overflow-hidden transition transform hover:-translate-y-1 hover:shadow-md">
              <div className="w-full min-h-80 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75">
                <img
                  src="https://images.pexels.com/photos/39569/pepper-pepper-plant-vegetables-food-39569.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Bell Peppers"
                  className="w-full h-60 object-center object-cover"
                />
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-primary-600 font-medium">Sunny Fields</p>
                <h3 className="mt-1 text-lg font-medium text-gray-900">Colorful Bell Peppers</h3>
                <div className="mt-1 flex justify-between items-center">
                  <p className="text-lg font-medium text-gray-900">$5.99</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    In Season
                  </span>
                </div>
                <button className="mt-4 w-full bg-primary-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="group relative bg-white rounded-lg shadow-sm overflow-hidden transition transform hover:-translate-y-1 hover:shadow-md">
              <div className="w-full min-h-80 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75">
                <img
                  src="https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Fresh Tomatoes"
                  className="w-full h-60 object-center object-cover"
                />
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-primary-600 font-medium">Riverbend Farm</p>
                <h3 className="mt-1 text-lg font-medium text-gray-900">Vine-Ripened Tomatoes</h3>
                <div className="mt-1 flex justify-between items-center">
                  <p className="text-lg font-medium text-gray-900">$4.29</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    In Season
                  </span>
                </div>
                <button className="mt-4 w-full bg-primary-600 border border-transparent rounded-md py-2 px-4 flex items-center justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-sm font-semibold text-center text-primary-600 sm:hidden">
            <Link to="/products" className="hover:text-primary-500">
              Browse all products<span aria-hidden="true"> &rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-extrabold text-white sm:text-4xl">
            <span className="block">Are you a farmer?</span>
            <span className="block">Join our growing network</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-gray-200">
            Connect directly with customers and get fair prices for your produce. Our platform makes it easy to sell your farm-fresh products online.
          </p>
          <Link
            to="/register"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-white hover:bg-gray-50 sm:w-auto"
          >
            Register as a Farmer
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;