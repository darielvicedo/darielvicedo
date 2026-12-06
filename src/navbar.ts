import "./scss/styles.scss";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap";

document.querySelector<HTMLDivElement>("#navbar")!.innerHTML = /*html*/ `
<nav class="navbar navbar-expand-lg bg-primary">
    <div class="container-fluid">
        <a class="navbar-brand text-dark" href="#">
            <img
                src="/favicon-32x32.png"
                alt="Logo"
                width="32"
                height="32"
                class="d-inline-block align-text-middle rounded"
            />
            El matancero errante
        </a>
    </div>
</nav>
`;
