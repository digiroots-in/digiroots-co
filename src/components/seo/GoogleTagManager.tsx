import Script from "next/script";

// Ayush's GTM container (2026-12-24). Override via NEXT_PUBLIC_GTM_ID.
// GA4 G-3ZFSMQKCGC (provided by Ayush) fires via gtag.js alongside GTM.
// Do NOT also add a GA4 pageview tag inside GTM, or pageviews double-count.
// Set NEXT_PUBLIC_GA_ID=off if GA4 is moved fully into GTM.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NJBGM4MC";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID === "off" ? undefined : process.env.NEXT_PUBLIC_GA_ID || "G-3ZFSMQKCGC";

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      {GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}

export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
