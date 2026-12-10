import { type InputHTMLAttributes } from "react";
import styles from "../styles/Auth.module.css";

interface AuthInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const AuthInput = ({ label, id, ...props }: AuthInputProps) => {
  return (
    <div className={styles.formGroup}>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
};

export default AuthInput;