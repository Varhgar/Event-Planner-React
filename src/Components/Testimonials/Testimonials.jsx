import React from "react";
import style from './Testimonials.module.css'; // Import CSS module for scoped styling

function Testimonials() {
    return (
        <section className={style.Testimonials}>
            {/* Section heading */}
            <h2>Testimonials</h2>
            {/* Individual testimonial block */}
            <div className={style.testimonial}>
                <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
                 <p className="author">- Emily Johnson</p>
            </div>
            {/* Another testimonial block */}
            <div className={style.testimonial}>
                <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
                <p className="author">- John Smith</p>
            </div>                
        </section>
    );
}
export default Testimonials;