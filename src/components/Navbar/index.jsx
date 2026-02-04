import { Link } from "react-router-dom";
import clsx from "clsx";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={clsx(styles.navbar)}>
      <div className={clsx(styles.navbarBrand)}>
        <Link to="/">Movie Hub</Link>
      </div>
      <div className={clsx(styles.navbarLinks)}>
        <Link to="/" className={clsx(styles.navLink)}>
          Home
        </Link>
        <Link to="/favorites" className={clsx(styles.navLink)}>
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
