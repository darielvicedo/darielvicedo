document.querySelector<HTMLDivElement>("#gtag")!.innerHTML = /*html*/ `
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5VLTX3KV"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
`;
