import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import MyPortfoliosPage from "./pages/MyPortfoliosPage.js";
import TemplateSelectionPage from "./pages/TemplateSelectionPage";
import AccountSettingsPage from "./pages/AccountSettingsPage";
import PublicPortfolioPage from "./pages/PublicPortfolioPage.js";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import VerifyResetCodePage from "./pages/VerifyResetCodePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import MainLayout from "./components/MainLayout";
import PortfolioEditor from "./pages/PortfolioEditorPage";
function App() {

  return (
    <>
      <Routes>
        {/* Pages without Navbar */}
      
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-reset-code" element={<VerifyResetCodePage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Pages with Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>

        // Public Portfolio Page
        <Route path="/portfolio/:slug" element={<PublicPortfolioPage />} />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />

          <Route
            path="/dashboard/portfolios"
            element={<MyPortfoliosPage />}
          />

          <Route
            path="/dashboard/portfolios/new"
            element={<TemplateSelectionPage />}
          />

          <Route
            path="/dashboard/settings"
            element={<AccountSettingsPage />}
          />
          <Route path="/dashboard/portfolios/edit" element={<PortfolioEditor/>} />
        </Route>
        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
