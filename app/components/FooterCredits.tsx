import Link from "next/link";
import styles from "./FooterCredits.module.css";

export default function FooterCredits() {
  return (
    <div className={styles.credits}>
      <nav aria-label="Legal">
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-and-conditions">Terms and Conditions</Link>
      </nav>
      <span>© 2026 RevCraft Hospitality. All rights reserved.</span>
      <span>
        Website by <strong>Arun</strong>
      </span>
    </div>
  );
}
