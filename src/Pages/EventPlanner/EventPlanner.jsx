import React from 'react';
// import './EventPlanner.css'; // Import CSS file for styling
import styles from './EventPlanner.module.css'; // Import CSS module for scoped styling
import Footer from '../../Components/Footer/Footer'; // Import Footer component
import Header from '../../Components/Header/Header'; // Import Header component
import Description from '../Description/Description';
import EventCategories from '../EventCategories/EventCategories';
import Features from '../../Components/Features/Features';
import Testimonials from '../../Components/Testimonials/Testimonials';
import ContactForm from '../../Components/ContactForm/ContactForm'; // Import ContactForm component




const EventPlanner = () => {
    return (
        <div className={styles.eventPlannerContainer}>
            <Header /> {/* Render Header component */}
            <Description /> {/* Render Description component */}
            <EventCategories /> {/* Render EventCategories component */}
            <Features /> {/* Render Features component */}
            <Testimonials /> {/* Render Testimonials component */}
            <ContactForm /> {/* Render ContactForm component */}
            <Footer /> {/* Render Footer component */}
        </div>
    );
};

export default EventPlanner;
