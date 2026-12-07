document.querySelector<HTMLDivElement>("#home")!.innerHTML = /*html*/ `
<div class="row">
    <div class="d-none d-md-block col-md-3"></div>

    <div class="col-md-9">
        <div class="row row-cols-1 row-cols-md-3 g-3">
            <div class="col">
                <div class="card border-3 border-info h-100 shadow-sm">
                    <img
                        src="https://1drv.ms/i/c/723dca80298e4061/IQSX2-CgAzdTRqITPe5EBnoFAX6mHMCCOmCjAV8P-59Ea6w"
                        class="card-img-top"
                        alt="Sendero: Corazon del Valle"
                    />
                    <div class="card-body bg-primary">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h5 class="card-title text-dark">Coraz&oacute;n del Valle</h5>
                                <h6 class="card-subtitle mb-2 text-secondary">Sendero</h6>
                            </div>
                            <div>
                                <span class="badge text-bg-info">gratis</span>
                            </div>
                        </div>
                        <p class="card-text">
                            Un hermoso y tranquilo paseo por el
                            coraz&oacute;n del Valle del Yumur&iacute;, ideal
                            para hacer fotograf&iacute;as al
                            amanecer y comenzar el d&iacute;a
                            cargados de energ&iacute;a.
                        </p>
                        <hr />
                        <p class="card-text">
                            <i
                                class="bi bi-bezier2 text-secondary"
                            ></i>
                            <span class="font-monospace text-dark"
                                >~12 km</span
                            >
                            &bull;
                            <i
                                class="bi bi-reception-4 text-secondary"
                            ></i>
                            <span class="font-monospace text-dark"
                                >F&aacute;cil</span
                            >
                            &bull;
                            <i
                                class="bi bi-clock-fill text-secondary"
                            ></i>
                            <span class="font-monospace text-dark"
                                >2'30"</span
                            >
                        </p>

                        <a href="/senderos/corazon-del-valle.html" class="btn btn-secondary">Detalles</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
`;
