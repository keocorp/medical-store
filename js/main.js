/* ==========================================================================
   MEDICAL HEALTHCARE - Lógica del sitio
   Requiere cargar antes:  js/productos-data.js (en todas las páginas)
   ========================================================================== */

/* Selección para cotización: id del equipo → cantidad. Se guarda en el
   navegador para que no se pierda al pasar de una página a otra. */
const CLAVE_COTIZACION = "mh-cotizacion";
const seleccionCotizacion = new Map();
try {
    const guardada = JSON.parse(localStorage.getItem(CLAVE_COTIZACION) || "[]");
    if (Array.isArray(guardada)) {
        guardada.forEach(([id, cantidad]) => {
            if (typeof id === "string") seleccionCotizacion.set(id, Math.min(99, Math.max(1, Number(cantidad) || 1)));
        });
    }
} catch { /* sin almacenamiento disponible: la lista vive solo en esta página */ }
function guardarCotizacion() {
    try { localStorage.setItem(CLAVE_COTIZACION, JSON.stringify([...seleccionCotizacion])); } catch { /* ignorar */ }
}
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const WHATSAPP_NUMERO = "51942736112";

/* --------------------------------------------------------------------------
   Utilidades
   -------------------------------------------------------------------------- */
function enlaceWhatsApp(mensaje) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

/* Íconos SVG en línea para los botones del detalle (antes Font Awesome). */
function iconoBoton(tipo) {
    const trazos = {
        pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
        externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
        whatsapp: '<path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.4-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.2 2.7 3.6 6.1 6.4 6.4l1-1.3-1.8-1-1 .8a5 5 0 0 1-2.5-2.5l.8-1-1-1.8Z"/>'
    };
    return `<svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazos[tipo]}</svg>`;
}

function buscarProducto(id) {
    return PRODUCTOS.find((p) => p.id === id);
}

/* --------------------------------------------------------------------------
   Menú "Productos": se genera desde CATEGORIAS (js/productos-data.js),
   así una categoría nueva aparece sola en el menú de todas las páginas.
   -------------------------------------------------------------------------- */
function iconoCategoria(clave) {
    const trazos = {
        all: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        anestesia: '<rect x="4" y="3" width="12" height="10" rx="2"/><path d="M7 8h2l1-2 2 4 1-2h1M10 13v6M5 21v-2h12v2M16 7h3v9h-3"/>',
        monitorizacion: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M5 11h3l2-4 3 8 2-4h4M9 21h6"/>',
        laboratorio: '<path d="M9 3h6M10 3v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
        refrigeracion: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 9h14M8 5v1M8 12v4"/>',
        calentadores: '<path d="M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Z M9 15a3 3 0 0 0 3 3"/>',
        esterilizadores: '<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="10" cy="12" r="4"/><path d="M18 9v1M18 14v1M5 19v2M19 19v2"/>',
        'instrumental-quirurgico': '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 15.7 16 3M16 15.7 8 3"/>',
        'tecnologia-informacion': '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M6 10h3l2-3 3 6 2-3h2"/>',
        psicomotricidad: '<rect x="3" y="14" width="7" height="7" rx="1"/><path d="M10 21h11v-4c0-2-2-3-4-3h-7"/><circle cx="16" cy="6" r="3"/>',
        'evaluacion-psicologica': '<path d="M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
        'desarrollo-infantil': '<rect x="3" y="14" width="6" height="6" rx="1"/><rect x="9" y="8" width="6" height="6" rx="1"/><circle cx="18" cy="17" r="3"/><path d="M12 2v3M10 4h4"/>'
    };
    return `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazos[clave] || trazos.all}</svg>`;
}


/* Íconos de categoría en "Nuestras líneas" (inicio), tomados del mismo set. */
document.querySelectorAll(".line-grid > a").forEach((a) => {
    const ruta = new URL(a.href).pathname;
    const clave = a.hash.slice(1) || Object.keys(PAGINAS_LINEA).find((k) => PAGINAS_LINEA[k] === ruta);
    if (CATEGORIAS[clave] || ruta === "/productos.html") a.insertAdjacentHTML("afterbegin", `<i class="line-icon">${iconoCategoria(clave)}</i>`);
});
document.querySelectorAll(".dropdown-content").forEach((menu) => {
    menu.innerHTML = `<a href="/productos.html">${iconoCategoria("all")}<span>Todos los productos</span></a>` + Object.entries(CATEGORIAS)
        .map(([clave, nombre]) => `<a href="${urlLinea(clave)}">${iconoCategoria(clave)}<span>${nombre}</span></a>`)
        .join("");
});

/* Menú accesible con ratón, teclado y pantalla táctil. */
document.querySelectorAll('.dropdown').forEach((dropdown) => {
    const button = dropdown.querySelector('.dropbtn');
    const menu = dropdown.querySelector('.dropdown-content');
    let closeTimer;
    const hoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    /* El menú queda en la página y se muestra con una transición (clase is-open)
       en lugar de aparecer de golpe; visibility lo saca del teclado al cerrarse. */
    menu.hidden = false;
    menu.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));
    const estaAbierto = () => menu.classList.contains('is-open');
    const positionMenu = () => {
        menu.style.removeProperty('--menu-offset');
        if (window.innerWidth > 768 && estaAbierto()) {
            const bounds = menu.getBoundingClientRect();
            const overflow = Math.max(0, bounds.right - document.documentElement.clientWidth + 16);
            menu.style.setProperty('--menu-offset', `${-overflow}px`);
        }
    };
    window.addEventListener('resize', positionMenu);
    const setOpen = (open) => {
        clearTimeout(closeTimer);
        button.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('is-open', open);
        dropdown.classList.toggle('is-open', open);
        if (open) positionMenu();
    };
    // El ratón abre el menú; el toque y el teclado conservan el clic.
    dropdown.addEventListener('pointerenter', (event) => {
        if (hoverPointer.matches && event.pointerType === 'mouse') setOpen(true);
    });
    dropdown.addEventListener('pointerleave', (event) => {
        if (hoverPointer.matches && event.pointerType === 'mouse') {
            closeTimer = setTimeout(() => {
                if (!dropdown.contains(document.activeElement)) setOpen(false);
            }, 180);
        }
    });
    button.addEventListener('click', (event) => {
        const mouseClick = hoverPointer.matches && event.pointerType === 'mouse';
        setOpen(mouseClick ? true : !estaAbierto());
    });
    dropdown.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && estaAbierto()) {
            setOpen(false);
            button.focus();
        }
    });
    dropdown.addEventListener('focusout', (event) => {
        if (!dropdown.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target) || event.target.closest('.dropdown-content a')) setOpen(false);
    });
});

/* --------------------------------------------------------------------------
   Cards de producto
   -------------------------------------------------------------------------- */
/* Tarjeta: la foto encabeza, luego qué es el equipo, su marca y el dato para
   comparar. Toda la tarjeta lleva a la página del equipo; "Ver detalles"
   abre el resumen rápido y el botón "+" lo suma a la cotización. */
const ICONO_MAS = '<svg class="qt-mas" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>';
const ICONO_OK = '<svg class="qt-ok" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
function crearCard(p) {
    const elegido = seleccionCotizacion.has(p.id);
    const marca = MOSTRAR_MARCA ? `${p.marca} ${p.modelo}` : p.modelo;
    const insignia = p.enPromocion ? `<p class="product-badge badge-promo">En promoción</p>` : p.nuevo ? `<p class="product-badge badge-new">Nuevo</p>` : "";
    return `
        <article class="equipo-card" data-category="${p.categoria}">
            <div class="equipo-card-media">${insignia}<img src="${p.imagen}" alt="${p.nombre} ${p.marca} ${p.modelo}" loading="lazy"></div>
            <div class="equipo-card-body">
                <p class="equipo-card-cat">${iconoCategoria(p.categoria)}<span>${CATEGORIAS[p.categoria]}</span></p>
                <h3><a class="equipo-card-link" href="${urlEquipo(p)}">${p.nombre}</a></h3>
                <p class="equipo-card-marca">${marca}</p>
                ${p.datoClave ? `<p class="card-dato">${p.datoClave}</p>` : ""}
                ${p.notaImagen ? `<p class="equipo-card-nota">${p.notaImagen}</p>` : ""}
            </div>
            <div class="equipo-card-acciones">
                <button class="btn equipo-card-detalles" type="button" data-producto="${p.id}">Ver detalles</button>
                <button class="quote-toggle quote-toggle--card" type="button" data-cotizar="${p.id}" aria-pressed="${elegido}" aria-label="${elegido ? "Quitar de la cotización" : "Añadir a la cotización"}: ${p.modelo}" title="${elegido ? "Quitar de la cotización" : "Añadir a la cotización"}">${ICONO_MAS}${ICONO_OK}<span>${elegido ? "Añadido" : "Cotizar"}</span></button>
            </div>
        </article>
    `;
}

function mostrarProductos(contenedor, lista) {
    contenedor.innerHTML = lista.map(crearCard).join("");
    contenedor.classList.add("cargado");
}

/* Al cambiar de filtro, las tarjetas nuevas entran escalonadas en vez de
   aparecer de golpe. Solo las que se ven; sin movimiento si se pidió reducirlo. */
function animarEntradaTarjetas(contenedor) {
    if (!contenedor.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    contenedor.querySelectorAll('.equipo-card').forEach((card) => {
        if (card.getBoundingClientRect().top > window.innerHeight) return;
        card.animate([
            { opacity: 0, transform: 'translateY(12px) scale(.985)' },
            { opacity: 1, transform: 'none' }
        ], { duration: 420, delay: Math.min(i++, 8) * 45, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' });
    });
}

/* --------------------------------------------------------------------------
   Modal de detalles
   -------------------------------------------------------------------------- */
const modal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");

function crearModalHTML(p) {
    const specs = p.specs
        .map(([nombre, valor]) => `<tr><th>${nombre}</th><td>${valor}</td></tr>`)
        .join("");
    const caracteristicas = p.caracteristicas.map((c) => `<li>${c}</li>`).join("");
    const mensaje = `Hola, quiero cotizar el ${p.nombre} ${p.marca} ${p.modelo}`;

    return `
        <div class="product-detail-layout"><div class="product-detail-info">
        <p class="modal-marca">${MOSTRAR_MARCA ? p.marca + " · " : ""}${CATEGORIAS[p.categoria]}</p>
        <h2 id="product-title">${p.nombre}</h2>
        <p class="modal-modelo">${p.modeloDetalle || "Modelo " + p.modelo}</p>
        <a class="btn modal-page-link" href="${urlEquipo(p)}">Ver la página completa del equipo</a>

        ${p.notaImagen ? `<p class="product-image-note">${p.notaImagen}</p>` : ""}<p class="modal-resumen">${p.resumen}</p>

        <h3>${p.tituloSpecs || "Especificaciones técnicas"}</h3>
        <table class="spec-table"><tbody>${specs}</tbody></table>

        <h3>Características</h3>
        <ul class="feature-list">${caracteristicas}</ul>

        <div class="btn-center">
            <a href="${enlaceWhatsApp(mensaje)}" target="_blank" rel="noopener" class="btn primary modal-wa">
                ${iconoBoton("whatsapp")} Cotizar por WhatsApp
            </a>
            ${p.ficha ? `<a href="${p.ficha}" target="_blank" rel="noopener" class="btn">
                ${iconoBoton(p.ficha.endsWith(".pdf") ? "pdf" : "externo")} ${p.etiquetaFicha || "Ver ficha técnica (PDF)"}
            </a>` : ""}
            ${p.catalogo ? `<a href="${p.catalogo}" target="_blank" rel="noopener" class="btn">${iconoBoton("pdf")} ${p.etiquetaCatalogo || "Catálogo AX-400/AX-500 (PDF)"}</a>` : ""}
        </div>
        <button class="quote-toggle quote-toggle--link" type="button" data-cotizar="${p.id}" aria-pressed="${seleccionCotizacion.has(p.id)}">${seleccionCotizacion.has(p.id) ? "En tu lista de cotización · Quitar" : "Añadir a mi lista para cotizar varios equipos"}</button>
        </div><div class="product-detail-photo">${p.enPromocion ? `<p class="promo-stock product-badge badge-promo">En promoción</p>` : p.nuevo ? `<p class="product-badge badge-new">Nuevo</p>` : ""}<button type="button" class="image-zoom" data-ampliar="${p.id}" aria-label="Ampliar foto de ${p.modelo}"><img class="modal-img" src="${p.imagen}" alt="${p.nombre} ${p.marca} ${p.modelo}"><span>Ampliar foto</span></button></div></div>
    `;
}

function abrirModal(id) {
    const producto = buscarProducto(id);
    if (!producto || !modal) return;

    modalBody.innerHTML = crearModalHTML(producto);
    modal.showModal();
    modal.querySelector(".modal-content").scrollTop = 0;
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    if (!modal || !modal.open) return;
    modal.close();
    document.body.style.overflow = "";
}

if (modal) {
    modal.addEventListener('close', () => { document.body.style.overflow = ''; });
}

/* Un solo listener para todos los botones "Ver detalles" (presentes y futuros) */
document.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-producto]");
    if (boton) abrirModal(boton.dataset.producto);

    if (e.target === modal || e.target.closest(".close")) cerrarModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.getElementById("foto-ampliada")?.open) cerrarModal();
});

/* --------------------------------------------------------------------------
   Página de inicio: productos destacados
   -------------------------------------------------------------------------- */
const contenedorDestacados = document.getElementById("productos-destacados");

if (contenedorDestacados) {
    const destacados = DESTACADOS.map(buscarProducto).filter(Boolean);
    mostrarProductos(contenedorDestacados, destacados);
}

/* --------------------------------------------------------------------------
   Página de productos: catálogo + filtros por categoría
   -------------------------------------------------------------------------- */
const contenedorCatalogo = document.getElementById("catalogo");
const contenedorFiltros = document.getElementById("filtros");

const buscadorEquipos = document.getElementById("buscar-equipo");
let categoriaActual = "all";
const normalizarBusqueda = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function aplicarFiltro(categoria) {
    categoriaActual = categoria;
    const palabras = normalizarBusqueda(buscadorEquipos?.value || "").split(/\s+/).filter(Boolean);
    const lista = PRODUCTOS.filter((p) => {
        const texto = normalizarBusqueda([p.nombre, p.marca, p.modelo, CATEGORIAS[p.categoria], p.datoClave, p.modeloDetalle, ...(p.alias || [])].join(" "));
        return (categoria === "all" || p.categoria === categoria) && palabras.every((palabra) => texto.includes(palabra));
    });
    mostrarProductos(contenedorCatalogo, lista);
    const estado = document.getElementById("resultados-busqueda");
    if (estado) estado.textContent = `${plural(lista.length, "producto encontrado", "productos encontrados")}${categoria !== "all" ? " en " + CATEGORIAS[categoria] : ""}`;
    const vacio = document.getElementById("sin-resultados");
    if (vacio) {
        vacio.hidden = lista.length !== 0;
        const pedido = document.getElementById("pedir-equipo");
        const buscado = (buscadorEquipos?.value || "").trim();
        if (pedido) {
            pedido.hidden = !buscado;
            pedido.href = enlaceWhatsApp(`Hola, busco este equipo y no lo encontré en su catálogo: ${buscado}. ¿Podrían ayudarme a conseguirlo?`);
        }
    }
    contenedorFiltros.querySelectorAll(".filtro-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === categoria);
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === categoria));
    });
    const activo = contenedorFiltros.querySelector(".filtro-btn.active");
    if (activo && contenedorFiltros.scrollWidth > contenedorFiltros.clientWidth) {
        contenedorFiltros.scrollLeft = activo.offsetLeft - contenedorFiltros.offsetLeft - 16;
    }
}

if (contenedorCatalogo && contenedorFiltros) {
    const botonBorrar = document.getElementById("limpiar-busqueda");
    const actualizarBorrar = () => { if (botonBorrar) botonBorrar.hidden = !buscadorEquipos.value; };
    buscadorEquipos?.addEventListener("input", () => { actualizarBorrar(); aplicarFiltro(categoriaActual); });
    botonBorrar?.addEventListener("click", () => {
        buscadorEquipos.value = "";
        actualizarBorrar();
        aplicarFiltro(categoriaActual);
        buscadorEquipos.focus();
    });
    document.getElementById("restablecer-catalogo")?.addEventListener("click", () => {
        buscadorEquipos.value = ""; actualizarBorrar();
        aplicarFiltro("all");
        history.replaceState(null, "", location.pathname);
        buscadorEquipos.focus();
    });
    /* Botones generados desde CATEGORIAS */
    const botones = [["all", "Todos"], ...Object.entries(CATEGORIAS)]
        .map(([clave, nombre]) => `<button class="filtro-btn" type="button" data-filter="${clave}">${iconoCategoria(clave)}<span>${nombre}</span></button>`)
        .join("");
    contenedorFiltros.innerHTML = botones;

    contenedorFiltros.addEventListener("click", (e) => {
        const btn = e.target.closest(".filtro-btn");
        if (!btn) return;

        aplicarFiltro(btn.dataset.filter);
        animarEntradaTarjetas(contenedorCatalogo);
        /* Mantiene la URL sincronizada para que el menú "Productos" siempre funcione */
        const hash = btn.dataset.filter === "all" ? "" : `#${btn.dataset.filter}`;
        history.replaceState(null, "", window.location.pathname + window.location.search + hash);
    });

    /* Filtro inicial según el menú (productos.html#calentadores); también
       reacciona si se cambia el enlace estando ya en la página. */
    const filtroDesdeURL = () => {
        const hash = window.location.hash.replace("#", "");
        aplicarFiltro(Object.hasOwn(CATEGORIAS, hash) ? hash : "all");
    };
    /* Búsqueda que llega desde el buscador del encabezado (?q=…). */
    const buscadoEnURL = new URLSearchParams(window.location.search).get("q");
    if (buscadoEnURL && buscadorEquipos) { buscadorEquipos.value = buscadoEnURL.slice(0, 80); actualizarBorrar(); }
    filtroDesdeURL();
    window.addEventListener("hashchange", filtroDesdeURL);
}

/* --------------------------------------------------------------------------
   Contadores animados (sección de estadísticas)
   -------------------------------------------------------------------------- */
function animarContador(elemento) {
    const meta = Number(elemento.dataset.target);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elemento.textContent = meta;
        return;
    }
    const duracion = 2000;
    const paso = 20;
    const incremento = meta / (duracion / paso);
    let actual = 0;

    const timer = setInterval(() => {
        actual += incremento;
        if (actual >= meta) {
            elemento.textContent = meta;
            clearInterval(timer);
        } else {
            elemento.textContent = Math.ceil(actual);
        }
    }, paso);
}

const contadores = document.querySelectorAll(".counter");

if (contadores.length) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                animarContador(entrada.target);
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.3 });

    contadores.forEach((c) => observador.observe(c));
}

/* Apariciones suaves sin ocultar contenido si JavaScript no está disponible. */
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !movimientoReducido.matches) {
    const apariciones = new IntersectionObserver((entradas) => {
        entradas.forEach(({isIntersecting, target}) => {
            if (!isIntersecting) return;
            if (movimientoReducido.matches) { apariciones.unobserve(target); return; }
            /* Rejillas: cada elemento entra escalonado. Nunca parte invisible. */
            const hijos = target.matches('.line-grid, .compromisos-grid') ? [...target.children] : [target];
            hijos.forEach((el, i) => el.animate([
                {opacity: .35, transform: 'translateY(22px)'},
                {opacity: 1, transform: 'translateY(0)'}
            ], {duration: 640, delay: Math.min(i, 8) * 70, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards'}));
            apariciones.unobserve(target);
        });
    }, {threshold: .08});
    document.querySelectorAll('.section-heading, .line-grid, .digital-grid, .faq-layout, .vm-card, .compromisos-grid, .contact-grid').forEach(el => apariciones.observe(el));
    movimientoReducido.addEventListener('change', ({matches}) => {
        if (matches) document.getAnimations().forEach(animation => animation.cancel());
    });
}

/* Visor de fotos y selección para cotización; nunca envía automáticamente. */
const visorFoto = document.createElement('dialog');
visorFoto.id = 'foto-ampliada';
visorFoto.setAttribute('aria-label', 'Foto ampliada del equipo');
visorFoto.innerHTML = '<button type="button" class="btn" data-cerrar-foto>Cerrar foto</button><img alt=""><p></p>';
document.body.append(visorFoto);
let focoFoto;
visorFoto.addEventListener('close', () => {
    document.body.style.overflow = modal?.open ? 'hidden' : '';
    focoFoto?.focus();
});
const resumenCotizacion = document.createElement('section');
resumenCotizacion.className = 'quote-summary';
resumenCotizacion.id = 'tu-cotizacion';
const accesoCotizacion = document.createElement('a');
accesoCotizacion.className = 'quote-access btn';
accesoCotizacion.href = '#tu-cotizacion';
accesoCotizacion.addEventListener('click', e => {
    e.preventDefault();
    /* En Contacto la lista ya está dentro del formulario: lleva allí. */
    const enFormulario = document.getElementById('cotizacion-formulario');
    if (enFormulario) { enFormulario.scrollIntoView({block:'center'}); return; }
    resumenCotizacion.scrollIntoView({behavior:'auto'});
    resumenCotizacion.querySelector('a').focus({preventScroll:true});
});
accesoCotizacion.hidden = true;
document.body.append(accesoCotizacion);
resumenCotizacion.setAttribute('aria-label', 'Tu cotización');
resumenCotizacion.hidden = true;
resumenCotizacion.innerHTML = '<div class="container"><h2>Tu cotización</h2><p role="status" aria-live="polite" class="quote-count"></p><ul></ul><div class="quote-actions"><a class="btn primary" target="_blank" rel="noopener">Consultar por WhatsApp</a><a class="btn quote-form-link" href="/contacto.html#cotizacion-formulario">Enviar por formulario</a><button type="button" class="quote-clear" data-vaciar>Vaciar selección</button></div><p class="quote-hint">Se abrirá WhatsApp con tu lista y las cantidades. Revisa el mensaje antes de enviarlo.</p></div>';
(document.querySelector('main') || document.body).append(resumenCotizacion);
const avisoVaciado = document.createElement('div');
avisoVaciado.className = 'quote-undo';
avisoVaciado.setAttribute('role', 'status');
avisoVaciado.hidden = true;
avisoVaciado.innerHTML = '<span>Vaciaste tu selección.</span><button type="button" data-deshacer>Deshacer</button>';
document.body.append(avisoVaciado);
let copiaVaciada = null;
let temporizadorVaciado;

/* Texto de la lista para WhatsApp y para el formulario de contacto. */
function textoCotizacion(productos) {
    return productos.map((p, i) => `${i + 1}. ${p.nombre} — ${p.marca} ${p.modelo} (cantidad: ${seleccionCotizacion.get(p.id)})`).join('\n');
}
function actualizarCotizacion() {
    const productos = [...seleccionCotizacion.keys()].map(buscarProducto).filter(Boolean);
    const unidades = productos.reduce((total, p) => total + seleccionCotizacion.get(p.id), 0);
    resumenCotizacion.hidden = productos.length === 0 || !!document.getElementById('cotizacion-formulario');
    accesoCotizacion.hidden = productos.length === 0;
    document.body.classList.toggle('hay-cotizacion', productos.length > 0);
    accesoCotizacion.textContent = `Ver cotización (${productos.length})`;
    resumenCotizacion.querySelector('.quote-count').textContent = `${plural(productos.length, 'equipo seleccionado', 'equipos seleccionados')} · ${plural(unidades, 'unidad', 'unidades')}`;
    resumenCotizacion.querySelector('ul').innerHTML = productos.map(p => {
        const n = seleccionCotizacion.get(p.id);
        return `<li><span>${p.nombre} · ${p.marca} ${p.modelo}</span><span class="quote-qty" role="group" aria-label="Cantidad de ${p.modelo}"><button type="button" data-cantidad="-1" data-id="${p.id}" aria-label="Quitar una unidad de ${p.modelo}"${n <= 1 ? ' disabled' : ''}>−</button><output aria-live="polite">${n}</output><button type="button" data-cantidad="1" data-id="${p.id}" aria-label="Agregar una unidad de ${p.modelo}"${n >= 99 ? ' disabled' : ''}>+</button></span><button type="button" class="quote-remove" data-cotizar="${p.id}" aria-label="Quitar ${p.modelo} de la cotización">Quitar</button></li>`;
    }).join('');
    resumenCotizacion.querySelector('a').href = enlaceWhatsApp('Hola, quisiera una cotización de estos equipos:\n' + textoCotizacion(productos) + '\nPor favor, indíquenme disponibilidad y condiciones de entrega.');
    resumenCotizacion.querySelector('.quote-form-link').hidden = !!document.getElementById('cotizacion-formulario');
    document.querySelectorAll('.quote-toggle').forEach(b => {
        const elegido = seleccionCotizacion.has(b.dataset.cotizar);
        b.setAttribute('aria-pressed', String(elegido));
        if (b.classList.contains('quote-toggle--card')) {
            const p = buscarProducto(b.dataset.cotizar);
            const accion = elegido ? 'Quitar de la cotización' : 'Añadir a la cotización';
            b.setAttribute('aria-label', `${accion}: ${p ? p.modelo : ''}`);
            b.title = accion;
            b.querySelector('span').textContent = elegido ? 'Añadido' : 'Cotizar';
        } else if (b.classList.contains('quote-toggle--link')) {
            b.textContent = elegido ? 'En tu lista de cotización · Quitar' : 'Añadir a mi lista para cotizar varios equipos';
        } else {
            b.textContent = elegido ? 'Quitar de cotización' : 'Añadir a cotización';
        }
    });
    /* Formulario de contacto: muestra y envía la lista elegida. */
    const bloqueFormulario = document.getElementById('cotizacion-formulario');
    if (bloqueFormulario) {
        bloqueFormulario.hidden = productos.length === 0;
        bloqueFormulario.querySelector('ul').innerHTML = productos.map(p => `<li>${p.nombre} · ${p.marca} ${p.modelo} <b>× ${seleccionCotizacion.get(p.id)}</b></li>`).join('');
        bloqueFormulario.querySelector('input[type="hidden"]').value = textoCotizacion(productos);
    }
    guardarCotizacion();
}
actualizarCotizacion();
/* Otra pestaña cambió la lista: mantenerla igual aquí. */
window.addEventListener('storage', e => {
    if (e.key !== CLAVE_COTIZACION) return;
    seleccionCotizacion.clear();
    try { (JSON.parse(e.newValue || '[]') || []).forEach(([id, n]) => seleccionCotizacion.set(id, n)); } catch { /* ignorar */ }
    actualizarCotizacion();
});
document.addEventListener('click', e => {
    const ampliar = e.target.closest('[data-ampliar]');
    if (ampliar) {
        const p = buscarProducto(ampliar.dataset.ampliar);
        focoFoto = ampliar;
        visorFoto.querySelector('img').src = p.imagen;
        visorFoto.querySelector('img').alt = `${p.nombre} ${p.marca} ${p.modelo}`;
        visorFoto.querySelector('p').textContent = `${p.nombre} · ${p.marca} ${p.modelo}${p.notaImagen ? " — " + p.notaImagen : ""}`;
        visorFoto.showModal();
        document.body.style.overflow = 'hidden';
    }
    if (e.target === visorFoto || e.target.closest('[data-cerrar-foto]')) visorFoto.close();
    const elegir = e.target.closest('[data-cotizar]');
    if (elegir) {
        const id = elegir.dataset.cotizar;
        if (!buscarProducto(id)) return;
        const agregado = !seleccionCotizacion.has(id);
        agregado ? seleccionCotizacion.set(id, 1) : seleccionCotizacion.delete(id);
        actualizarCotizacion();
        if (agregado) {
            /* Confirmación visual: rebote del botón y salto del acceso flotante. */
            const reiniciar = (el, clase) => { el.classList.remove(clase); void el.offsetWidth; el.classList.add(clase); };
            if (elegir.classList.contains('quote-toggle')) reiniciar(elegir, 'acaba-de-entrar');
            reiniciar(accesoCotizacion, 'salta');
        }
    }
    const cantidad = e.target.closest('[data-cantidad]');
    if (cantidad && seleccionCotizacion.has(cantidad.dataset.id)) {
        const id = cantidad.dataset.id;
        seleccionCotizacion.set(id, Math.min(99, Math.max(1, seleccionCotizacion.get(id) + Number(cantidad.dataset.cantidad))));
        actualizarCotizacion();
        resumenCotizacion.querySelector(`[data-cantidad="${cantidad.dataset.cantidad}"][data-id="${id}"]:not([disabled])`)?.focus();
    }
    if (e.target.closest('[data-vaciar]')) {
        copiaVaciada = [...seleccionCotizacion];
        seleccionCotizacion.clear();
        actualizarCotizacion();
        avisoVaciado.hidden = false;
        clearTimeout(temporizadorVaciado);
        temporizadorVaciado = setTimeout(() => { avisoVaciado.hidden = true; copiaVaciada = null; }, 7000);
    }
    if (e.target.closest('[data-deshacer]') && copiaVaciada) {
        copiaVaciada.forEach(([id, n]) => seleccionCotizacion.set(id, n));
        copiaVaciada = null;
        avisoVaciado.hidden = true;
        actualizarCotizacion();
    }
});
/* --------------------------------------------------------------------------
   Botón flotante de WhatsApp: en móvil se oculta al bajar y vuelve al subir,
   para que no tape botones ni fotos mientras se lee.
   -------------------------------------------------------------------------- */
(function () {
    const flotante = document.querySelector('.whatsapp-float');
    if (!flotante) return;
    const movil = window.matchMedia('(max-width: 768px)');
    let ultimoY = window.scrollY;
    let pendiente = false;
    function revisar() {
        pendiente = false;
        const y = window.scrollY;
        const finDePagina = window.innerHeight + y >= document.documentElement.scrollHeight - 8;
        const bajando = y > ultimoY + 4;
        const subiendo = y < ultimoY - 4;
        if (!movil.matches || y < 120 || subiendo) flotante.classList.remove('is-hidden');
        else if (bajando || finDePagina) flotante.classList.add('is-hidden');
        if (bajando || subiendo) ultimoY = y;
    }
    window.addEventListener('scroll', () => {
        if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); }
    }, { passive: true });
    movil.addEventListener('change', revisar);
})();

/* --------------------------------------------------------------------------
   Formulario de contacto: se envía sin salir de la página y muestra un
   mensaje de confirmación. Sin JavaScript sigue funcionando como antes.
   -------------------------------------------------------------------------- */
(function () {
    const form = document.querySelector('form[action*="formspree.io"]');
    if (!form || !window.fetch) return;
    const boton = form.querySelector('[type="submit"]');
    const estado = document.createElement("p");
    estado.className = "form-status";
    estado.setAttribute("role", "status");
    estado.setAttribute("aria-live", "polite");
    form.append(estado);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const textoBoton = boton.textContent;
        boton.disabled = true;
        boton.textContent = "Enviando…";
        estado.textContent = "";
        estado.className = "form-status";
        try {
            const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
            if (!r.ok) throw new Error(String(r.status));
            medirEvento("generate_lead", { linea: "general", equipos: form.querySelector('[name="equipos_cotizacion"]')?.value ? "si" : "no", plazo: form.querySelector("#plazo")?.value || "" });
            const nombre = (form.querySelector("#nombre")?.value || "").trim().split(/\s+/)[0];
            const gracias = document.createElement("div");
            gracias.className = "form-thanks";
            gracias.setAttribute("role", "status");
            gracias.tabIndex = -1;
            gracias.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22"/><path d="m15 25 6 6 12-13"/></svg><h2></h2><p>Recibimos tu mensaje. Nuestro equipo te responderá a tu correo en menos de 24 horas hábiles.</p><button type="button" class="btn">Enviar otro mensaje</button>`;
            gracias.querySelector("h2").textContent = nombre ? `¡Gracias, ${nombre}!` : "¡Gracias!";
            gracias.querySelector("button").addEventListener("click", () => {
                form.reset();
                gracias.replaceWith(form);
                form.querySelector("input")?.focus();
            });
            form.replaceWith(gracias);
            gracias.focus();
        } catch {
            estado.className = "form-status is-error";
            estado.textContent = "No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos a ventas2@medicalhealthcare.com.pe.";
        } finally {
            boton.disabled = false;
            boton.textContent = textoBoton;
        }
    });
})();

/* Cabecera: logo algo más chico y sombra más marcada al bajar. */
(function () {
    const cabecera = document.querySelector('header');
    if (!cabecera) return;
    let pendiente = false;
    const revisar = () => { cabecera.classList.toggle('con-scroll', window.scrollY > 24); pendiente = false; };
    window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); } }, { passive: true });
    revisar();
})();

/* Línea de pulso del inicio: se dibuja cuando entra en pantalla. */
document.documentElement.classList.add("js");
(function () {
    const linea = document.querySelector(".pulse-line");
    if (!linea) return;
    if (!("IntersectionObserver" in window)) { linea.classList.add("is-visible"); return; }
    const io = new IntersectionObserver((entradas) => {
        if (entradas.some((e) => e.isIntersecting)) { linea.classList.add("is-visible"); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(linea);
})();

/* --------------------------------------------------------------------------
   Medición (Google Analytics 4). Inactiva mientras GA4_ID esté vacío.
   Para activarla: poner el ID de medición (G-XXXXXXXXXX) y actualizar la
   política de privacidad (sección de cookies y analítica).
   Eventos: whatsapp_click (con linea y modelo, de los atributos data-mh-*),
   clic_telefono, clic_correo y generate_lead (solo si el servidor aceptó el formulario).
   -------------------------------------------------------------------------- */
const GA4_ID = "";
(function () {
    if (!GA4_ID) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.append(s);

    document.addEventListener("click", (e) => {
        const a = e.target.closest("a[href]");
        if (!a) return;
        const href = a.getAttribute("href");
        const evento = /wa\.me|whatsapp/.test(href) ? "whatsapp_click" : href.startsWith("tel:") ? "clic_telefono" : href.startsWith("mailto:") ? "clic_correo" : null;
        if (!evento) return;
        const datos = { ubicacion: location.pathname, linea: a.dataset.mhLinea || "general" };
        if (a.dataset.mhModelo) datos.modelo = a.dataset.mhModelo;
        window.gtag("event", evento, datos);
    });
})();
function medirEvento(nombre, datos) {
    if (GA4_ID && window.gtag) window.gtag("event", nombre, datos || {});
}
