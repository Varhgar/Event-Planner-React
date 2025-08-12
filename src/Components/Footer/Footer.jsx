import React from "react";
import styles from './Footer.module.css'; // Import CSS module for scoped styling


const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>&copy; {new Date().getFullYear()} Event Planner. All rights reserved.</p>
            <ul className="footer-links">
                <li><a href="/privacy-policy">Privacy Policy</a></li>
                <li><a href="/terms-of-service">Terms of Service</a></li>
                <li><a href="/contact-us">Contact Us</a></li>
            </ul>
        </footer>
    );
}

export default Footer;