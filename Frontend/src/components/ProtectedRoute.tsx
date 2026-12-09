import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle, ShieldCheck, RefreshCw } from "lucide-react";

import { getMe } from "../api/userApi";
import "../styles/ProtectedRoute.css";

type AuthStatus =
  | "checking"
  | "authenticated"
  | "unauthenticated"
  | "error";

const ProtectedRoute = () => {
  const [status, setStatus] = useState<AuthStatus>("checking");

  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setStatus("unauthenticated");
        return;
      }

      setStatus("checking");

      try {
        // Verify JWT and fetch authenticated user
        const user = await getMe();

        // Update local user information
        localStorage.setItem("user", JSON.stringify(user));

        setStatus("authenticated");

      } catch (error: any) {
        const statusCode = error.response?.status;

        if ([400, 401, 403, 404].includes(statusCode)) {
          // Invalid, expired, or unauthorized session
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          setStatus("unauthenticated");
        } else {
          // Network error or server error
          setStatus("error");
        }
      }
    };

    verifySession();
  }, [retry]);

  if (status === "checking") {
    return (
      <div className="protected-loading">
        <div className="protected-loading-card">

          <div className="protected-icon">
            <ShieldCheck size={30} />
          </div>

          <LoaderCircle
            className="protected-spinner"
            size={25}
          />

          <h2>Securing your space</h2>

          <p>Verifying your account...</p>

        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (status === "error") {
    return (
      <div className="protected-loading">
        <div className="protected-loading-card">

          <div className="protected-icon">
            <ShieldCheck size={30} />
          </div>

          <h2>Unable to verify your account</h2>

          <p>
            Something went wrong while connecting to the server.
            Please check your connection and try again.
          </p>

          <button
            className="protected-retry-button"
            onClick={() => setRetry((prev) => prev + 1)}
          >
            <RefreshCw size={17} />
            Try again
          </button>

          <button
            className="protected-login-button"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");

              window.location.href = "/login";
            }}
          >
            Back to login
          </button>

        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;