import { useState, useEffect } from 'react';
import Script from 'next/script';
import '../styles/custom.scss'
import 'react-phone-input-2/lib/style.css'
function MyApp({ Component, pageProps }) {
    useEffect(() => {
        //Fixed header scroll code
        window.onscroll = function (e) {
            let topScrollY = this.scrollY;
            if (topScrollY > 50) {
                document.querySelector(".navbar-expand-lg").classList.add("navbar-expand-lg-fixed");
                document.querySelector(".back-top-btn").classList.add("back-top-btn-fixed");
            } else {
                document.querySelector(".navbar-expand-lg").classList.remove("navbar-expand-lg-fixed");
                document.querySelector(".back-top-btn").classList.remove("back-top-btn-fixed");
            }
        };
    });
    return (
        <>
            
            <Component {...pageProps} />

            {/* scripts */}
            <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js" integrity="sha384-A3rJD856KowSb7dwlZdYEkO39Gagi7vIsF0jrRAoQmDKKtQBHUuLZ9AsSv4jD4Xa" crossOrigin="anonymous"></Script>
        </>
    )
}

export default MyApp
