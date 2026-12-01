import { Container } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function FooterComponent({ name }) {
  return (
    <footer className={styles.footer}>
      <Container>
        <small>
          &copy; {new Date().getFullYear()} <strong>{name}</strong>. All rights
          reserved.
        </small>
      </Container>
    </footer>
  );
}
