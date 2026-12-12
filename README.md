# 🛍️ ShopEasy – E-commerce Frontend

\<p align="center">
&#x20; \<img src="public/images/logo.png" alt="ShopEasy Logo" width="180">
\</p>

\<h3 align="center">A Modern Online Shopping Experience\</h3>

\<p align="center">   A responsive e-commerce frontend built using React.js, JavaScript, HTML and CSS. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-blue?logo=react](https://img.shields.io/badge/React-19-blue?logo=react)" alt="React">   \<img src="[https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)" alt="JavaScript">   \<img src="[https://img.shields.io/badge/Vite-6-purple?logo=vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)" alt="Vite">   \<img src="[https://img.shields.io/badge/Status-Deployed-success](https://img.shields.io/badge/Status-Deployed-success)" alt="Status"> \</p>

---

## 🌐 Live Demo

- **Frontend:** [ShopEasy Live Website](YOUR_FRONTEND_RENDER_URL)
- **Backend API:** [ShopEasy Backend](https://ecommerce-backend-rh36.onrender.com)

## 📌 About The Project

ShopEasy is an e-commerce web application developed using React.js. It allows users to browse products, add items to their shopping cart, select delivery options, complete checkout, view their orders and track purchased products.

The application communicates with backend APIs to retrieve product information and manage shopping cart and order operations.

## ✨ Features

- 🛍️ Display products with images, prices and ratings.
- 🛒 Add products to the shopping cart.
- ➕ Increase and decrease product quantities.
- 💰 View shopping cart and payment summary.
- 🚚 Select delivery options.
- 💳 Checkout and place orders.
- 📦 View order history.
- 📍 Track ordered products.
- 🔄 Fetch and update data using Axios.
- 📱 Responsive user interface.
- 🧭 Navigate between pages using React Router.

## 🛠️ Technologies Used

| Technology            | Purpose                       |
| --------------------- | ----------------------------- |
| React.js              | Frontend development          |
| JavaScript            | Application logic             |
| HTML5                 | Page structure                |
| CSS3                  | Styling and responsive design |
| Vite                  | Development and build tool    |
| Axios                 | API communication             |
| React Router          | Page navigation               |
| Vitest                | Component testing             |
| React Testing Library | UI testing                    |
| Git & GitHub          | Version control               |

## 📂 Project Structure

```text
ShopEasy-Frontend/
│
├── public/
│   └── images/
│       ├── products/
│       ├── icons/
│       └── logos/
│
├── src/
│   ├── components/
│   │
│   ├── pages/
│   │   ├── home/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── trackings/
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Akhil-Sheelam/Ecommerce-project.git
```

### 2. Navigate to the project directory

```bash
cd Ecommerce-project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

For local development:

```env
VITE_API_URL=http://localhost:3000
```

For production, configure the following environment variable in Render:

```env
VITE_API_URL=https://ecommerce-backend-rh36.onrender.com
```

### 5. Start the development server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

## 🧪 Run Tests

```bash
npm test
```

## 🏗️ Build for Production

```bash
npm run build
```

## 🚀 Deployment

The frontend is deployed using **Render Static Sites**.

Production build command:

```bash
npm install && npm run build
```

Publish directory:

```text
dist
```

## 🔗 Backend Integration

The frontend communicates with the ShopEasy backend through REST APIs using Axios.

Backend repository: Add your backend GitHub repository URL here.

## 👨‍💻 Developer

**Akhil Sheelam**

GitHub: [Akhil-Sheelam](https://github.com/Akhil-Sheelam)

---

\<p align="center">
&#x20; Made with ❤️ using React.js
\</p>

\<p align="center">
&#x20; \<b>ShopEasy – Making Online Shopping Simple!\</b>
\</p>
