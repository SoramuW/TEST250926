import React from 'react';

export function Footer({ siteTitle = 'サイト名未設定', currentYear = new Date().getFullYear() }) {
    // const currentYear = new Date().getFullYear();
    // const siteTitle = 'Reactの基礎を学ぼう';

    return (
        <footer>
            <p>&copy; {currentYear} {siteTitle}</p>
        </footer>
    );
}