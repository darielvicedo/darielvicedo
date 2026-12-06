import "./scss/styles.scss";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap";

document.querySelector<HTMLDivElement>("#navbar")!.innerHTML = /*html*/ `
<nav class="navbar navbar-expand-lg bg-primary-grain">
    <div class="container-fluid">
        <a class="navbar-brand text-dark" href="#">
            <img
                src="https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo.svg"
                alt="Logo"
                width="30"
                height="24"
                class="d-inline-block align-text-middle"
            />
            El matancero errante
        </a>
    </div>
</nav>
`;
