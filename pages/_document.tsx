import { Html, Head, Main, NextScript } from "next/document";

const themeScript = `
  (function () {
    try {
      var theme = window.localStorage.getItem("portfolio-theme");
      var resolved = theme === "light" || theme === "dark" ? theme : "dark";
      document.documentElement.dataset.theme = resolved;
      document.body.dataset.theme = resolved;
    } catch (error) {}
  })();
`;

export default function Document() {
  return (
    <Html lang="pt-BR" data-theme="dark" data-scroll-behavior="smooth">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo192.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <NextScript />
      </body>
    </Html>
  );
}
