# SafeGuard AI 🛡️
### Digital Public Safety & Fraud Intelligence Platform

SafeGuard AI is an advanced digital public safety portal designed to protect citizens and empower Law Enforcement Agencies (LEA) against digital arrest scams, spoofing, and counterfeit currency distribution. 

By integrating dedicated machine learning classifiers and interactive safety sandboxes, SafeGuard AI provides comprehensive tools to identify, report, and learn about modern digital fraud schemes.

---

## 🚀 Key Modules & Features

### 1. 🚨 Digital Arrest Detector
An integrated machine learning classification framework designed to analyze caller behavior, transcripts, and psychological patterns to flag digital arrest threats.
- **Embedded ML Web App**: Powered by the Streamlit classification application (`https://scam-detector-digital.streamlit.app/`).
- **Scam Classification**: Classifies text patterns and call transcripts to evaluate risk levels (High/Medium/Low).
- **Interactive Sandbox**: Provides direct analysis interface inside the portal.

### 2. 💵 Counterfeit Currency Agent
A computer vision-assisted verification interface designed to scan and detect Fake Indian Currency Notes (FICN).
- **Mobile Camera Sandbox**: Live camera capturing and sandbox analysis.
- **Security Checkpoints**: Guides users through verifying security threads, watermarks, microprinting, and paper quality.
- **Tri-State Verdict System**: Evaluates notes as *Genuine*, *Suspicious*, or *Counterfeit*.
- **Audit Logging**: Keeps an audit history of scanned notes for verification records.

### 3. 🤖 AI Cyber Fraud Q&A Assistant
An interactive AI knowledge assistant powered by Streamlit (`https://cyber-fraud-ques-ans.streamlit.app/`).
- **Clean Iframe Embed**: Seamlessly integrated directly into the dashboard interface.
- **Interactive Queries**: Allows citizens to search safety guidelines, ask legal questions, and get advice on how to respond to fraud.
- **Pre-configured Presets**: One-click quick safety queries.

---

## 🛠️ Technology Stack

### Frontend (Next.js Application)
- **Framework**: Next.js 16.2.6 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4, Lucide Icons
- **HTTP Client**: Axios

### Backend (Node/Express Server)
- **Server Environment**: Express.js with TypeScript
- **Database**: MongoDB (Mongoose ODM)
- **Storage Services**: Cloudinary (Image & media uploads for counterfeit note analysis)

---

## 📁 Repository Structure

```
digital-public-safety-ai/
├── app/                      # Next.js pages and layouts
│   ├── dashboard/            # Authenticated dashboard views
│   │   ├── counterfeit/      # Counterfeit Scan Page
│   │   ├── digital-arrest/   # Digital Arrest Detector Page (Streamlit ML App)
│   │   ├── fraud-assistant/  # Streamlit Q&A Iframe page
│   │   ├── layout.tsx        # Dashboard sidebar, header, navigation
│   │   └── page.tsx          # Dashboard home metrics
│   ├── layout.tsx            # Root layout containing app metadata
│   ├── page.tsx              # SafeGuard Login / Signup page
│   └── globals.css           # Global Tailwind and styling system
├── components/               # Core UI components
│   └── ui/                   # Reusable base elements (Buttons, Inputs, etc.)
├── lib/                      # Helper libraries
│   ├── api.ts                # Axios instance
│   └── utils.ts              # Tailwind merger utils
├── public/                   # Static assets & custom shield favicons
└── server/                   # Express.js backend folder
    ├── src/                  # Server source files (TypeScript)
    │   ├── config/           # Database configurations
    │   ├── controllers/      # Route controllers (Auth, Counterfeit)
    │   ├── middleware/       # Auth/file upload middleware
    │   ├── models/           # Mongoose Database Schemas
    │   └── index.ts          # Express entrypoint
    ├── .env                  # Server environment variables
    └── package.json          # Server script dependencies
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas cluster or local MongoDB instance
- `pnpm` (preferred) or `npm` / `yarn`

### 1. Backend Setup
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside `server/` and fill in the following configurations:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_signature_secret
   FRONTEND_URL=http://localhost:3000

   # Cloudinary Configuration (Used for counterfeit scans)
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```
4. Start the backend server:
   * **Development**: `npm run dev`
   * **Production**: `npm run build && npm start`

### 2. Frontend Setup
1. Navigate back to the root application directory:
   ```bash
   cd ..
   ```
2. Install frontend dependencies:
   ```bash
   pnpm install
   ```
3. Start the Next.js development server:
   ```bash
   pnpm dev
   ```
4. Build the application for production deployment:
   ```bash
   pnpm build
   ```

---

## 🔒 Security & Standards
- All communication is routed securely.
- Verification audits and scam histories are stored in Mongo database schemas.
- Interactive user roles separate verified Citizen dashboards from LEA Command nodes.
