# RestoRMS — Restaurant Management System

A **full-stack restaurant management system** with a responsive UI and Express.js backend using SQLite.

## ✨ Features

- **Login System** — Admin, Manager, Cashier, Kitchen Staff roles
- **Dashboard** — Real-time cards (orders, revenue, tables, menu items)
- **Menu Management** — Add, view, and manage menu items
- **Order Management** — Create orders, update status (pending → preparing → ready → served)
- **Table Management** — Floor plan view with table availability
- **Billing System** — Create invoices and track payment status
- **Dark/Light Theme** — CSS-only theme toggle
- **Responsive Design** — Works on desktop, tablet, and mobile
- **REST API** — Full CRUD endpoints for all resources

---

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
```

The server will:
- ✓ Create SQLite database (`database.db`)
- ✓ Initialize tables and seed sample data
- ✓ Listen on http://localhost:3000

### Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

---

## 👤 Demo Credentials

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Admin |
| manager | pass123 | Manager |
| cashier | pass123 | Cashier |
| kitchen | pass123 | Kitchen Staff |

---

## 📁 File Structure

```
hello-world-ts/
├── index.html           # Login page
├── dashboard.html       # Dashboard with cards and recent orders
├── menu.html           # Menu management (add, view items)
├── orders.html         # Order management (create, update status)
├── tables.html         # Table management (floor plan)
├── billing.html        # Billing & invoices
├── server.js           # Express backend (REST API)
├── package.json        # Dependencies
├── database.db         # SQLite database (auto-created)
└── css/
    └── style.css       # Shared stylesheet
```

---

## 🔌 REST API Endpoints

### Authentication
- `POST /api/auth/login` — Login with username, password, and role

### Menu
- `GET /api/menu` — Get all menu items
- `POST /api/menu` — Add new menu item
- `PUT /api/menu/:id` — Update menu item
- `DELETE /api/menu/:id` — Delete menu item

### Orders
- `GET /api/orders` — Get all orders
- `POST /api/orders` — Create new order
- `PUT /api/orders/:id` — Update order status

### Tables
- `GET /api/tables` — Get all tables
- `PUT /api/tables/:id` — Update table status

### Billing
- `GET /api/billing` — Get all invoices
- `POST /api/billing` — Create invoice
- `PUT /api/billing/:id` — Update payment status

---

## 🎨 Design Features

- **Dark/Light Theme** — Toggle with the theme icon in the sidebar
- **Card-based Layout** — Dashboard cards with gradient backgrounds
- **Status Badges** — Visual indicators for order and payment status
- **Responsive Grid** — Auto-adjusts for mobile, tablet, desktop
- **Smooth Transitions** — Hover effects and animations
- **Google Fonts** — Poppins and Roboto for typography
- **Font Awesome Icons** — Restaurant-themed icons throughout

---

## 📊 Database Schema

### Users
```sql
id, username, password, role, name
```

### Menu Items
```sql
id, name, category, price, available
```

### Tables
```sql
id, table_num, seating_capacity, status
```

### Orders
```sql
id, order_num, table_id, items, status, total
```

### Billing
```sql
id, order_id, total, payment_status
```

---

## 🛠️ Technologies

- **Frontend** — HTML5, CSS3, Vanilla JavaScript
- **Backend** — Node.js, Express.js
- **Database** — SQLite3
- **Icons** — Font Awesome 6.4
- **Fonts** — Google Fonts (Poppins, Roboto)

---

## 💡 Usage Examples

### Login
1. Open http://localhost:3000
2. Enter username: `manager` and password: `pass123`
3. Select role: `Manager`
4. Click Login → redirects to dashboard

### Create Order
1. Go to **Orders** page
2. Fill in:
   - Items: "Margherita x2, Caesar Salad"
   - Total: 34.00
   - Table: 3 (or leave blank for takeaway)
3. Click **Create Order** → Order appears in the list

### Add Menu Item
1. Go to **Menu** page
2. Fill in:
   - Item Name: "Grilled Fish"
   - Category: "Main Course"
   - Price: 18.50
   - Availability: Available
3. Click **Save Item** → Item added to the table

### View Dashboard
1. Dashboard auto-loads:
   - Total Orders count
   - Total Revenue sum
   - Available Tables count
   - Menu Items count
   - Recent orders table (auto-refreshes every 5 seconds)

---

## 🔄 Auto-Refresh

- **Dashboard** — Refreshes every 5 seconds
- **Orders** — Refreshes every 3 seconds
- **Tables** — Refreshes every 5 seconds
- **Billing** — Refreshes every 5 seconds

---

## 🌐 Responsive Breakpoints

| Breakpoint | Behavior |
|-----------|----------|
| Desktop (>1100px) | 4 dashboard cards, sidebar + topbar layout |
| Tablet (820-1100px) | 2 dashboard cards, sticky horizontal sidebar |
| Mobile (<480px) | 1 column cards, hide nav labels, full-width layout |

---

## 📝 Notes

- Theme preference is **not persistent** (uses CSS-only toggle). To save preference, use localStorage + JavaScript.
- Database is **local SQLite** — no server restart needed; data persists in `database.db`.
- Forms auto-submit via **fetch API** with JSON — no page refresh needed.
- All timestamps are auto-generated by SQLite.

---

## 🎯 Roadmap

Potential enhancements:
- [ ] User authentication with JWT tokens
- [ ] Persistent theme preference (localStorage)
- [ ] Real-time notifications (WebSockets)
- [ ] Print invoices (PDF export)
- [ ] Multi-restaurant support
- [ ] Delivery tracking
- [ ] Staff performance metrics

---

## 📄 License

MIT — Free to use and modify.

---

## 🤝 Support

For issues or questions, review:
- Server logs in the terminal
- Browser console (F12 → Console tab)
- Network tab to inspect API calls

---

**Built with ❤️ for restaurant managers everywhere.**
