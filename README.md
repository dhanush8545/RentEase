# RentEase – Furniture & Appliance Rental Platform

RentEase is a full-stack web application that allows students and working professionals to rent furniture and home appliances on a monthly basis.

The platform provides an affordable and convenient rental experience with flexible rental durations, online payments, and order management.

## Features

### Customer Features
- User registration and login
- Browse furniture and appliances
- View product details and rental prices
- Add products to cart
- Select rental duration
- Secure online payments using Razorpay
- View order confirmation
- Track rental orders
- Manage user profile

### Admin Features
- Admin dashboard
- View dashboard statistics
- Add, update, and delete products
- Manage customer orders
- Update order status
- View registered customers

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Razorpay

## Project Structure

```text
RentEase/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── data/
│   └── App.jsx
│
├── public/
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd Backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the Backend folder.

Add your own configuration values:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Never upload your actual `.env` file or secret credentials.

### 5. Start the backend

From the Backend folder:

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal in the main project folder:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Payment Integration

RentEase uses Razorpay for online rental payments.

The current payment integration has been tested using Razorpay Test Mode.

## Project Objective

The main objective of RentEase is to provide affordable and flexible furniture and appliance rental solutions for students and working professionals who relocate for education or employment.

## Developer

Developed as a Full Stack Development project.