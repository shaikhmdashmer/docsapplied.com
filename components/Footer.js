import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import FooterContactForm from './FooterContactForm';

export default function Footer(props) {

    const footermenu = props.topmenudata

    //get year code
    const dyear = new Date();
    let thisyear = dyear.getFullYear();

    return (
        <div className='footerall-section'>
            <div className='section footer-section'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-4'>
                            <div style={{display: `block`, width: `100%`, position: `relative`}}>
                                <Image src='/images/footer-logo.svg' width={275} height={25} />
                            </div>
                            <p className='my-4'>Ever documents ensures the easy and efficient management of large volumes of information and data within an organization by helping them to keep the data organized and accessible. This is of great help to the organization, in terms of quick reference and making decisions after learning specific information.</p>
                            <Link href='/about-us'>
                                <a className='btn btn-primary btn-rounded'>Know more <i className='ms-2 fa fa-arrow-right'></i></a>
                            </Link>
                        </div>
                        <div className='offset-lg-1 col-lg-4'>
                            <h5 className='mb-4'><strong>Quick Link</strong></h5>
                            <ul className='footerlinks'>
                                {footermenu.data.menus.nodes[0].menuItems.nodes.map((menuitems) => ( 
                                    menuitems.parentId === null && 
                                    <li key={menuitems.menuItemId}>
                                        {menuitems.childItems.nodes.length !== 0 ?
                                        <Link href={menuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                            <a>{menuitems.label}</a>
                                        </Link>
                                        :
                                        <Link href={menuitems.url.replace('https://wp.docsapplied.com/', '/')}>
                                            <a>{menuitems.label}</a>
                                        </Link>
                                        }
                                    </li>
                                ))}
                            </ul>
                            <h5 className='mt-5 mb-4'><strong>Follow us on</strong></h5>
                            <ul className='footer-socialmedialinks'>
                                <li>
                                    <a href='https://www.facebook.com/EverDocuments' target="_blank" rel="noreferrer">
                                        <i className='fab fa-facebook'></i>
                                    </a>
                                </li>
                                <li>
                                    <a href='https://www.linkedin.com/company/everdocuments/' target="_blank" rel="noreferrer">
                                        <i className='fab fa-linkedin'></i>
                                    </a>
                                </li>
                                <li>
                                    <a href='https://twitter.com/EverDocuments' target="_blank" rel="noreferrer">
                                        <i className='fab fa-twitter'></i>
                                    </a>
                                </li>
                                <li>
                                    <a href='https://www.youtube.com/channel/UCZWMxvQa78xWAoC8022u_xg/' target="_blank" rel="noreferrer">
                                        <i className='fab fa-youtube'></i>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className='col-lg-3'>
                            <FooterContactForm />
                        </div>
                    </div>
                </div>
            </div>
            <div className='copyright'>
                <div className='container'>
                    <div className='text-center'>
                        <p className='mb-0'>
                            Copyright &copy; {thisyear} Ever Documents, All rights reserved
                            {/* - <Link href='privacy-policy'><a>Privacy Policy</a></Link> */}
                            <br />
                            Digital Marketing by <a href="https://www.jointviews.com/" target="_blank" rel="noreferrer">Jointviews</a>
                        </p>
                    </div>
                </div>
            </div>
            <a href="#" className="back-top-btn">
                <i className="fa fa-arrow-up"></i>
            </a>
        </div>
    )
}