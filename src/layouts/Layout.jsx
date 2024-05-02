import Styles from './Layout.module.css';

import React from 'react'

function Layout({ children }) {
    return (
        <>
            <header className={Styles.header}>
                <h1>Crypto App</h1>
            </header>
            {children}
            <footer className={Styles.footer}>
                <p>Developed by Asra with ❤️</p>
            </footer>
        </>
    )
}

export default Layout