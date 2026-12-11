# PortfolioGenie

**Build, Customize, and Publish Your Professional Portfolio.**

PortfolioGenie is a full-stack web application that allows users to create, manage, and publish personalized developer portfolios without having to build a website from scratch.

Users can manage their personal information, showcase their projects and educational background, and publish their portfolios through unique, shareable URLs.

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Protected routes.
- Email verification and password recovery.

### 👤 Portfolio Management
- Create and manage personal portfolios.
- Update portfolio information.
- Add and manage projects.
- Showcase educational background.
- Customize portfolio titles and descriptions.
- Choose between different portfolio templates.

### 🌐 Portfolio Publishing
- Publish portfolios publicly.
- Generate unique portfolio URLs using slugs.
- Access published portfolios without authentication.
- Manage portfolio publishing status.

### 🎨 Portfolio Templates

Choose from different design styles:
- Modern
- Minimal
- Creative

### 🤖 AI Integration
- Generate portfolio project descriptions using a GitHub username.
- Automatically retrieve public GitHub repositories.
- Filter original repositories and exclude forks and archived projects.
- Generate portfolio-ready project titles and descriptions using Groq AI.

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Groq AI API
- Multer
- Sharp

### Frontend
- React 19
- TypeScript
- Vite
- React Router
- React Bootstrap
- Axios
- CSS Modules
- ESLint

---

## 📁 Project Structure

```text
PortfolioGenie/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── dbConnect.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── portfolioController.ts
│   │   │   └── userController.ts
│   │   │
│   │   ├── errors/
│   │   │   ├── AppError.ts
│   │   │   └── errorHandler.ts
│   │   │
│   │   ├── middlewares/
│   │   │   ├── portfolioImages.ts
│   │   │   └── validatorMiddleware.ts
│   │   │
│   │   ├── models/
│   │   │   ├── portfolioModel.ts
│   │   │   └── userModel.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── ai.ts
│   │   │   ├── auth.ts
│   │   │   ├── index.ts
│   │   │   ├── portfolio.ts
│   │   │   └── user.ts
│   │   │
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   ├── portfolioService.ts
│   │   │   └── userService.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── ApiFeatures.ts
│   │   │   ├── sendEmail.ts
│   │   │   └── validators/
│   │   │       ├── authValidator.ts
│   │   │       ├── portfolioValidator.ts
│   │   │       └── userValidator.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── uploads/
│   │   ├── profiles/
│   │   └── projects/
│   │
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── Frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── authApi.ts
│   │   │   ├── portfolioApi.ts
│   │   │   └── userApi.ts
│   │   │
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── PortfolioCard.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── StatCard.jsx
│   │   │   │   ├── Topbar.jsx
│   │   │   │   └── dashboard.css
│   │   │   │
│   │   │   ├── landing/
│   │   │   │   ├── assets/
│   │   │   │   │   └── images/
│   │   │   │   ├── CalltoAction.jsx
│   │   │   │   ├── CalltoAction.css
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── Hero.css
│   │   │   │   ├── HowitWorks.jsx
│   │   │   │   └── HowitWorks.css
│   │   │   │
│   │   │   ├── AuthButton.tsx
│   │   │   ├── AuthInput.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── Navbar.css
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AccountSettingsPage.tsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── MyPortfoliosPage.tsx
│   │   │   ├── MyPortfoliosPage.module.css
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── NotFoundPage.css
│   │   │   ├── PortfolioEditorPage.tsx
│   │   │   ├── PublicPortfolioPage.tsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ResetPasswordPage.jsx
│   │   │   ├── TemplateSelectionPage.jsx
│   │   │   ├── TemplateSelectionPage.css
│   │   │   └── VerifyResetCodePage.jsx
│   │   │
│   │   ├── styles/
│   │   │   ├── AccountSettings.css
│   │   │   ├── Auth.module.css
│   │   │   ├── PortfolioEditor.module.css
│   │   │   └── ProtectedRoute.css
│   │   │
│   │   ├── templates/
│   │   │   ├── template1/
│   │   │   │   ├── components/
│   │   │   │   │   ├── AboutSection.jsx
│   │   │   │   │   ├── ContactSection.jsx
│   │   │   │   │   ├── EducationSection.jsx
│   │   │   │   │   ├── FooterComponent.jsx
│   │   │   │   │   ├── HeroSection.jsx
│   │   │   │   │   ├── NavbarComponent.jsx
│   │   │   │   │   ├── ProjectsSection.jsx
│   │   │   │   │   └── SkillsSection.jsx
│   │   │   │   ├── CreativeTemplate.jsx
│   │   │   │   └── CreativeTemplate.module.css
│   │   │   │
│   │   │   └── template2/
│   │   │       ├── components/
│   │   │       │   ├── AboutSection.jsx
│   │   │       │   ├── ContactSection.jsx
│   │   │       │   ├── EducationSection.jsx
│   │   │       │   ├── FooterComponent.jsx
│   │   │       │   ├── HeroSection.jsx
│   │   │       │   ├── NavbarComponent.jsx
│   │   │       │   ├── ProjectsSection.jsx
│   │   │       │   └── SkillsSection.jsx
│   │   │       ├── GlassTechTemplate.jsx
│   │   │       └── GlassTechTemplate.module.css
│   │   │
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run PortfolioGenie locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB

### 1. Clone the Repository

```bash
git clone https://github.com/fofozezo2006-svg/PortfolioGenie.git

cd PortfolioGenie
```

### 2. Setup the Backend

Navigate to the Backend directory:

```bash
cd Backend

npm install
```

### 🔑 Backend Environment Variables

Create a `.env` file inside the `Backend` directory:

```env
APP_NAME=PortfolioGenie
PORT=3000
NODE_ENV=development
HOST_NAME=localhost

DB_CONNECTION_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRE_DATE=90d

MAIL_HOST=your_mail_host
MAIL_PORT=your_mail_port
MAIL_USER=your_mail_username
MAIL_PASSWORD=your_mail_password

GROQ_API_KEY=your_groq_api_key
```

| Variable | Description |
|---|---|
| `APP_NAME` | Application name |
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment (development/production) |
| `HOST_NAME` | Server hostname |
| `DB_CONNECTION_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens |
| `JWT_EXPIRE_DATE` | JWT token expiration period |
| `MAIL_HOST` | SMTP server hostname |
| `MAIL_PORT` | SMTP server port |
| `MAIL_USER` | Email account username |
| `MAIL_PASSWORD` | Email account password |
| `GROQ_API_KEY` | API key used for Groq AI integration |

**Note:** Never commit your actual `.env` file or expose sensitive credentials on GitHub. Use placeholder values in `.env.example` instead.

Start the backend:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:3000
```

### 3. Setup the Frontend

Open another terminal and navigate to the Frontend directory:

```bash
cd PortfolioGenie/Frontend

npm install
```

### 🔑 Frontend Environment Variables

Create a `.env` file inside the `Frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Note:** Vite exposes variables prefixed with `VITE_` to the browser. Never store sensitive credentials or secret API keys in frontend environment variables.

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## 🔗 API Routes

The backend provides RESTful API endpoints for authentication, user management, portfolio management, and AI-powered features.

### 🔐 Authentication Routes

Base path: `/api/v1/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/signup` | Register a new user | Public |
| POST | `/signin` | Authenticate a user | Public |
| POST | `/forgotPassword` | Request a password reset code | Public |
| POST | `/verifyResetCode` | Verify the password reset code | Public |
| POST | `/resetPassword` | Reset account password | Public |

### 👤 User Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/v1/me` | Get current user information | Private |
| PATCH | `/api/v1/me/changePassword` | Change account password | Private |
| PATCH | `/api/v1/me/update` | Update user information | Private |
| DELETE | `/api/v1/me/delete` | Delete user account | Private |

### 📁 Portfolio Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/portfolios` | Create a portfolio | Private |
| GET | `/api/v1/portfolios` | Get authenticated user's portfolios | Private |
| GET | `/api/v1/portfolios/:id` | Get portfolio by ID | Private |
| PATCH | `/api/v1/portfolios/:id` | Update portfolio | Private |
| DELETE | `/api/v1/portfolios/:id` | Delete portfolio | Private |
| PATCH | `/api/v1/portfolios/:id/publish` | Publish a portfolio | Private |
| GET | `/api/v1/portfolios/slug/:slug` | Get a public portfolio by slug | Public |

### 🤖 AI Routes

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/v1/ai/github-projects` | Generate portfolio project cards using a GitHub username | Public |

**AI Endpoint Request Body:**

```json
{
  "username": "github-username"
}
```

**Response:**

Returns generated project information, including:
- Project title.
- Project description.
- GitHub repository URL.
- Live project URL (if available).

### Access Levels

- **Public:** Accessible without authentication.
- **Private:** Requires a valid JWT authentication token.

---

## 🏗️ Production Build

### Backend

Run the backend build command:

```bash
npm run build
```

### Frontend

Navigate to the Frontend directory:

```bash
cd Frontend

npm run build
```

The optimized frontend production files will be generated inside the `dist/` directory.

---

## 🎯 Project Goals

PortfolioGenie aims to simplify the process of building an online professional presence by providing developers with an accessible platform to showcase their skills, projects, and experience.

The goal is to make creating and sharing a professional portfolio simple, customizable, and accessible to everyone.
