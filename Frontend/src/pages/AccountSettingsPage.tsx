import { useEffect, useState, type SyntheticEvent } from "react";

import {
  UserRound,
  LockKeyhole,
  Trash2,
  Save,
  ShieldCheck,
  Mail,
  Phone,
  CalendarDays,
  LoaderCircle,
  AlertTriangle,
  LogOut,
} from "lucide-react";

import { Link } from "react-router-dom";
import {
  getMe,
  updateMe,
  changeMyPassword,
  deleteMe,
  type User,
} from "../api/userApi";

import "../styles/AccountSettings.css";

type SettingsTab = "profile" | "password";

type ValidationError = {
  type?: string;
  value?: unknown;
  msg: string;
  path: string;
  location?: string;
};

const AccountSettingsPage = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [loading, setLoading] = useState(true);

  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [profileError, setProfileError] = useState("");
  const [profileValidationErrors, setProfileValidationErrors] = useState<ValidationError[]>([]);
  const [profileSuccess, setProfileSuccess] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    password: "",
    confirmPassword: "",
  });

  // Fetch latest user information
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await getMe();

        setUser(currentUser);

        localStorage.setItem(
          "user",
          JSON.stringify(currentUser)
        );

        setProfile({
          name: currentUser.name || "",
          email: currentUser.email || "",
          phone: currentUser.phone || "",
        });
      } catch (error: any) {
        setProfileError(
          error.response?.data?.message ||
          "Unable to load account information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Update profile form fields
  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setProfileError("");
    setProfileValidationErrors([]);
    setProfileSuccess("");
  };

  // Update password form fields
  const handlePasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value,
    });
  };

  // Save profile information
  const handleProfileSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    setProfileError("");
    setProfileValidationErrors([]);
    setProfileSuccess("");

    if (!profile.name.trim()) {
      setProfileError("Name is required.");
      return;
    }

    setProfileLoading(true);

    try {
      // Do not include phone in the request when the field is empty.
      const profileData = {
        name: profile.name.trim(),
        ...(profile.phone.trim() ? { phone: profile.phone.trim() } : {}),
      };

      const updatedUser = await updateMe(profileData);

      setUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      setProfileSuccess("Your profile has been updated successfully.");
    } catch (error: any) {
      console.error("Update profile error:", error);

      // The provided Axios error.response has errors at data.errors.
      // The second path also supports APIs that wrap the response in data.
      const responseData = error.response?.data;
      const validationErrors: ValidationError[] =
        responseData?.errors ?? responseData?.data?.errors;

      if (Array.isArray(validationErrors) && validationErrors.length > 0) {
        setProfileValidationErrors(validationErrors);
      } else {
        setProfileError(
          responseData?.message ||
          responseData?.data?.message ||
          error.message ||
          "Unable to update your profile."
        );
      }
    } finally {
      setProfileLoading(false);
    }
  };

  // Change account password
  const handlePasswordSubmit = async (
    e: SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (passwordForm.password.length < 8) {
      setPasswordError(
        "Your new password must be at least 8 characters."
      );
      return;
    }

    if (passwordForm.password !== passwordForm.confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await changeMyPassword(passwordForm);

      // Store the new JWT
      localStorage.setItem("token", response.token);

      setUser(response.data);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      setPasswordForm({
        currentPassword: "",
        password: "",
        confirmPassword: "",
      });

      setPasswordSuccess("Your password has been changed successfully.");
    } catch (error: any) {
      console.log(error.response)
      setPasswordError(
        error.response?.data?.message ||
        "Unable to change your password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  // Deactivate account
  const handleDeleteAccount = async () => {
    setDeleteLoading(true);

    try {
      await deleteMe();

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/login";
    } catch (error: any) {
      setProfileError(
        error.response?.data?.message ||
        "Unable to delete your account."
      );

      setShowDeleteModal(false);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="settings-loading">
        <LoaderCircle className="settings-spinner" size={32} />
        <p>Loading your account...</p>
      </div>
    );
  }

  return (
    <div className="settings-page">

      {/* Page Header */}
      <header className="settings-header">
        <div>
          <Link to="/dashboard" className="dashboardButton">
            ← Back to Dashboard
          </Link>
          <span className="settings-eyebrow">
            YOUR ACCOUNT
          </span>

          <h1>Account Settings</h1>

          <p>
            Manage your personal information and account security.
          </p>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
          type="button"
        >
          <LogOut size={17} />
          Sign out
        </button>
      </header>

      <div className="settings-layout">

        {/* Sidebar */}
        <aside className="settings-sidebar">

          <div className="settings-user-card">

            <div className="settings-avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <h3>{user?.name || "User"}</h3>

            <p>{user?.email}</p>

            <span className="account-role">
              {user?.role || "user"}
            </span>

          </div>

          <nav className="settings-nav">

            <button
              type="button"
              className={
                activeTab === "profile" ? "active" : ""
              }
              onClick={() => setActiveTab("profile")}
            >
              <UserRound size={19} />
              Personal Information
            </button>

            <button
              type="button"
              className={
                activeTab === "password" ? "active" : ""
              }
              onClick={() => setActiveTab("password")}
            >
              <LockKeyhole size={19} />
              Change Password
            </button>

          </nav>

          <div className="settings-sidebar-footer">
            <ShieldCheck size={17} />
            <span>Your account is protected</span>
          </div>

        </aside>

        {/* Main Content */}
        <main className="settings-content">

          {activeTab === "profile" && (
            <>
              <div className="section-heading">
                <div>
                  <span className="settings-eyebrow">
                    PROFILE
                  </span>

                  <h2>Personal Information</h2>

                  <p>
                    Update the information associated with your account.
                  </p>
                </div>

                <div className="section-icon">
                  <UserRound size={23} />
                </div>
              </div>

              {(profileError || profileValidationErrors.length > 0) && (
                <div className="settings-alert error-alert">
                  <AlertTriangle size={18} />
                  <div>
                    {profileError && <p>{profileError}</p>}
                    {profileValidationErrors.length > 0 && (
                      <ul>
                        {profileValidationErrors.map((validationError, index) => (
                          <li key={`${validationError.path}-${index}`}>
                            <strong>
                              {validationError.path.charAt(0).toUpperCase() +
                                validationError.path.slice(1)}:
                            </strong>{" "}
                            {validationError.msg}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              {profileSuccess && (
                <div className="settings-alert success-alert">
                  <ShieldCheck size={18} />
                  {profileSuccess}
                </div>
              )}

              <form
                className="settings-form"
                onSubmit={handleProfileSubmit}
              >

                <div className="settings-form-title">
                  Basic Details
                </div>

                <div className="settings-input-group">
                  <label htmlFor="name">
                    Full Name
                  </label>

                  <div className="settings-input-wrapper">
                    <UserRound size={18} />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      minLength={3}
                      maxLength={32}
                      required
                    />
                  </div>
                </div>

                <div className="settings-input-group">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <div className="settings-input-wrapper">
                    <Mail size={18} />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Your email address"
                      value={profile.email}
                      disabled
                      aria-describedby="email-help"
                    />
                  </div>
                  <span id="email-help" className="input-hint">
                    Email address cannot be changed.
                  </span>
                </div>

                <div className="settings-input-group">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <div className="settings-input-wrapper">
                    <Phone size={18} />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={profile.phone}
                      onChange={handleProfileChange}
                    />
                  </div>
                </div>

                <div className="settings-divider" />

                <div className="account-information">

                  <div>
                    <CalendarDays size={19} />

                    <div>
                      <span>Account status</span>
                      <strong>
                        {user?.active ? "Active" : "Inactive"}
                      </strong>
                    </div>
                  </div>

                  <div>
                    <ShieldCheck size={19} />

                    <div>
                      <span>Account type</span>
                      <strong>
                        {user?.role || "User"}
                      </strong>
                    </div>
                  </div>

                </div>

                <div className="settings-form-actions">
                  <button
                    type="submit"
                    className="settings-primary-button"
                    disabled={profileLoading}
                  >
                    {profileLoading ? (
                      <LoaderCircle className="settings-spinner" size={18} />
                    ) : (
                      <Save size={18} />
                    )}

                    {profileLoading ? "Saving..." : "Save Changes"}
                  </button>
                </div>

              </form>

              {/* Danger Zone */}
              <div className="danger-zone">

                <div className="danger-zone-heading">
                  <div className="danger-icon">
                    <Trash2 size={21} />
                  </div>

                  <div>
                    <h3>Delete Account</h3>
                    <p>
                      delete your account and remove your access
                      to PortfolioGenie.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="danger-button"
                  onClick={() => setShowDeleteModal(true)}
                >
                  Delete Account
                </button>

              </div>
            </>
          )}

          {activeTab === "password" && (
            <>
              <div className="section-heading">
                <div>
                  <span className="settings-eyebrow">
                    SECURITY
                  </span>

                  <h2>Change Password</h2>

                  <p>
                    Keep your account secure with a strong password.
                  </p>
                </div>

                <div className="section-icon">
                  <LockKeyhole size={23} />
                </div>
              </div>

              {passwordError && (
                <div className="settings-alert error-alert">
                  <AlertTriangle size={18} />
                  {passwordError}
                </div>
              )}

              {passwordSuccess && (
                <div className="settings-alert success-alert">
                  <ShieldCheck size={18} />
                  {passwordSuccess}
                </div>
              )}

              <form
                className="settings-form"
                onSubmit={handlePasswordSubmit}
              >

                <div className="settings-form-title">
                  Password Information
                </div>

                <div className="settings-input-group">
                  <label htmlFor="currentPassword">
                    Current Password
                  </label>

                  <div className="settings-input-wrapper">
                    <LockKeyhole size={18} />

                    <input
                      id="currentPassword"
                      name="currentPassword"
                      type="password"
                      placeholder="Enter your current password"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                </div>

                <div className="settings-input-group">
                  <label htmlFor="newPassword">
                    New Password
                  </label>

                  <div className="settings-input-wrapper">
                    <LockKeyhole size={18} />

                    <input
                      id="newPassword"
                      name="password"
                      type="password"
                      placeholder="Enter your new password"
                      value={passwordForm.password}
                      onChange={handlePasswordChange}
                      minLength={8}
                      required
                    />
                  </div>

                  <span className="input-hint">
                    Use at least 8 characters.
                  </span>
                </div>

                <div className="settings-input-group">
                  <label htmlFor="confirmPassword">
                    Confirm New Password
                  </label>

                  <div className="settings-input-wrapper">
                    <LockKeyhole size={18} />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm your new password"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                </div>

                <div className="settings-divider" />

                <div className="password-security-note">
                  <ShieldCheck size={20} />

                  <p>
                    After changing your password, your new
                    authentication token will automatically be saved.
                  </p>
                </div>

                <div className="settings-form-actions">
                  <button
                    type="submit"
                    className="settings-primary-button"
                    disabled={passwordLoading}
                  >
                    {passwordLoading ? (
                      <LoaderCircle className="settings-spinner" size={18} />
                    ) : (
                      <LockKeyhole size={18} />
                    )}

                    {passwordLoading ? "Updating..." : "Update Password"}
                  </button>
                </div>

              </form>
            </>
          )}

        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">

          <div className="delete-modal">

            <div className="delete-modal-icon">
              <AlertTriangle size={28} />
            </div>

            <h2>Deactivate Account?</h2>

            <p>
              Are you sure you want to delete your account?
              You will lose access to your PortfolioGenie account.
            </p>

            <div className="modal-actions">

              <button
                type="button"
                className="modal-cancel-button"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleteLoading}
              >
                Cancel
              </button>

              <button
                type="button"
                className="modal-delete-button"
                onClick={handleDeleteAccount}
                disabled={deleteLoading}
              >
                {deleteLoading ? "Deactivating..." : "Yes, Deactivate"}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default AccountSettingsPage;