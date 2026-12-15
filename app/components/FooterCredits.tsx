import styles from "./FooterCredits.module.css";

export default function FooterCredits() {
  return (
    <div className={styles.credits}>
      <span>© 2026 RevCraft Hospitality. All rights reserved.</span>
      <span>Website by <strong>Arun</strong></span>
    </div>
  );
}
