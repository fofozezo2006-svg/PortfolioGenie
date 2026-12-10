import { type ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import styles from "../styles/Auth.module.css";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

const AuthLayout = ({
  title,
  description,
  children,
}: AuthLayoutProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <ShieldCheck size={26} />
          </div>
          <span>PortfolioGenie</span>
        </div>

        <div className={styles.heading}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {children}
      </div>

      <p className={styles.footer}>
        © 2026 PortfolioGenie. All rights reserved.
      </p>
    </div>
  );
};

export default AuthLayout;