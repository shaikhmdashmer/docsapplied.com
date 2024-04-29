import React, {useState, useEffect} from 'react';
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import Script from 'next/script'
import { BASEPATH } from "../config";
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import CustomPageTemplate from '../components/templates/CustomPageTemplate';
import ProductsPageTemplate from '../components/templates/ProductsPageTemplate';
import ContactPageTemplate from '../components/templates/ContactPageTemplate';

export default function SinglePage({ topmenudata, singlepage, postsinglepage }) {
    
    // console.log("Single Full Page", singlepage);
    // console.log("Post page", postsinglepage);

    useEffect(() => {
        if (singlepage.data.page !== null) {
            document.body.className = singlepage.data.page.slug;
        }
        if (postsinglepage.data.post !== null) {
            document.body.className = postsinglepage.data.post.slug;
        }
    });
    
    // Page data
    if (singlepage.data.page !== null) {
        
        return (
            <>
                <Head>
                    <title>{singlepage.data.page.seo.title.replace('#038;', '')}</title>
                    {singlepage.data.page.seo.hasOwnProperty('metaDesc') && (
                        <meta name="description" content={singlepage.data.page.seo.metaDesc} />
                    )}

                    {singlepage.data.page.slug !== 'contact-us' &&
                        <link href={BASEPATH + `wp-content/uploads/elementor/css/post-${singlepage.data.page.pageId}.css`} rel="stylesheet" />
                    }

                </Head>

                <Navbar topmenudata={topmenudata} />

                {
                    // pharmaceutical-documents-management-software
                    singlepage.data.page.slug === 'pharmaceutical-documents-management-software'
                    ?
                    <CustomPageTemplate pageprops={singlepage} />

                    // products page
                    :
                    singlepage.data.page.slug === 'products' ?
                    <ProductsPageTemplate pageprops={singlepage} />

                    // contact us page
                    :
                    singlepage.data.page.slug === 'contact-us' ?
                    <ContactPageTemplate pageprops={singlepage} />

                    // else default page
                    :
                    <div className='banner-sectionfull innerpagebanner'>
                        <div className='container'>
                            <div className='row'>
                                <div className='col-lg-6'>
                                    <h1 className="mb-4" dangerouslySetInnerHTML={{ __html: `${singlepage.data.page.title}` }}></h1>
                                    <h6 dangerouslySetInnerHTML={{ __html: `${singlepage.data.page.pageBanner.pageBannerDescription}` }}></h6>
                                </div>
                                <div className='col-lg-6'>
                                    <div className='innerpagebanner-imgcircle'>
                                        <div>
                                            {singlepage.data.page.featuredImage !== null ? (
                                                <Image src={singlepage.data.page.featuredImage.node.sourceUrl} width={1000} height={1000} />
                                            ) : 
                                                <Image src='/images/halfparallaxbg.jpg' width={1000} height={1000} />
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                }

                {/* page contents */}
                {singlepage.data.page.content !== null && 
                    <div className="inner-content-wrapper">
                        <div dangerouslySetInnerHTML={{ __html: `${singlepage.data.page.content}` }}></div>
                    </div>
                }
                
                <Footer topmenudata={topmenudata} />
            </>
        )
    } else if (postsinglepage.data.post !== null) {

        // Post/blog data
        let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return (
            <>
                <Head>
                    <title>{postsinglepage.data.post.seo.title.replace('#038;', '')}</title>
                    {postsinglepage.data.post.seo.hasOwnProperty('metaDesc') && (
                        <meta name="description" content={postsinglepage.data.post.seo.metaDesc} />
                    )}
                </Head>

                <Navbar topmenudata={topmenudata} />

                <div className='banner-sectionfull innerpagebanner bloginnerpagebanner'>
                    <div className='container'>
                        <div className='row'>
                            <div className='col-lg-12 text-center'>
                                <h1 className="mb-4" dangerouslySetInnerHTML={{ __html: `${postsinglepage.data.post.title}` }}></h1>
                                <h6><i className="fa fa-calendar-alt me-2"></i>{(new Date(postsinglepage.data.post.date)).toLocaleDateString(undefined, options)}&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;<i className="fa fa-user me-2"></i>By: {postsinglepage.data.post.author.node.name}</h6>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="inner-content-wrapper py-5">
                    <div className='container'>
                        <div dangerouslySetInnerHTML={{ __html: `${postsinglepage.data.post.content}` }}></div>
                    </div>
                </div>

                <Footer topmenudata={topmenudata} />
            </>
        )
      } else {
        return (

            // if page and post not found then 404 page
            <>
                <Head>
                    <title>404</title>
                    <meta name="description" content='404 error page' />
                </Head>

                <Navbar topmenudata={topmenudata} />
                
                {/* innerpagebanner */}
                <div className='banner-sectionfull innerpagebanner'>
                    <div className='container'>
                        <div className='row'>
                            <div className='col-lg-6'>
                                <h1 className="mb-4">Oops! <br />This page is not found</h1>
                                <h6 className='mb-4'>This page is not found</h6>
                                <Link href='/'>
                                    <a className='btn btn-primary btn-rounded btn-lg'><i className='fa fa-arrow-left me-2'></i> Go to homepage</a>
                                </Link>
                            </div>
                            <div className='col-lg-6'>
                                <div className='innerpagebanner-imgcircle'>
                                    <div>
                                        <Image src='/images/notfoundpagebg.jpg' width={1000} height={1000} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer topmenudata={topmenudata} />
            </>
        )        
    }
}

export async function getStaticPaths() {
    const pagesres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query PagesDataQuery {
                pages {
                  nodes {
                    pageId
                    title
                    slug
                    pageBanner {
                      pageBannerDescription
                    }
                    seo {
                      title
                      metaDesc
                      metaKeywords
                    }
                    featuredImage {
                      node {
                        sourceUrl
                      }
                    }
                  }
                }
              }
            `
        })
    });

    const pagesdata = await pagesres.json();

    // const postsres = await fetch(`${BASEPATH}wp-json/wp/v2/posts`);
    const postsres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query PostDataQuery {
                posts {
                  nodes {
                    postId
                    title
                    slug
                    seo {
                      title
                      metaDesc
                    }
                    featuredImage {
                      node {
                        sourceUrl
                      }
                    }
                    author {
                      node {
                        name
                      }
                    }
                    date
                  }
                }
              }
            `
        })
    });
    const allposts = await postsres.json();

    const paths = pagesdata.data.pages.nodes.map((page) => ({
        params: { pageslug: page.slug },
    }));
    const postspaths = allposts.data.posts.nodes.map((post) => ({
        params: { pageslug: post.slug },
    }));
    return { paths: [...paths, ...postspaths], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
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

    const pagesres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query SinglePageDataQuery {
                page(id: "${params.pageslug}", idType: URI) {
                  pageId
                  slug
                  title
                  pageBanner {
                    pageBannerDescription
                  }
                  seo {
                    title
                    metaDesc
                  }
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                  content
                }
              }
            `
        })
    });
    const singlepage = await pagesres.json();

    const postres = await fetch(`${BASEPATH}graphql`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
            query PostDataQuery {
                post(id: "${params.pageslug}", idType: SLUG) {
                  postId
                  title
                  slug
                  seo {
                    title
                    metaDesc
                  }
                  featuredImage {
                    node {
                      sourceUrl
                    }
                  }
                  author {
                    node {
                      name
                    }
                  }
                  date
                  content
                }
              }
            `
        })
    });
    const postsinglepage = await postres.json();

    return {
        props: {
            topmenudata,
            singlepage,
            postsinglepage
        },
        revalidate: 10,
    }
}