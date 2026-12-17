# 👟 SHOEZO – Online Shoe Shopping Platform

Shoezo is a full-featured shoe e-commerce platform designed to provide customers with a convenient and seamless online shopping experience. The platform offers a wide range of footwear across Men, Women, Children, and other categories.

Customers can explore products, select sizes and colors, manage their shopping carts, place orders using Cash on Delivery or online payments, and track their purchases.

The application also includes a comprehensive admin panel for managing users, products, categories, inventory, orders, and store analytics.

## ✨ Features

### 👤 Customer Features

- **User Registration & Authentication**
  - Register using email with OTP verification.
  - Login using email and password.
  - Google OAuth authentication.
  - Secure password hashing using Bcrypt.

- **Product Browsing**
  - Browse shoes by categories: Men, Women, Children, and Others.
  - View detailed product information and images.
  - Select available sizes and colors.

- **Shopping Cart**
  - Add products to the cart.
  - Manage cart items and quantities.
  - Review products before checkout.

- **Checkout & Payments**
  - Select or manage delivery addresses.
  - Place orders using Cash on Delivery (COD).
  - Online payments through Razorpay integration.

- **Order Management**
  - View order history.
  - Track order status.
  - Manage orders and customer details.

### 🛠️ Admin Features

- **Admin Dashboard**
  - Overview of store performance.
  - Visual analytics and reports using Chart.js.

- **User Management**
  - Add and edit users.
  - Block and unblock users.
  - Soft-delete users.

- **Product Management**
  - Add and edit products.
  - Manage product information and images.

- **Category Management**
  - Create and manage product categories.

- **Inventory Management**
  - Manage product stocks.
  - Monitor inventory availability.

- **Order Management**
  - View and manage customer orders.
  - Update order statuses.

### 📦 Order Statuses

The platform supports the following order statuses:

- Pending
- Processing
- Shipped
- Delivered
- Cancelled
- Returned

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Backend framework |
| EJS | Server-side templating |
| MongoDB | Database |
| Passport.js | Authentication |
| Google OAuth 2.0 | Google authentication |
| Bcrypt | Password hashing |
| Express Session | Session management |
| Nodemailer | Email OTP delivery |
| Multer | File uploads |
| Razorpay | Online payment integration |
| Chart.js | Dashboard analytics |
| HTML, CSS, JavaScript | Frontend development |

## 🏗️ Architecture

Shoezo follows the **Model-View-Controller (MVC)** architectural pattern.

- **Model:** Handles database operations and data management.
- **View:** EJS templates render the user interface.
- **Controller:** Handles application logic and processes incoming requests.
- **Routes:** Define application endpoints and connect them to controllers.

This separation helps maintain organized, reusable, and maintainable code.

## 📁 Project Structure

```text
SHOEZO/
│
├── bin/
│   └── www
│
├── connection/
│   ├── db.js
│   └── passport.js
│
├── controller/
│   ├── admin/
│   │   ├── adminController.js
│   │   ├── brandController.js
│   │   ├── categoryController.js
│   │   ├── couponController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   ├── salesReport.js
│   │   └── userController.js
│   └── user/
│       ├── cartController.js
│       ├── orderController.js
│       ├── productController.js
│       ├── profileController.js
│       ├── userController.js
│       ├── walletController.js
│       └── wishlistController.js
│
├── middleware/
│   ├── auth.js
│   ├── isBan.js
│   └── multer.js
│
├── model/
│   ├── Address.js
│   ├── Cart.js
│   ├── Coupon.js
│   ├── Order.js
│   ├── Product.js
│   ├── User.js
│   ├── Wallet.js
│   └── Wishlist.js
│
├── public/
│   ├── admin/
│   ├── banner/
│   ├── product-images/
│   ├── reports/
│   └── user/
│
├── routes/
│   ├── admin.js
│   └── users.js
│
├── views/
│   ├── admin/
│   ├── partials/
│   └── user/
│
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yasinputhiyara/SHOEZO.git
```

### 2. Navigate to the Project Directory

```bash
cd SHOEZO
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory (you can copy `.env.example`).

```env
# Server Configuration
PORT=3001

# Session Configuration
SESSION_SECRET=your_session_secret

# Email Configuration
NODEMAILER_EMAIL=your_email
NODEMAILER_PASSWORD=your_gmail_app_password

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Replace the placeholder values with your actual credentials.

**Important:** Never commit your `.env` file or expose private credentials in a public repository.

### 5. Start the Application

```bash
npm start
```

The application will start using the configured server port.

## 💳 Payment Integration

Shoezo integrates Razorpay to support online payments.

Customers can choose between:

- Cash on Delivery (COD).
- Online payment through Razorpay.

The payment integration handles the online payment process during checkout.

## ☁️ Deployment

The project was previously deployed using Amazon Web Services (AWS) with the custom domain:

**shoezo.store**

The application is currently offline. A new deployment using Render is planned.

## 🔮 Future Improvements

- Improve application performance and optimization.
- Enhance the shopping experience with additional features.
- Implement advanced product filtering and sorting.
- Improve inventory and sales reporting.
- Deploy the application with an updated hosting configuration.

## 👨‍💻 Author

**Muhammed Yasin P**

Full Stack Developer | MERN Stack Developer

- GitHub: [@yasinputhiyara](https://github.com/yasinputhiyara)

---

⭐ If you find this project interesting, consider giving it a star!
