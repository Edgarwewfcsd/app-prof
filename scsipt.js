document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const nav = document.querySelector("nav");
    const navList = nav ? nav.querySelector("ul") : null;
    const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];
    const sections = Array.from(document.querySelectorAll("main section"));

    // 1. Marcar enlace activo según la página actual o hash
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("activo");
        }

        // Desplazamiento suave para enlaces internos (#)
        if (href && href.startsWith("#")) {
            link.addEventListener("click", (e) => {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const navHeight = nav ? nav.offsetHeight + 12 : 12;
                    const topPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
                    window.scrollTo({ top: Math.max(0, topPos), behavior: "smooth" });
                    if (navList) {
                        navList.classList.remove("abierto");
                    }
                }
            });
        }
    });

    // 2. Botón de menú móvil responsivo si hay enlaces en <nav>
    if (nav && navList && navLinks.length > 0) {
        const menuBtn = document.createElement("button");
        menuBtn.type = "button";
        menuBtn.className = "btn-menu-movil";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = "☰ Menú";
        nav.insertBefore(menuBtn, navList);

        menuBtn.addEventListener("click", () => {
            const abierto = navList.classList.toggle("abierto");
            menuBtn.setAttribute("aria-expanded", String(abierto));
            menuBtn.innerHTML = abierto ? "✕ Cerrar" : "☰ Menú";
        });
    }

    // 3. Barra de búsqueda rápida arriba de <main>
    const main = document.querySelector("main");
    if (main && sections.length > 0) {
        const searchWrapper = document.createElement("div");
        searchWrapper.className = "barra-busqueda";
        searchWrapper.innerHTML = `
            <label for="buscador-tutorial">Buscar en el tutorial:</label>
            <input
                type="search"
                id="buscador-tutorial"
                placeholder="Ej. Git, SQLite, acelerómetro, JWT, Logcat, FCM..."
                autocomplete="off"
            >
            <button type="button" id="limpiar-busqueda">Limpiar</button>
            <span id="contador-resultados" aria-live="polite"></span>
        `;
        main.insertBefore(searchWrapper, main.firstChild);

        const inputBusqueda = document.getElementById("buscador-tutorial");
        const btnLimpiar = document.getElementById("limpiar-busqueda");
        const contador = document.getElementById("contador-resultados");

        const filtrarSecciones = () => {
            const termino = inputBusqueda.value.trim().toLowerCase();
            let visibles = 0;

            sections.forEach((sec) => {
                const texto = sec.innerText.toLowerCase();
                const coincide = termino === "" || texto.includes(termino);
                sec.style.display = coincide ? "" : "none";
                if (coincide) {
                    visibles++;
                }
            });

            if (termino === "") {
                contador.textContent = "";
            } else {
                contador.textContent = `Coincidencias: ${visibles} de ${sections.length}`;
            }
        };

        inputBusqueda.addEventListener("input", filtrarSecciones);
        btnLimpiar.addEventListener("click", () => {
            inputBusqueda.value = "";
            filtrarSecciones();
            inputBusqueda.focus();
        });
    }

    // 4. Botón flotante para volver arriba
    const btnArriba = document.createElement("button");
    btnArriba.type = "button";
    btnArriba.className = "btn-subir";
    btnArriba.title = "Volver arriba";
    btnArriba.textContent = "↑ Arriba";
    body.appendChild(btnArriba);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 280) {
            btnArriba.classList.add("visible");
        } else {
            btnArriba.classList.remove("visible");
        }
    });

    btnArriba.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    console.log("script.js cargado correctamente para:", currentPage);
});