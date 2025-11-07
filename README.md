🛒 Vibe Commerce – Full Stack Mock E-Commerce Cart

📘 Overview

This project is a full-stack e-commerce shopping cart application developed.

The app demonstrates end-to-end functionality of an online cart system, including product display, add/remove items, cart total calculation, and a mock checkout process.

It also implements database persistence, error handling, and Fake Store API integration for realistic data.

🧩 Tech Stack
Layer	Technology
Frontend	React.js, Axios, React Router DOM
Backend	Node.js, Express.js
Database	MongoDB (via Mongoose)
Styling	CSS3 (responsive layout)
Version Control	Git & GitHub
Bonus	Fake Store API Integration, Error Handling, DB Persistence, Mock User
🏗️ Project Structure
vibe-commerce/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │    └── db.js
│   ├── models/
│   │    ├── Product.js
│   │    ├── CartItem.js
│   │    ├── User.js
│   │    └── Receipt.js
│   ├── routes/
│   │    ├── productRoutes.js
│   │    ├── cartRoutes.js
│   │    └── checkoutRoutes.js
│   ├── controllers/
│   │    ├── productController.js
│   │    ├── cartController.js
│   │    └── checkoutController.js
│   ├── utils/
│   │    └── errorHandler.js
│   └── seed.js
│
├── frontend/
│   ├── public/
│   │    └── index.html
│   ├── src/
│   │    ├── api.js
│   │    ├── App.js
│   │    ├── App.css
│   │    ├── index.js
│   │    ├── components/
│   │    │    ├── Navbar.js
│   │    │    ├── ProductList.js
│   │    │    ├── Cart.js
│   │    │    ├── Checkout.js
│   │    │    └── ReceiptModal.js
│   │    └── pages/
│   │         ├── Home.js
│   │         └── CheckoutPage.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore

⚙️ Installation & Setup
🔧 1. Clone Repository
git clone https://github.com/Tushar-max24/vibe-commerce.git
cd vibe-commerce

🖥️ 2. Setup Backend
cd backend
npm install


Create a .env file inside /backend:

PORT=5000
MONGO_URI=mongodb+srv://tusharjangid98870_db_user:Tushar123@cluster0.bzhbgqt.mongodb.net/vibe?retryWrites=true&w=majority


Seed database:

npm run seed


Start backend:

npm run dev


✅ The backend will start at http://localhost:5000

💻 3. Setup Frontend
cd ../frontend
npm install


Create a .env file inside /frontend:

REACT_APP_API_URL=http://localhost:5000/api


Start frontend:

npm start


✅ The frontend will run on http://localhost:3000

🧠 Features Implemented
🖥️ Frontend

Display all products in a clean grid layout.

Add items to cart (with quantity update).

Remove items from cart.

Real-time cart total calculation.

Checkout modal with user name & email form.

Receipt modal after successful checkout.

Responsive and mobile-friendly design.

Navigation between Home and CheckoutPage using React Router.

Error handling and loading states.

⚙️ Backend

RESTful API endpoints:

GET /api/products → Fetch all products.

POST /api/cart → Add product to cart.

GET /api/cart → Retrieve cart with total.

PATCH /api/cart/:id → Update item quantity.

DELETE /api/cart/:id → Remove item from cart.

POST /api/checkout → Generate a mock receipt.

MongoDB persistence for:

Products

Cart items

Users

Receipts

Error handling middleware.

Request logging via morgan.

Fake Store API integration for initial product seeding.

🧩 Bonus Features

Database persistence with mock user.

Integration with Fake Store API.

Organized, modular folder structure.

Centralized Axios API layer.

Clean responsive UI.

📡 API Endpoints Reference
Method	Endpoint	Description
GET	/api/products	Fetch all products
GET	/api/cart	Fetch user’s cart
POST	/api/cart	Add item to cart
PATCH	/api/cart/:id	Update quantity
DELETE	/api/cart/:id	Remove item
POST	/api/checkout	Checkout & generate receipt
GET	/api/health	API health check
🧱 Database Models
Model	Description
Product	Stores product details (from Fake Store API)
CartItem	Stores items added to user’s cart
User	Mock user data
Receipt	Stores checkout receipts
🪄 How It Works

Frontend loads products from /api/products

User adds/removes/updates items in the cart

Cart state updates automatically

On checkout, user enters name/email

Checkout data sent to backend → receipt stored in DB

Frontend displays receipt confirmation modal

🧾 Author

👨‍💻 Tushar Sharma
🎓 B.Tech Information Technology
📍 Dr. N.G.P Institute of Technology, Coimbatore
💼 Aspiring Full Stack Developer | UI/UX Enthusiast
🔗 GitHub: https://github.com/Tushar-max24
 | LinkedIn: https://www.linkedin.com/in/tushar-sharma-b6b33b258

✅ Conclusion

This project fulfills all the requirements outlined by Vibe Commerce, including bonus features like database persistence, error handling, and Fake Store API integration.

It demonstrates a complete full-stack workflow from frontend UI → backend API → database operations.

💬 Feedback

If you encounter any issues running the project or have suggestions, feel free to open an issue or contact me on LinkedIn.

⭐ Thank you for reviewing my submission!

“Clean code, clear structure, and complete functionality — built with passion and precision.”