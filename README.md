# PortfolioGenie

**Build, Customize, and Publish Your Professional Portfolio.**

PortfolioGenie is a full-stack, AI-powered web application that allows developers to create, customize, manage, and publish professional portfolios without having to build a website from scratch.

Users can manage their personal information, showcase their projects and educational background, choose from professionally designed templates, and publish their portfolios through unique, shareable URLs.

PortfolioGenie also integrates AI with GitHub to help developers generate portfolio-ready project descriptions from their public repositories.

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and API endpoints.
- Email verification and password recovery.
- Update account information and password.

### 👤 Portfolio Management
- Create and manage multiple portfolios.
- Update portfolio information.
- Add and manage projects.
- Showcase educational background.
- Customize portfolio titles and descriptions.
- Select from different portfolio templates.
- Upload profile and project images.

### 🌐 Portfolio Publishing
- Publish portfolios publicly.
- Generate unique portfolio URLs using slugs.
- Access published portfolios without authentication.
- Manage portfolio publishing status.

### 🎨 Portfolio Templates

Choose from professionally designed portfolio templates:

- **Creative:** A visually engaging design for showcasing personal projects and skills.
- **GlassTech:** A modern design featuring a glass-inspired visual style.

### 🤖 AI-Powered GitHub Integration
- Connect using a GitHub username.
- Automatically retrieve public repositories.
- Filter out forked and archived repositories.
- Analyze repository information and README content.
- Generate portfolio-ready project titles and descriptions using Groq AI.
- Automatically include GitHub repository and live demo URLs when available.

---

## 🛠️ Tech Stack

### Backend
- **Node.js** – JavaScript runtime.
- **Express.js** – Backend web framework.
- **TypeScript** – Static typing.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JWT** – Authentication and authorization.
- **bcrypt** – Password hashing.
- **Multer** – File uploads.
- **Sharp** – Image processing.
- **Nodemailer** – Email delivery.
- **Groq API** – AI-powered project description generation.

### Frontend
- **React 19** – UI library.
- **TypeScript** – Static typing.
- **Vite** – Frontend build tool.
- **React Router** – Client-side routing.
- **React Bootstrap** – UI components.
- **CSS Modules** – Component-scoped styling.
- **Axios** – HTTP requests and API communication.
- **ESLint** – Code quality and linting.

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
│   │   │   ├── landing/
│   │   │   ├── AuthButton.tsx
│   │   │   ├── AuthInput.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   ├── NavBar.jsx
│   │   │   └── ProtectedRoute.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AccountSettingsPage.tsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── MyPortfoliosPage.tsx
│   │   │   ├── PortfolioEditorPage.tsx
│   │   │   ├── PublicPortfolioPage.tsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ResetPasswordPage.jsx
│   │   │   ├── TemplateSelectionPage.jsx
│   │   │   ├── VerifyResetCodePage.jsx
│   │   │   └── NotFoundPage.jsx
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
│   │   │   │   ├── CreativeTemplate.jsx
│   │   │   │   └── CreativeTemplate.module.css
│   │   │   │
│   │   │   └── template2/
│   │   │       ├── components/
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
│   ├── README.md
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
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/fofozezo2006-svg/PortfolioGenie.git

cd PortfolioGenie
```

### 2. Setup the Backend

Navigate to the Backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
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
| `NODE_ENV` | Application environment |
| `HOST_NAME` | Server hostname |
| `DB_CONNECTION_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens |
| `JWT_EXPIRE_DATE` | JWT token expiration period |
| `MAIL_HOST` | SMTP server hostname |
| `MAIL_PORT` | SMTP server port |
| `MAIL_USER` | Email account username |
| `MAIL_PASSWORD` | Email account password |
| `GROQ_API_KEY` | API key used for AI-powered features |

Start the backend development server:

```bash
npm run dev
```

### 3. Setup the Frontend

Open another terminal and navigate to the Frontend directory:

```bash
cd PortfolioGenie/Frontend
```

Install dependencies:

```bash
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

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

**Important:** Never commit actual environment files or expose sensitive credentials on GitHub. Use `.env.example` files with placeholder values instead. Frontend variables prefixed with `VITE_` are exposed to the browser, so never store secrets in them.

---

## 🔗 API Routes

The backend provides RESTful API endpoints for authentication, user management, portfolio management, and AI integration.

Base URL:

```text
http://localhost:3000/api/v1
```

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
| POST | `/api/v1/ai/github-projects` | Generate portfolio project titles and descriptions using a GitHub username | Public |

**AI Endpoint Request Body:**

```json
{
  "username": "github-username"
}
```

**Response:**

```json
{
  "projects": [
    {
      "title": "E-Commerce Platform",
      "description": "A full-stack e-commerce application...",
      "repoUrl": "https://github.com/username/repository",
      "liveUrl": "https://example.com"
    }
  ]
}
```

### Access Levels

- **Public:** Accessible without authentication.
- **Private:** Requires a valid JWT authentication token.

---

## 📌 Development Notes

- Run the backend and frontend in separate terminals.
- Make sure MongoDB is running and properly configured.
- Configure the required environment variables before starting the application.
- The frontend communicates with the backend through the configured API base URL.
- AI-powered GitHub integration requires a valid Groq API key.
- Uploaded profile and project images are stored in the backend's `uploads` directory.

---

## 🎯 Project Goals

PortfolioGenie aims to simplify the process of building an online professional presence by providing developers with an accessible platform to showcase their skills, projects, and educational background.

By combining customizable portfolio templates, portfolio management tools, and AI-powered GitHub integration, PortfolioGenie makes creating and sharing a professional portfolio simple, efficient, and accessible.

---
