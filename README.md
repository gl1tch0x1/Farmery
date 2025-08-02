# Farmery - Farm to Home Delivery

Farmery is a modern web application that connects local farmers directly with consumers, enabling fresh, high-quality produce to be delivered straight from the farm to your doorstep. The platform supports both buyers and farmers, providing a seamless experience for shopping, selling, and managing orders.

## Features

- **Fresh & Local:** Buy fresh produce directly from local farmers.
- **Dual Dashboard:** Separate dashboards for buyers and farmers.
- **Product Management:** Farmers can add, edit, and manage their products.
- **Order Management:** Track and manage orders for both buyers and farmers.
- **Secure Authentication:** User registration and login with JWT-based authentication.
- **Cart & Checkout:** Add products to cart and complete purchases with a simple checkout process.
- **Product Ratings:** Rate and review products after purchase.
- **Responsive UI:** Modern, mobile-friendly interface built with React and Tailwind CSS.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **API Communication:** Axios

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- MongoDB instance (local or cloud)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/farmery-delivery-system.git
   cd farmery-delivery-system/Farmery
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up environment variables:**
   - Create a `.env` file in the `Farmery` directory with the following:
     ```env
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     PORT=5000
     ```
4. **Run the development servers:**
   ```bash
   npm run dev:full
   ```
   - This will start both the frontend and backend servers concurrently.

## Folder Structure

- `src/` - React frontend source code
- `server/` - Express backend API and models
- `public/` - Static assets

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT](LICENSE)
