import React, {useState, useEffect} from 'react';
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { BASEPATH } from "../config";
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function Home({ topmenudata, homepagedata }) {

    // console.log(topmenudata);

    return (
        <>
            <Head>
                <title>{homepagedata.data.pages.edges[0].node.seo.title.replace('#038;', '')}</title>
                {homepagedata.data.pages.edges[0].node.seo.hasOwnProperty('metaDesc') && (
                    <meta name="description" content={homepagedata.data.pages.edges[0].node.seo.metaDesc} />
                )}
            </Head>

            <Navbar topmenudata={topmenudata} />

            {/* banner-section */}
            <div className='banner-sectionfull'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-6'>
                            <h1 className='mb-4' dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.bannerHeading}` }}></h1>
                            <p className='mb-5' dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.bannerContent}` }}></p>
                            <Link href='/about-us'>
                                <a className='btn btn-primary btn-rounded btn-lg me-3'>Get started <i className='fa fa-arrow-right ms-2'></i></a>
                            </Link>
                            <Link href='/contact-us'>
                                <a className='btn btn-default btn-bordered btn-rounded btn-lg'>Free Demo <i className='fa fa-arrow-right ms-2'></i></a>
                            </Link>
                        </div>
                        <div className='col-lg-6'>
                            <div className='banner-animation-section'>
                                <div className='banner-animation-section-inner1'>
                                    <div className='bannercircleanim'>
                                        <img src='/images/bannerimg-circle.svg' alt='Everdocument' />
                                    </div>
                                    <div className='bannerfilesanim'>
                                        <img src='/images/bannerimg-filescircle.svg' alt='Everdocument' />
                                    </div>
                                    <div className='bannerimg-fileimg'>
                                        <img src='/images/bannerimg-file-upload.svg' alt='Everdocument' />
                                        <img src='/images/bannerimg-filedownload.svg' alt='Everdocument' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* advantage section */}
            <div className='section advantage-section'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-8'>
                            <h2 className='heading mb-5'>
                                <div dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section2Heading}` }}></div>
                                <small dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section2Contents}` }}></small>
                            </h2>
                        </div>
                    </div>
                    <Splide
                        options={{
                            autoplay: true,
                            interval: 5000,
                            perPage: 4,
                            breakpoints: {
                                991: {
                                    perPage: 2,
                                },
                                767: {
                                    perPage: 2,
                                },
                                640: {
                                    perPage: 1,
                                },
                            },
                            rewind: true
                        }}
                        aria-label="Advantage Slider">                        
                        {homepagedata.data.advantages.nodes.map((advdata) => (
                            <SplideSlide key={advdata.advantageId}>
                                <div className='advantage-card'>
                                    <div className='advantage-card-front'>
                                        <div>
                                            <span><i className={advdata.cardFields.icon}></i></span>
                                            <h4>{advdata.cardFields.title}</h4>
                                        </div>
                                    </div>
                                    <div className='advantage-card-back'>
                                        <div>
                                            <p dangerouslySetInnerHTML={{__html: `${advdata.cardFields.contentDescriptions}`}}></p>
                                            <Link href={`/${advdata.cardFields.link}`}>
                                                <a className='btn btn-primary btn-sm btn-rounded'>Know more <i className='ms-2 fa fa-arrow-right'></i></a>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SplideSlide>
                        ))}
                    </Splide>
                </div>
            </div>

            {/* functionalities-featuresection */}
            <div className='section functionalities-featuresection'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-8'>
                            <h2 className='heading'>
                                <div dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section3Heading}` }}></div>
                                <small dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section3Contents}` }}></small>
                                <Link href='/products'>
                                    <a className='btn btn-bordered btn-lg btn-rounded'>Read more <i className='ms-2 fa fa-arrow-right'></i></a>
                                </Link>
                            </h2>
                        </div>
                        <div className='col-lg-5'>
                            
                        </div>
                    </div>
                </div>
            </div>

            {/* secondsec-functionalities-featuresection */}
            <div className='section secondsec-functionalities-featuresection'>
                <div className='container'>
                    <Splide
                        options={{
                            autoplay: true,
                            interval: 6000,
                            autoHeight: false,
                            perPage: 1,
                            breakpoints: {
                                991: {
                                    perPage: 1,
                                },
                                767: {
                                    perPage: 1,
                                },
                                640: {
                                    perPage: 1,
                                },
                            },
                            rewind: true
                        }}
                        aria-label="Functionalities and Features Slider">

                        {homepagedata.data.functionalitiesfeatures.nodes.map((funcdata) => (
                            <SplideSlide key={funcdata.functionalityfeatureId}>
                                <div className='funcfeatures-sliderwrapper'>
                                    <div className='row'>
                                        <div className='col-lg-6'>
                                            <h4 className='color-gray1'>Functionalities and features</h4>
                                            <div className='mt-3 mb-4 headingline'>
                                                <h2 dangerouslySetInnerHTML={{__html: `${funcdata.title}`}}></h2>
                                            </div>
                                            <h6 className='mb-4' dangerouslySetInnerHTML={{__html: `${funcdata.content}`}}></h6>
                                            <Link href={`/${funcdata.excerpt.replace( /(<([^>]+)>)/ig, '')}`}>
                                                <a className='mt-2 btn btn-bordered btn-rounded btn-lg'>Know more <i className='fa fa-arrow-right ms-2'></i></a>
                                            </Link>
                                        </div>
                                        <div className='col-lg-6'>
                                            <div className='featuresslidimg'>
                                                <div className='featuresslidimg-inner'>
                                                    <div>
                                                        <Image src={funcdata.featuredImage.node.sourceUrl} width={800} height={550} layout='responsive' />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SplideSlide>
                        ))}

                    </Splide>
                </div>
            </div>

            {/* halfparallax1-section */}
            <div className='halfparallax1-section'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-6'>
                            <div className='halfparallax1-section-inner'>
                                <h2 className='mb-4' dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section4Heading}` }}></h2>
                                <div dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section4Contents}` }}></div>
                                <Link href='/about-us'>
                                    <a className='btn btn-primary btn-lg btn-rounded mt-4'>Get started <i className='ms-2 fa fa-arrow-right'></i></a>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* whatweoffer-section */}
            <div className='section whatweoffer-section'>
                <div className='container'>
                    <div className='headingline mb-4'>
                        <h2 dangerouslySetInnerHTML={{ __html: `${homepagedata.data.pages.nodes[0].homepageFields.section5Heading}` }}></h2>
                    </div>
                    <div className='row'>
                        {/* {homepagedata.data.whatweoffers.nodes} */}
                        {homepagedata.data.whatweoffers.nodes.map((offerdata) => (
                            <div className='col-lg-3 col-md-6' key={offerdata.whatweofferId}>
                                <div className='whatweoffer-card'>
                                    <div className='whatweoffer-card-front'>
                                        <div>
                                            <span><i className={offerdata.cardFields.icon}></i></span>
                                            <h4>{offerdata.cardFields.title}</h4>
                                        </div>
                                    </div>
                                    <div className='whatweoffer-card-back'>
                                        <p dangerouslySetInnerHTML={{__html: `${offerdata.cardFields.contentDescriptions}}` }}></p>
                                        <Link href={`/${offerdata.cardFields.link}`}>
                                            <a className='btn btn-primary btn-sm btn-rounded mt-4'>Get started <i className='ms-2 fa fa-arrow-right'></i></a>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer topmenudata={topmenudata} />
        </>
    )
}

export async function getStaticProps() {
    const homepageres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query Homapage {
                pages(where: {id: 6}) {
                  nodes {
                    pageId
                    slug
                    title
                    uri
                    homepageFields {
                      bannerContent
                      bannerHeading
                      fieldGroupName
                      section2Contents
                      section2Heading
                      section3Contents
                      section3Heading
                      section4Contents
                      section4Heading
                      section5Heading
                    }
                  }
                  edges {
                    node {
                      seo {
                        title
                        metaDesc
                      }
                    }
                  }
                }
                advantages(after: "20") {
                  nodes {
                    advantageId
                    title
                    slug
                    cardFields {
                      contentDescriptions
                      icon
                      link
                      title
                    }
                  }
                }
                functionalitiesfeatures(first: 20) {
                  nodes {
                    functionalityfeatureId
                    title
                    slug
                    content(format: RENDERED)
                    featuredImage {
                      node {
                        sourceUrl
                      }
                    }
                    excerpt(format: RENDERED)
                  }
                }
                whatweoffers {
                  nodes {
                    whatweofferId
                    title
                    slug
                    cardFields {
                      contentDescriptions
                      icon
                      link
                      title
                    }
                  }
                }
              }
            `
        })
    });

    const homepagedata = await homepageres.json();

    // menu items
    const topmenures = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query MenuRequest {
                menus {
                  nodes {
                    menuItems {
                      nodes {
                        label
                        url
                        parentId
                        childItems {
                          nodes {
                            label
                            title
                            url
                          }
                        }
                        cssClasses
                        menuItemId
                      }
                    }
                  }
                }
              }
            `
        })
    });
    const topmenudata = await topmenures.json();

    return {
        props: {
            topmenudata,
            homepagedata,
        },
        revalidate: 10,
    }
}