import { Html, Head, Main, NextScript } from 'next/document'
import { BASEPATH } from "../config";

export default function Document() {
  return (
    <Html>
      <Head>
        <link rel="icon" href="/images/favicon.png" />

        {/* bootstrap and fontawesome */}
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-gH2yIJqKdNHPEq0n4Mqa/HGKIhSkIHeL5AyhkYV8i59U5AR6csBvApHHNl/vI1Bx" crossOrigin="anonymous" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" rel="stylesheet" crossOrigin="anonymous" />       
        <meta name="google-site-verification" content="8GS1Q4xkVkWbTIdTwOfvwkj0s2dgrU0xJ5ge84WO2PQ" />
        {/* elementor styles */}
        <link href={BASEPATH + `wp-content/uploads/elementor/css/post-9.css`} rel="stylesheet" />
        <link href={BASEPATH + `wp-content/plugins/elementor/assets/css/frontend-lite.min.css`} rel="stylesheet" />
        <link href={BASEPATH + `wp-content/uploads/elementor/css/global.css`} rel="stylesheet" />

        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-W32HP6H8');`,
          }}
        />

      </Head>
      <body>
        <Main />
        <NextScript />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W32HP6H8" height="0" width="0" style="display: none; visibility: hidden;" />`,
          }}
        />
      </body>
    </Html>
  )
}
