import React from "react";
import styles from './Features.module.css'; // Import CSS module for scoped styling

function Features() {
    return (
        <section className={styles.features}>
            {/* Features content goes here */}
            <h2>Features</h2>
            <ul>
                <li>Easy event creation and management</li>
                <li>Customizable event templates</li>
                <li>Guest list management</li>
                <li>Real-time collaboration</li>
                <li>Reminders and notifications</li>
            </ul>
        </section>
    );
}
export default Features;