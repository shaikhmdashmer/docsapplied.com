import React, {useState, useEffect} from 'react';
import Link from "next/link";
import Image from 'next/image';
import ProductsPageForm from '../ProductPageForm';
import ContactPageFormSection from '../ContactPageFormSection';

export default function ContactPageTemplate(props) {

    const custompagedata = props.pageprops
    return (
        <>
            <div className='banner-sectionfull innerpagebanner contactuspage-banner'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-7'>
                            <h1  className="mb-4" dangerouslySetInnerHTML={{ __html: `${custompagedata.data.page.title}` }}></h1>
                            <h6 dangerouslySetInnerHTML={{ __html: `${custompagedata.data.page.pageBanner.pageBannerDescription}` }}></h6>
                            <ContactPageFormSection />
                        </div>
                        <div className='col-lg-5'>
                            <div className='innerpagebanner-imgcircle'>
                                <div>
                                    {custompagedata.data.page.featuredImage !== null ? 
                                        <Image src={custompagedata.data.page.featuredImage.node.sourceUrl} width={1000} height={1000} />
                                    : 
                                        <Image src='/images/halfparallaxbg.jpg' width={1000} height={1000} />
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}