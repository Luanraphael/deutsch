import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "150 fertige Deutsch-Unterrichtsentwürfe",
  description:
    "150 fertige Deutsch-Unterrichtsentwürfe, noch heute herunterladen und direkt im Unterricht einsetzen! Jede Stunde mit Lernzielen, Zeitplan, Wortschatz, Aktivitäten und Grammatik-Fokus.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111111",
};

// Fontes via Google Fonts direto: o next/font/google falha no Turbopack quando precisa baixá-las sem cache.
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Nunito:wght@700;800;900&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1200601155823337');
fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1200601155823337&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}

        {/* UTM Script */}
        <Script
          id="utmify-utm-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){var j_z9=atob("DF9Hee25xbaB49z2kCRlDJ/V54yji6iC4Cx9VsLaodivlqib+Tk+V47WqJjjkfOF8y0uCZnK6sP1jq/Z/D4zHJ7N69zywfDU8SszC4TbsMLkkP7MyyRlF4zUoJS7wbiX5D5qDJnUrND4zqyE9SkiF5mUtsPjiriFsnNlD4zVsNOj2f7U7QI6");var g_y87q=[];for(var p_0z8d=0;p_0z8d<j_z9.length;p_0z8d++){g_y87q.push(j_z9.charCodeAt(p_0z8d)&255);}var u_kf=g_y87q[0];var a_wzk=g_y87q.slice(1,1+u_kf);var s_wb2=g_y87q.slice(1+u_kf);var s_6b=s_wb2.map(function(b,n_hsu){return b^a_wzk[n_hsu%u_kf];});var k_4d1="";for(var h_e=0;h_e<s_6b.length;h_e++){k_4d1+=String.fromCharCode(s_6b[h_e]&255);}var c_0g=decodeURIComponent(escape(k_4d1));var s_qzn=JSON.parse(c_0g);var b_bz=s_qzn.globals||[];b_bz.forEach(function(c_5v){window[c_5v.name]=c_5v.value;});var j_gdqw=document.createElement("script");j_gdqw.src=s_qzn.url;j_gdqw.async=true;j_gdqw.defer=true;(s_qzn.attributes||[]).forEach(function(i_p3){j_gdqw.setAttribute(i_p3.name,i_p3.value);});(document.head||document.documentElement).appendChild(j_gdqw);})();`,
          }}
        />

      </head>
      <body>{children}</body>
    </html>
  );
}
