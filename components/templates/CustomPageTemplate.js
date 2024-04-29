import React, {useState, useEffect} from 'react';
import Link from "next/link";
import ProductsPageForm from '../ProductPageForm';

export default function CustomPageTemplate(props) {

    const custompagedata = props.pageprops
    return (
        <>
            <div className='banner-sectionfull innerpagebanner productbannerpage'>
                <div className='container'>
                    <div className='row align-items-start'>
                        <div className='col-lg-8'>
                            <h1 className="mb-4" dangerouslySetInnerHTML={{ __html: `${custompagedata.data.page.title}` }}></h1>
                            <h4 dangerouslySetInnerHTML={{ __html: `${custompagedata.data.page.pageBanner.pageBannerDescription}` }}></h4>
                            <div className='mt-5'>
                                <Link href='/contact-us/?utm_source=Product_Pg&utm_medium=Hero_btn&utm_campaign=Lead_gen'>
                                    <a className='btn btn-primary btn-rounded btn-lg me-3'>Get started <i className='fa fa-arrow-right'></i></a>
                                </Link>
                                <a href='https://bit.ly/3zvmkJu' target="_blank" rel="noreferrer" className='btn btn-bordered btn-rounded btn-lg'>Free Demo <i className='fa fa-arrow-right'></i></a>
                            </div>
                        </div>
                        <div className='col-lg-4'>
                            <ProductsPageForm />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}