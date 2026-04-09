import Link from 'next/link';
import React from 'react';
import { useRouter } from "next/router";

export default function Navbar(props) {
    console.log("props" , props)
    const navbardata = props.topmenudata;
    const router = useRouter();
    return (
        <>
            <nav className="navbar navbar-expand-lg" id="customnavbar">
                <div className="container">
                    <Link href="/">
                        <a className="navbar-brand">
                            <img src='/images/logo.png' alt='Ever Document' />
                        </a>
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            {navbardata.data.menus.nodes[0].menuItems.nodes.map((menuitems) => ( 
                                menuitems.parentId === null && 
                                <li className={menuitems.childItems.nodes.length !== 0 ? 'nav-item dropdown' : 'nav-item'} key={menuitems.menuItemId}>
                                    {menuitems.childItems.nodes.length !== 0 ?
                                    <Link href={menuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                        <a className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">{menuitems.label}</a>
                                    </Link>
                                    :
                                    menuitems.cssClasses.length !== 0 ?
                                    <Link href={menuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                        <a className={`nav-link ${menuitems.cssClasses}`} aria-current="page">{menuitems.label}</a>
                                    </Link>
                                    :
                                    <Link href={menuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                        <a className={router.pathname == `${menuitems.url.replace('https://wp.docsapplied.com/', '/')}` ? "nav-link active" : "nav-link"} aria-current="page">{menuitems.label}</a>
                                    </Link>
                                    }

                                    {/* dropdown menu */}
                                    {menuitems.childItems.nodes.length !== 0 &&
                                        <ul className="dropdown-menu">
                                            {menuitems.childItems.nodes.map((submenuitems) => (
                                                <li key={submenuitems.label}>
                                                    <Link href={submenuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                                        <a className="dropdown-item">{submenuitems.label}</a>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    }
                                </li>
                            ))}
                            <li className="nav-item">
                                <a href='https://calendly.com/cloudxperte' className="nav-link btn-bordered" target="_blank" rel="noreferrer">Free Demo</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
