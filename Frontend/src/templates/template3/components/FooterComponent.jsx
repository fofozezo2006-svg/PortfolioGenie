import { Container } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function FooterComponent({ name }) {
  return (
    <footer className={styles.footer}>
      <Container>
        <small>
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </small>
      </Container>
    </footer>
  );
}

export default FooterComponent;