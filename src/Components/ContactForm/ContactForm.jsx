import React from "react";
import styles from './ContactForm.module.css';

function ContactForm() {
    return (
        <section className={styles.contact}>
            <h2>Contact Us</h2>
            <form className={styles.form}>
                <input
                    type="text"
                    placeholder="Name"
                    className={styles.input}
                />
                <input
                    type="email"
                    placeholder="Email"
                    className={styles.input}
                />
                <textarea
                    placeholder="Message"
                    className={styles.textarea}
                ></textarea>
                <button className={styles.submitButton}>Send</button>
            </form>
        </section>
    );
}

export default ContactForm;