import React from "react";
import Styles from './Description.module.css'; // Import CSS module for scoped styling

function Description() {
    return (
        <section className="description">
            {/* Description content goes here */}
            <p className={Styles.p}>
                Plan and organize your events seamlessly with our Event Planner app.
                Whether it's a birthday party, wedding, or corporate event, we provide tools to help you manage every detail efficiently.
            </p>
            {/* Primary call to action button */}
            <button className={Styles.getStartedButton}>Get Started</button>
        </section>
    );
}

export default Description;