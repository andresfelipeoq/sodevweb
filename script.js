"use strict";
/* Sodevweb | Funcionalidades del sitio (JavaScript vanilla, sin dependencias) */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* ---------- Datos oficiales ---------- */
const CORREO = "sodevweb26@gmail.com", WA = "573015521297", B = "https://andresfelipeoq.github.io/";
const CATS = {
  software:{n:"Software, programación y tecnología", c:"Software y tecnología", i:"i-code"},
  web:{n:"Desarrollo web", c:"Desarrollo web", i:"i-web"},
  movil:{n:"Desarrollo móvil", c:"Desarrollo móvil", i:"i-phone"},
  datos:{n:"Datos e inteligencia artificial", c:"Datos e IA", i:"i-data"},
  videojuegos:{n:"Desarrollo de videojuegos", c:"Videojuegos", i:"i-game"}
};
const CURSOS = [
["software","Arquitectura y Gestión del Software","Arquitectura-y-Gestion-del-Software/"],
["software","Ingeniería de Software 2027","Ingenieria-software-2027/"],
["software","Ingeniería de Software 2028","Ingenieria-software-2028/"],
["software","Programación y Desarrollo","Programacion-y-Desarrollo/"],
["software","Programación Creativa","Programacion-Creativa/"],
["software","Fundamentos de Redes","Fundamentos-de-Redes/"],
["software","Infraestructura y Redes","Infraestructura-y-Redes/"],
["software","Tecnología Digital","Tecnologia-Digital/"],
["software","Emprendimiento Digital","Emprendimiento-Digital/"],
["software","Startups Digitales","Startups-Digitales/"],
["software","Ética Digital","Etica-Digital/"],
["web","Análisis y Diseño de Soluciones Web","Analisis-Diseno-Soluciones-Web/"],
["web","Diseño y Maquetación Web","Diseno-y-Maquetacion-Web/"],
["web","Programación Web Creativa","Programacion-Web-Creativa/"],
["web","Bases de Datos para Programación Web","Bases-de-datos-para-programacion-web/"],
["web","Gestión de Contenido Web I y II","Gestion-de-Contenido-Web-I-y-II/"],
["web","Seguridad en Aplicaciones Web","Seguridad-en-aplicaciones-web/"],
["web","Introducción a la IA para la Web","Introduccion-Inteligencia-Artificial-para-la-Web-/"],
["movil","Análisis y Diseño de Soluciones Móviles","Analisis-y-Diseno-de-Soluciones-Moviles/"],
["movil","Arquitectura de Aplicaciones Móviles","Arquitectura-de-Aplicaciones-Moviles/"],
["movil","Diseño Móvil","Diseno-Movil/"],
["movil","Programación Móvil I","Programacion-Movil-I/"],
["movil","Bases de Datos para Programación Móvil","Bases-de-Datos-para-Programacion-Movil/"],
["movil","Seguridad en Aplicaciones Móviles","Seguridad-en-Aplicaciones-Moviles/"],
["movil","Introducción a la IA para Móviles","Introduccion-IA-para-Moviles-/"],
["datos","Fundamentos de Almacenamiento de Información","Fundamentos-de-Almacenamiento-de-informaci-n/"],
["datos","Extracción, Transformación y Carga de Datos (ETL)","Extraccion-Transformacion-y-Carga-de-Datos-ETL-/"],
["datos","Big Data","Big-Data/"],
["datos","Visualización de Datos","Visualizacion-de-Datos/"],
["datos","Inteligencia Artificial y Datos","Inteligencia-Artificial-y-Datos/"],
["videojuegos","Análisis y Diseño de Soluciones para Videojuegos","Analisis-y-Diseno-de-Soluciones-para-Videojuegos/"],
["videojuegos","Diseño Creativo de Videojuegos","Diseno-creativo-de-videojuegos/"],
["videojuegos","Arquitectura de Videojuegos","Arquitectura-de-videojuegos/"],
["videojuegos","Desarrollo de Videojuegos","Desarrollo-de-videojuegos-/"],
["videojuegos","Bases de Datos para Videojuegos","Bases-de-datos-para-videojuegos/"]
];
/* Productos propios: agrega objetos a este arreglo cuando haya productos confirmados.
   Formato: {nombre, descripcion, funcionalidades:[...], beneficios:[...], publico, imagen:"ruta/imagen.jpg", alt:"texto alternativo"} */
const PRODUCTOS = [];
const SERVICIOS = ["Ingeniería y Desarrollo de Software","Aplicaciones y Plataformas Digitales","Integraciones y Automatización","Infraestructura y Arquitectura Tecnológica","Consultoría y Evolución Tecnológica","Formación y Capacitación Tecnológica","Capacitación empresarial y asesoría"];

/* ---------- Enlaces de correo y WhatsApp ---------- */
$$("a.mailto").forEach(a => {a.href = "mailto:" + CORREO + "?subject=" + encodeURIComponent(a.dataset.asunto || "Contacto – Sodevweb")});
$$("a.wa").forEach(a => {a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(a.dataset.texto || "Hola, quiero información sobre Sodevweb.")});
$("#anio").textContent = new Date().getFullYear();

/* ---------- Menú móvil, encabezado y volver arriba ---------- */
const nav = $("#nav"), mb = $("#menuBtn");
const cerrar = () => {nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); mb.setAttribute("aria-label", "Abrir menú")};
mb.addEventListener("click", () => {const a = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", a); mb.setAttribute("aria-label", a ? "Cerrar menú" : "Abrir menú")});
nav.addEventListener("click", e => {if(e.target.closest("a")) cerrar()});
addEventListener("keydown", e => {if(e.key === "Escape") cerrar()});
document.addEventListener("click", e => {if(!e.target.closest("#hdr")) cerrar()});
let tick = false;
const alScroll = () => {tick = false; $("#hdr").classList.toggle("sc", scrollY > 30); $("#subir").classList.toggle("on", scrollY > 700)};
addEventListener("scroll", () => {if(!tick){tick = true; requestAnimationFrame(alScroll)}}, {passive:true}); alScroll();
$("#subir").addEventListener("click", () => scrollTo({top:0, behavior:calma ? "auto" : "smooth"}));

/* ---------- Sección activa, aparición al scroll y contador ---------- */
if("IntersectionObserver" in window){
  const spy = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting) $$("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id))}), {rootMargin:"-45% 0px -50% 0px"});
  $$("main section[id]").forEach(s => spy.observe(s));
  const rv = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting){x.target.classList.add("vis"); rv.unobserve(x.target)}}), {threshold:.08});
  const observar = () => $$(".rv:not(.vis)").forEach(e => rv.observe(e));
  window.observarRv = observar;
  const cn = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting){contar(x.target); cn.unobserve(x.target)}}), {threshold:.6});
  $$("[data-count]").forEach(e => cn.observe(e));
} else {window.observarRv = () => $$(".rv").forEach(e => e.classList.add("vis"))}
function contar(el){
  const t = CURSOS.length; if(calma){el.textContent = t; return}
  const t0 = performance.now(), f = n => {const p = Math.min(1, (n - t0) / 1200); el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))); if(p < 1) requestAnimationFrame(f)};
  requestAnimationFrame(f);
}
$("#total").textContent = CURSOS.length;
$$("[data-count]").forEach(e => {e.textContent = CURSOS.length});
document.addEventListener("pointermove", e => {
  const c = e.target.closest && e.target.closest(".tilt"); if(!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
});

/* ---------- Catálogo de cursos: pestañas, filtros y buscador ---------- */
let cat = "todos";
const tabs = $("#tabs"), grid = $("#cgrid");
const lista = [["todos", "Todos"]].concat(Object.keys(CATS).map(k => [k, CATS[k].c]));
tabs.innerHTML = lista.map(([k, n], i) => `<button class="tab" type="button" role="tab" id="tab-${k}" data-k="${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${n}<em>${k === "todos" ? CURSOS.length : CURSOS.filter(c => c[0] === k).length}</em></button>`).join("");
grid.innerHTML = CURSOS.map(c => `<article class="cc tilt rv" data-k="${c[0]}" data-t="${esc(norm(c[1]))}"><div class="cc-top"><span class="cico"><svg width="24" height="24" aria-hidden="true"><use href="#${CATS[c[0]].i}"/></svg></span><span class="free">Gratuito</span></div><small>${CATS[c[0]].c}</small><h3>${esc(c[1])}</h3><a class="btn sm" href="${B + c[2]}" target="_blank" rel="noopener noreferrer" aria-label="Acceder al curso ${esc(c[1])}">Acceder al curso<svg width="16" height="16" aria-hidden="true"><use href="#i-ext"/></svg></a></article>`).join("");
function filtrar(){
  const q = norm($("#buscar").value.trim()); let n = 0;
  $$("#cgrid .cc").forEach(c => {const ok = (cat === "todos" || c.dataset.k === cat) && (!q || c.dataset.t.includes(q)); c.hidden = !ok; if(ok) n++});
  $("#conteo").textContent = "Mostrando " + n + " de " + CURSOS.length + " cursos gratuitos";
  $("#vacio").hidden = n > 0; grid.setAttribute("aria-labelledby", "tab-" + cat);
}
const elegir = b => {cat = b.dataset.k; $$("#tabs .tab").forEach(t => {const on = t === b; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1}); filtrar()};
tabs.addEventListener("click", e => {const b = e.target.closest(".tab"); if(b) elegir(b)});
tabs.addEventListener("keydown", e => {
  const t = $$("#tabs .tab"), i = t.indexOf(document.activeElement); if(i < 0) return;
  let j = null; if(e.key === "ArrowRight") j = (i + 1) % t.length; else if(e.key === "ArrowLeft") j = (i - 1 + t.length) % t.length; else if(e.key === "Home") j = 0; else if(e.key === "End") j = t.length - 1;
  if(j !== null){e.preventDefault(); t[j].focus(); elegir(t[j])}
});
$("#buscar").addEventListener("input", filtrar); filtrar();

/* ---------- Productos propios ---------- */
(() => {
  const g = $("#prodGrid");
  if(!PRODUCTOS.length){
    g.innerHTML = `<article class="prod rv"><h3>Espacio preparado para nuevos productos</h3><p>Aquí se presentarán las soluciones propias de Sodevweb, con su descripción, funcionalidades, imágenes, beneficios y público objetivo.</p><a class="btn sm mailto" href="mailto:${CORREO}?subject=${encodeURIComponent("Solicitud de información sobre productos – Sodevweb")}">Solicitar información</a></article>`;
  } else {
    g.innerHTML = PRODUCTOS.map(p => `<article class="prod real rv">${p.imagen ? `<img src="${esc(p.imagen)}" alt="${esc(p.alt || p.nombre)}" loading="lazy" width="600" height="360">` : ""}<h3>${esc(p.nombre)}</h3><p>${esc(p.descripcion)}</p>${p.funcionalidades ? `<ul class="ticks">${p.funcionalidades.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}${p.publico ? `<p><strong>Público objetivo:</strong> ${esc(p.publico)}</p>` : ""}<a class="btn sm" href="mailto:${CORREO}?subject=${encodeURIComponent("Información sobre " + p.nombre)}">Solicitar información</a></article>`).join("");
  }
})();
window.observarRv();

/* ---------- Formulario de contacto ----------
   El sitio es estático (sin servidor), por eso el formulario NO envía datos por sí mismo:
   al validar, abre el programa de correo del visitante con el mensaje ya redactado hacia
   sodevweb26@gmail.com, o abre WhatsApp. Para recibir mensajes directamente puedes conectar
   el formulario a un servicio de formularios (por ejemplo Formspree o Netlify Forms) o a tu
   propia API: reemplaza la función enviarCorreo() por una petición fetch() de tipo POST con
   los datos de obtener(), y muestra la confirmación solo cuando el servidor responda con éxito. */
const form = $("#form"), msg = $("#fmsg");
const campos = {nombre:$("#f-nombre"), correo:$("#f-correo"), servicio:$("#f-servicio"), mensaje:$("#f-mensaje")};
const REGLAS = {
  nombre:v => v.trim().length >= 2 ? "" : "Escribe tu nombre (mínimo 2 caracteres).",
  correo:v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Escribe un correo electrónico válido, por ejemplo nombre@dominio.com.",
  servicio:v => v ? "" : "Selecciona el servicio de tu interés.",
  mensaje:v => v.trim().length >= 10 ? "" : "Cuéntanos tu necesidad en al menos 10 caracteres."
};
const validar = k => {const c = campos[k], e = REGLAS[k](c.value), f = c.closest(".fld");
  $("#e-" + k).textContent = e; c.setAttribute("aria-invalid", e ? "true" : "false"); if(e) f.setAttribute("data-e", ""); else f.removeAttribute("data-e"); return !e};
Object.keys(campos).forEach(k => {campos[k].addEventListener("blur", () => validar(k)); campos[k].addEventListener("input", () => {if(campos[k].closest(".fld").hasAttribute("data-e")) validar(k)})});
const todoValido = () => {const r = Object.keys(campos).map(validar); const i = r.indexOf(false); if(i >= 0){Object.values(campos)[i].focus(); return false} return true};
const obtener = () => ({nombre:campos.nombre.value.trim(), correo:campos.correo.value.trim(), empresa:$("#f-empresa").value.trim(), servicio:campos.servicio.value, mensaje:campos.mensaje.value.trim()});
const texto = d => `Nombre: ${d.nombre}\nCorreo: ${d.correo}\nEmpresa: ${d.empresa || "No indicada"}\nServicio de interés: ${d.servicio}\n\nMensaje:\n${d.mensaje}`;
const aviso = (html, malo) => {msg.innerHTML = html; msg.className = "fmsg" + (malo ? " bad" : ""); msg.hidden = false};
function enviarCorreo(){
  const d = obtener(), url = "mailto:" + CORREO + "?subject=" + encodeURIComponent("Contacto desde el sitio web – " + d.servicio) + "&body=" + encodeURIComponent(texto(d));
  const a = document.createElement("a"); a.href = url; document.body.appendChild(a); a.click(); a.remove();
  aviso(`Tu mensaje está listo: se abrió tu programa de correo con los datos del formulario hacia ${CORREO}. Debes pulsar Enviar allí para completar el envío. Si no se abrió, <a id="fmailto" href="${url}">haz clic aquí</a> o escríbenos por WhatsApp.`);
}
form.addEventListener("submit", e => {e.preventDefault(); if(todoValido()) enviarCorreo()});
$("#enviarWA").addEventListener("click", () => {
  if(!todoValido()) return; const d = obtener();
  const w = open("https://wa.me/" + WA + "?text=" + encodeURIComponent("Hola, soy " + d.nombre + ".\n" + texto(d)), "_blank", "noopener");
  aviso(w ? "Se abrió WhatsApp con tu mensaje. Pulsa Enviar en la aplicación para completar el envío." : "Tu navegador bloqueó la ventana. Usa el botón de WhatsApp de la sección de contacto.", !w);
});

/* ---------- Tema claro (sol) / oscuro (luna) ---------- */
const metaTema = document.querySelector('meta[name="theme-color"]');
function aplicarTema(t){
  document.documentElement.dataset.theme = t;
  $$(".tb").forEach(b => b.setAttribute("aria-pressed", b.dataset.tema === t));
  if(metaTema) metaTema.content = t === "dark" ? "#071931" : "#e3f3ff";
  try{localStorage.setItem("sodevweb-tema", t)}catch(e){}
}
$$(".tb").forEach(b => b.addEventListener("click", () => aplicarTema(b.dataset.tema)));
aplicarTema(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/* ---------- Galería con ampliación ---------- */
(() => {
  const lb = $("#lb"); if(!lb || !lb.showModal) return;
  const fotos = $$(".gb"), im = $("#lb-img"), cap = $("#lb-cap"); let i = 0;
  const ver = n => {i = (n + fotos.length) % fotos.length; const f = fotos[i]; im.src = f.dataset.src; im.alt = f.dataset.alt; cap.textContent = f.dataset.alt};
  fotos.forEach((f, n) => f.addEventListener("click", () => {ver(n); lb.showModal()}));
  $("#lb-x").addEventListener("click", () => lb.close());
  $("#lb-p").addEventListener("click", () => ver(i - 1)); $("#lb-n").addEventListener("click", () => ver(i + 1));
  lb.addEventListener("click", e => {if(e.target === lb) lb.close()});
  lb.addEventListener("keydown", e => {if(e.key === "ArrowLeft") ver(i - 1); else if(e.key === "ArrowRight") ver(i + 1)});
})();
