# ⚡ RentIt: The Cinematic Rental Ecosystem

**RentIt** is a premium, high-performance MERN stack application designed for the modern resource-sharing economy. It features a dark cinematic aesthetic, real-time AI assistance, and a secure transmission protocol for rental transactions.

---

## 🚀 Vision
To synthesize a seamless bridge between resource owners and renters, powered by an advanced neural interface (Nexus AI) and a bulletproof security layer.

---

## 🛠️ Technology Stack

### **The Core (Backend)**
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (via Mongoose)
- **Security**: JWT Authentication & Bcrypt Hashing
- **Transmissions**: Socket.io (Real-time notifications)
- **Finance**: Stripe Integration (Escrow ready)
- **Recovery**: Nodemailer (Secure SMTP)

### **The Interface (Frontend)**
- **Framework**: React.js (Vite)
- **Styling**: TailwindCSS & Vanilla CSS
- **Animations**: Framer Motion (State-of-the-art transitions)
- **Icons**: Lucide React
- **State Management**: Zustand

---

## 📋 Requirements

Before initiating the system, ensure you have the following environmental variables configured in your `backend/.env` file:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/rental_platform
JWT_SECRET=your_neural_handshake_secret
STRIPE_SECRET_KEY=sk_test_...
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
```

---

## ⚡ Execution Protocol (How to Run)

Follow these steps to synchronize the ecosystem on your local machine:

### **Phase 1: Deep Installation**
Install dependencies for both the intelligence core and the visual interface:

```bash
# In the root directory
cd backend && npm install
cd ../frontend && npm install
cd ..
```

### **Phase 2: Database Synthesis (Optional Seed)**
To populate the marketplace with high-end resource samples:

```bash
cd backend
npm run seed
cd ..
```

### **Phase 3: System Launch**
Launch both the server and the interface simultaneously:

```bash
# From the root directory
npm run dev
```

The ecosystem will be active at:
- **Interface**: [http://localhost:5173/](http://localhost:5173/)
- **Core API**: [http://localhost:5000/](http://localhost:5000/)

---

## 🧠 Smart Features

### **1. Nexus AI Assistant**
The integrated AI chatbot provides real-time resource matching. It queries the active database to suggest the best gear for your mission.

### **2. Identity Upgrade System**
Users can start as Renters and seamlessly upgrade to Owners via the Dashboard to start listing their own resources.

### **3. Secure Recovery Flow**
Lost access? The system uses a hashed token-based recovery protocol via Gmail SMTP to restore your neural link.

---

## 🛡️ Security Protocol
- **JWT Protection**: All critical endpoints require a verified token.
- **Password Hashing**: Industry-standard Bcrypt protection.
- **Input Validation**: Zero-trust policy on all incoming data transfers.

---

## 🏁 Final Status
**STATUS**: OPERATIONAL 🟢  
**ECOSYSTEM**: SYNCED 🟢  
**SECURITY**: ACTIVE 🟢

*Synthesized with ❤️ by the RentIt Engineering Team.*
