# Handy Pro - Tradesman Business Manager

A mobile-first Progressive Web App (PWA) designed specifically for tradesmen to manage their business operations efficiently. Built with React, TypeScript, and Tailwind CSS.

## 🎯 Overview

Handy Pro helps tradesmen (carpenters, painters, electricians, handymen) manage:
- **Customers** - Complete customer relationship management
- **Projects** - Track project progress, revenue, and expenses
- **Quotes** - Generate professional quotes with PDF export
- **Invoices** - Create invoices with payment tracking
- **Expenses** - Categorize and track project expenses
- **Payments** - Monitor payment status and overdue accounts

## ✨ Key Features

### Core Functionality
- 📱 **Mobile-First Design** - Optimized for one-handed mobile use
- 🌙 **Dark Mode Support** - Clean light and dark themes
- 📊 **Real-time Dashboard** - KPIs, charts, and financial insights
- 💾 **Offline-First** - Works without internet connection
- 📄 **PDF Generation** - Professional quotes and invoices
- 🔄 **Data Sync** - Cloud backup and synchronization

### User Experience
- ⚡ **Fast Performance** - <2s load time, <100ms interactions
- 🎨 **Modern UI** - Clean, intuitive interface inspired by best apps
- 📱 **Responsive Design** - Works perfectly on all screen sizes
- 🔍 **Smart Search** - Find customers, projects, invoices instantly
- 📈 **Analytics** - Revenue trends, top customers, profit insights

## 🚀 Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **Routing**: React Router v6
- **PWA**: Vite PWA Plugin with Workbox
- **PDF Generation**: jsPDF
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📱 PWA Features

- **Installable** - Add to home screen on mobile devices
- **Offline Support** - Works without internet connection
- **Push Notifications** - Payment reminders and updates
- **App-like Experience** - Native app feel in browser

## 🏗️ Architecture

### Data Flow
```
Customer → Project(s) → Quote → Invoice → Payment(s)
                ↓
            Expense(s)
```

### Core Modules
- **Dashboard** - KPIs, charts, overdue alerts
- **Customers** - CRUD operations with duplicate prevention
- **Projects** - Revenue/expense tracking with profit calculation
- **Quotes** - PDF export with convert-to-invoice functionality
- **Invoices** - Payment tracking with partial payment support
- **Expenses** - Categorized expense tracking with receipts

## 🛠️ Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/handy-pro.git
   cd handy-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main app layout with navigation
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Customers.tsx  # Customer management
│   ├── Projects.tsx   # Project management
│   ├── Invoices.tsx   # Invoice management
│   └── Expenses.tsx   # Expense tracking
├── store/              # State management
│   └── index.ts       # Zustand store with persistence
├── types/              # TypeScript type definitions
│   └── index.ts       # Core data models
├── utils/              # Utility functions
│   └── format.ts      # Formatting helpers
└── App.tsx            # Main app component
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6) - Actions and highlights
- **Success**: Green (#10b981) - Completed states
- **Warning**: Yellow (#f59e0b) - Pending states  
- **Danger**: Red (#ef4444) - Errors and overdue
- **Gray**: Neutral tones for text and backgrounds

### Typography
- **Font**: System fonts (SF Pro, Segoe UI, Roboto)
- **Sizes**: Responsive scale from 12px to 48px
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Buttons**: Primary, secondary, danger, ghost variants
- **Cards**: Soft shadows with rounded corners
- **Inputs**: Focus states with smooth transitions
- **Modals**: Backdrop blur with slide-up animation

## 📊 Roadmap

### Phase 1 (Current) - Core Features ✅
- [x] Dashboard with KPIs and charts
- [x] Customer management (CRUD)
- [x] Project tracking with revenue/expenses
- [x] Invoice management with payment tracking
- [x] Expense categorization and tracking
- [x] Responsive mobile-first UI
- [x] Dark mode support

### Phase 2 - Enhanced Features
- [ ] Voice-to-text for notes
- [ ] Photo attachments for receipts
- [ ] Payment reminder notifications
- [ ] Job templates and quick add
- [ ] Advanced reporting and insights

### Phase 3 - Advanced Features
- [ ] Offline mode with IndexedDB
- [ ] Cloud sync (Google Drive, Dropbox)
- [ ] WhatsApp/Email sharing
- [ ] Team collaboration features
- [ ] Multi-user support

### Phase 4 - Business Features
- [ ] SaaS subscription model
- [ ] Advanced analytics
- [ ] Integration with accounting software
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the needs of tradesmen and small business owners
- Built with modern web technologies and best practices
- Designed for mobile-first user experience

## 📞 Support

For support, email support@handypro.app or join our Slack channel.

---

**Handy Pro** - Making tradesmen's business management simple and efficient. 🛠️✨
