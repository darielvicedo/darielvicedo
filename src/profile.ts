document.querySelector<HTMLDivElement>("#app-profile")!.innerHTML = /*html*/ `
    <div class="card bg-dark border-0">
        <div class="card-body p-0">
            <div
                class="bg-danger text-center mb-5"
                style="height: 100px"
            >
                <img
                    src="https://avatars.githubusercontent.com/u/11886192?v=4&size=96"
                    class="rounded-circle"
                />
            </div>
            <h3 class="text-center text-light mb-0">
                Dariel Vicedo
            </h3>
            <p class="text-center">
                <a href="mailto:daarielvicedo@gmail.com" class="link-primary link-underline link-underline-opacity-0">
                    darielvicedo@gmail.com
                </a>
            </p>
            <p
                class="card-text text-center text-light p-1 mb-0"
            >
                Padre, aventurero, estoico y minimalista.
                Ingeniero de software. Vivir con propósito.
                Cubano.
            </p>
            <hr class="border-light" />
            <div class="d-flex justify-content-center align-items-center flex-wrap mb-2">
                <strong class="text-bg-primary p-1 m-1">servicios</strong>
                <span class="text-bg-secondary p-1 m-1">excursiones</span>
                <span class="text-bg-secondary p-1 m-1">senderos</span>
                <span class="text-bg-secondary p-1 m-1">acampadas</span>
                <span class="text-bg-secondary p-1 m-1">desarrollo web</span>
                <span class="text-bg-secondary p-1 m-1">marketing</span>
            </div>
            <p class="card-text text-center">
                <a
                    href="https://t.me/darielvicedo"
                    class="btn btn-sm btn-light"
                    target="_blank"
                >
                    <i class="bi bi-telegram"></i>
                    ¿Hablamos?
                </a>
            </p>
            <hr class="border-light" />
            <ul class="list-unstyled px-3 text-light mb-0">
                <li class="mb-2">
                    <i class="bi bi-facebook"></i>
                    <a
                        href="https://www.facebook.com/elmatanceroerrante"
                        class="link-light link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        El Matancero Errante
                    </a>
                </li>
                <li class="mb-2">
                    <i class="bi bi-instagram"></i>
                    <a
                        href="https://www.instagram.com/minimalista_cubano/"
                        class="link-light link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        minimalista_cubano
                    </a>
                </li>
                <li class="mb-2">
                    <i class="bi bi-linkedin"></i>
                    <a
                        href="https://www.linkedin.com/in/darielvicedo/"
                        class="link-light link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        Dariel Vicedo
                    </a>
                </li>
                <li class="mb-2">
                    <i class="bi bi-github"></i>
                    <a
                        href="https://github.com/darielvicedo"
                        class="link-light link-underline link-underline-opacity-0"
                        target="_blank"
                    >
                        Dariel Vicedo
                    </a>
                </li>
            </ul>
        </div>
    </div>
    `;
