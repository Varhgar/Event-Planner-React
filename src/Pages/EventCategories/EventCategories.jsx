import React from "react";
import Style from './EventCategories.module.css'; // Import CSS module for scoped styling

function EventCategories() {
    return (
        <section className={Style.events_categories}>
            {/* Event categories content goes here */}
                
            <ul>
                <h2>Social Events:</h2>
                <li>Birthday Parties</li>
                <li>Wedding receptions</li>
                <li>Anniversary celebrations</li>
                <li>Baby Shower</li>
                <li>Graduation parties</li>
                <li>Family reunions</li>
            </ul>
            <ul>
                <h2>Entertainment Events:</h2>
                <li>Concerts</li>
                <li>Music festivals</li>
                <li>Film screenings</li>
                <li>Comedy shows</li>
                <li>Art exhibitions</li>
                <li>Cultural Events</li>
            </ul>
            <ul>
                <h2>Community Events:</h2>
                <li>Fundraising events</li>
                <li>Charity Galas</li>
                <li>Volunteer drives</li>
                <li>Neighborhood block parties</li>
                <li>Community festivals</li>
                <li>Cultural celebrations</li>
            </ul>
        </section>
    );
}

export default EventCategories;