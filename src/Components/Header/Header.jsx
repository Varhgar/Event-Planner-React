import React from "react";
import StyleSheet from './Header.module.css';

function Header() {
    return (
        <header>
            <h1 className={StyleSheet.h1}>Welcome to Event Planner</h1>
        </header>
    );
}

export default Header;