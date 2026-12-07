document.querySelector<HTMLDivElement>("#gtag")!.innerHTML = /*html*/ `
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W2494L35"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
`;
