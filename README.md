# 💰 MERN Expense Tracker

A full-stack expense tracking application built with MongoDB, Express.js, React, and Node.js. Track your income and expenses with beautiful charts, export reports, and a responsive design.

![Expense Tracker](https://img.shields.io/badge/MERN-Stack-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green)
![Express](https://img.shields.io/badge/Express-5.1.0-black)

## 🚀 Live Demo

- **Frontend**: [https://mern-expense-tracker.vercel.app](https://mern-expense-tracker.vercel.app)
- **Backend API**: [https://mern-expense-tracker-api.herokuapp.com](https://mern-expense-tracker-api.herokuapp.com)
- **API Documentation**: [https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions](https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions)

## ✨ Features

- 📊 **Income & Expense Tracking** - Add, view, and delete transactions
- 📈 **Interactive Charts** - Visualize monthly spending with Recharts
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 📄 **Export Reports** - Generate PDF and Excel reports
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 🏷️ **Category Management** - Organize transactions by categories
- ⚡ **Real-time Updates** - Instant UI updates when adding/deleting transactions
- 🔒 **Type Safety** - Built with TypeScript for better development experience

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI library
- **TypeScript** - Type safety
- **Styled Components** - CSS-in-JS styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Additional Libraries
- **jsPDF** - PDF generation
- **jspdf-autotable** - PDF table generation
- **xlsx** - Excel file generation

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## 🚀 Quick Start

### Option 1: Run Locally

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/mern-expense-tracker.git
   cd mern-expense-tracker
   ```

2. **Install Dependencies**
   ```bash
   npm run install-all
   ```

3. **Start MongoDB**
   ```bash
   # macOS
   brew services start mongodb/brew/mongodb-community
   
   # Ubuntu/Debian
   sudo systemctl start mongod
   
   # Windows
   # Start MongoDB service from Services
   ```

4. **Run the Application**
   ```bash
   npm start
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Option 2: Use Live Demo

Simply visit the live demo links above to use the application without any setup!

## 🚀 Deployment

### One-Click Deployment

```bash
# Make sure you have Heroku CLI and Vercel CLI installed
./deploy.sh
```

### Manual Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## 📁 Project Structure

```
mern-expense-tracker/
├── backend/
│   ├── controllers/
│   │   ├── auth.js
│   │   └── transactions.js
│   ├── models/
│   │   ├── Transaction.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── transactions.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env.example
│   ├── Procfile
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BalanceCard.tsx
│   │   │   ├── Charts.tsx
│   │   │   ├── ExportButtons.tsx
│   │   │   ├── TransactionForm.tsx
│   │   │   └── TransactionList.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── Transaction.ts
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── vercel.json
│   └── .env.production
├── DEPLOYMENT.md
├── deploy.sh
├── start.sh
└── README.md
```

## 🔧 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login user |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/transactions` | Get all transactions |
| POST | `/api/v1/transactions` | Create a new transaction |
| DELETE | `/api/v1/transactions/:id` | Delete a transaction |

### Example API Usage

```javascript
// Get all transactions
fetch('https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions')
  .then(res => res.json())
  .then(data => console.log(data));

// Add a new transaction
fetch('https://mern-expense-tracker-api.herokuapp.com/api/v1/transactions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'Grocery Shopping',
    amount: -50.00,
    type: 'expense',
    category: 'Food & Dining'
  })
});
```

## 🎨 Features in Detail

### 1. Transaction Management
- Add income and expense entries
- Categorize transactions (Food, Transportation, Entertainment, etc.)
- Real-time balance calculation
- Delete transactions with confirmation

### 2. Data Visualization
- **Monthly Income vs Expenses Bar Chart** - Compare income and expenses by month
- **Expense Category Pie Chart** - See spending breakdown by category
- Responsive charts that adapt to screen size

### 3. Export Functionality
- **PDF Export** - Generate professional PDF reports with tables and summaries
- **Excel Export** - Create Excel files for further analysis
- Includes transaction details, totals, and summary statistics

### 4. Responsive Design
- Mobile-first approach
- Adaptive grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The web framework used
- [Express.js](https://expressjs.com/) - The web framework for Node.js
- [MongoDB](https://www.mongodb.com/) - The database used
- [Recharts](https://recharts.org/) - The charting library
- [Styled Components](https://styled-components.com/) - CSS-in-JS library

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/mern-expense-tracker?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/mern-expense-tracker?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/mern-expense-tracker)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/mern-expense-tracker)

---

⭐ **Star this repository if you found it helpful!**

## 🔗 Quick Links

- [Live Demo](https://mern-expense-tracker.vercel.app)
- [API Documentation](https://mern-expense-tracker-api.herokuapp.com)
- [Deployment Guide](DEPLOYMENT.md)
- [Report Bug](https://github.com/yourusername/mern-expense-tracker/issues)
- [Request Feature](https://github.com/yourusername/mern-expense-tracker/issues)
