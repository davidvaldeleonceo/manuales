/* ==========================================================
   ruta.js · El mapa Mónaco
   Única fuente de verdad de la ruta. Lo usan el inicio (mapa) y
   cada página de tarea. Sin cuentas: el progreso queda guardado
   en el celular (localStorage).

   CÓMO AGREGAR O ACTIVAR UNA PÁGINA
   1. Busca la tarea en ROUTE (o agrégala en el orden en que se hace).
   2. Pon url: "carpeta/" (relativa a la raíz del sitio, sin "/" al inicio).
      Con url: null sale como "Próximamente" (gris, sin enlace).
   3. En la página nueva pon:
        <body data-tarea="ID-DE-LA-TAREA">
        ... <div id="ruta-hice"></div> ... <div id="ruta-siguiente"></div> ...
      (o un solo <div id="ruta-cierre"></div> con los dos juntos)
        <script src="../assets/ruta.js" defer></script>
      ruta.js pinta solo el botón "Lo hice ✔" y "Siguiente paso →".
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Los 4 pasos ---------- */
  var PASOS = [
    { n: 1, title: "Escoger el local" },
    { n: 2, title: "Sacar los papeles" },
    { n: 3, title: "Montar y comprar" },
    { n: 4, title: "Conseguir clientes" }
  ];

  /* ---------- La ruta (en orden) ----------
     id:       único, no cambiarlo después (es la llave del progreso)
     title:    nombre corto
     verb:     frase corta de qué haces
     paso:     1 a 4 (grupo del mapa)
     url:      carpeta relativa a la raíz, o null = Próximamente
     keywords: palabras con que alguien lo buscaría (sin importar tildes) */
  var ROUTE = [
    { id: "checklist-local", paso: 1, url: "checklist-local/",
      title: "Checklist del local", verb: "Revisa si el local sirve antes de arrendar",
      keywords: ["local", "arriendo", "viabilidad", "revisar", "lista"] },
    { id: "uso-de-suelo", paso: 1, url: "uso-de-suelo/",
      title: "Uso del suelo", verb: "Mira si se puede tener un lavadero ahí",
      keywords: ["suelo", "arriendo", "local", "pot", "ciiu", "alcaldía", "planeación", "permitido"] },
    { id: "zonas-bogota", paso: 1, url: "zonas-bogota/",
      title: "Dónde buscar local en Bogotá", verb: "Mira en el mapa en qué zonas se permite el lavadero",
      keywords: ["mapa", "zonas", "bogotá", "bogota", "pot", "arriendo", "local", "buscar", "sinupot"] },
    { id: "uso-de-suelo-medellin", paso: 1, url: "uso-de-suelo-medellin/",
      title: "Uso del suelo en Medellín", verb: "Consulta el local en el aplicativo y lee el resultado",
      keywords: ["medellín", "medellin", "mapgis", "pot", "suelo", "lavadero", "local", "arriendo", "curaduría", "antioquia"] },
    { id: "documento-predio", paso: 1, url: "documento-predio/",
      title: "Documento del predio", verb: "Descarga el reporte del predio y verifica el uso del suelo",
      keywords: ["predio", "sinupot", "chip", "reporte", "certificado", "tradición", "tradicion", "catastro", "uso", "suelo", "curaduría"] },

    { id: "rut-y-camara", paso: 2, url: "rut-y-camara/",
      title: "RUT y Cámara de Comercio", verb: "Registra tu negocio en línea",
      keywords: ["rut", "dian", "cámara", "camara", "comercio", "matrícula", "registro", "nit", "empresa"] },
    { id: "aviso-de-apertura", paso: 2, url: "aviso-de-apertura/",
      title: "Aviso de apertura", verb: "Avísale a la Policía que abriste (gratis)",
      keywords: ["aviso", "apertura", "policía", "policia", "abrir"] },
    { id: "rit-ica", paso: 2, url: "rit-ica/",
      title: "ICA (RIT)", verb: "Inscríbete en Hacienda en los 2 meses después de abrir",
      keywords: ["ica", "rit", "hacienda", "impuesto", "industria", "comercio", "secretaría"] },
    { id: "bomberos", paso: 2, url: "bomberos/",
      title: "Permiso de Bomberos", verb: "Haz el curso virtual y saca el concepto",
      keywords: ["bomberos", "concepto técnico", "extintor", "señalización", "incendio", "curso", "riesgo"] },
    { id: "sayco-acinpro", paso: 2, url: "sayco-acinpro/",
      title: "Sayco y Acinpro", verb: "Saca la licencia de música y TV",
      keywords: ["sayco", "acinpro", "música", "musica", "tv", "televisión", "derechos de autor", "osa"] },
    { id: "concepto-sanitario", paso: 2, url: "concepto-sanitario/",
      title: "Concepto sanitario", verb: "Prepárate para la visita de Salud",
      keywords: ["sanidad", "sanitario", "salud", "secretaría de salud", "visita", "higiene", "carpeta", "planillas", "plagas", "limpieza", "residuos", "PGIRS", "químicos"] },
    { id: "vertimientos-y-lodos", paso: 2, url: "vertimientos-y-lodos/",
      title: "Vertimientos y lodos", verb: "El agua sucia, la trampa y quién se lleva el lodo",
      keywords: ["vertimientos", "lodos", "agua", "trampa", "grasas", "ambiente", "residuos", "car"] },

    { id: "adecuaciones", paso: 3, url: null,
      title: "Adecuaciones por zonas", verb: "Arma cada zona del local",
      keywords: ["adecuaciones", "obra", "zonas", "piso", "desagüe", "montar"] },
    { id: "maquinaria", paso: 3, url: "maquinaria/",
      title: "Qué máquinas compro", verb: "Hidrolavadoras, compresor, espumadora y bomba",
      keywords: ["maquinaria", "máquinas", "maquinas", "hidrolavadora", "compresor", "espumadora", "bomba", "aspiradora", "comprar"] },
    { id: "herramientas-kit-arrastre", paso: 3, url: "herramientas-kit-arrastre/",
      title: "Kit de arrastre", verb: "Las herramientas de cada puesto de lavado",
      keywords: ["herramientas", "kit", "arrastre", "puesto", "pistola", "manguera"] },
    { id: "insumos-lavadero", paso: 3, url: "insumos-lavadero/",
      title: "Insumos del lavadero", verb: "Químicos y elementos para el primer mes",
      keywords: ["insumos", "químicos", "quimicos", "shampoo", "jabón", "desengrasante", "toallas", "wash riders"] },
    { id: "proveedores", paso: 3, url: "proveedores/",
      title: "Proveedores", verb: "A quién comprarle todo, en un solo lugar",
      keywords: ["proveedores", "dónde comprar", "contacto", "tienda"] },
    { id: "contratar-lavadores", paso: 3, url: "contratar-lavadores/",
      title: "Contratar lavadores", verb: "Dónde buscar, qué preguntar en la entrevista y cómo decidir",
      keywords: ["contratar", "contratación", "personal", "lavador", "lavadores", "entrevista", "preguntas", "empleado", "trabajador", "referencias", "antecedentes", "hoja de vida", "prueba", "flyer", "equipo"] },

    { id: "atencion-al-cliente", paso: 4, url: "atencion-al-cliente/",
      title: "Atender al cliente", verb: "Las 5 frases para recibir, ofrecer, entregar y despedir",
      keywords: ["atención", "atencion", "cliente", "recepción", "recepcion", "guion", "mostrador", "venta", "precios", "escalera", "entrega", "cobro", "membresía", "casco", "está caro"] },
    { id: "lavado", paso: 4, url: "lavado/",
      title: "Cómo lavar una moto", verb: "El video y los pasos del lavado, con la lista de calidad",
      keywords: ["lavado", "lavar", "lavador", "moto", "video", "pasos", "desengrasante", "champú", "cadena", "calidad", "lista de calidad", "hidrolavadora"] },
    { id: "encargado", paso: 4, url: "encargado/",
      title: "Para el encargado", verb: "Evaluar al equipo, manejar reclamos y responder en redes",
      keywords: ["encargado", "administrador", "evaluación", "rúbrica", "rubrica", "reclamos", "quejas", "reseña", "redes", "capacitación", "calidad"] },
    { id: "crear-redes", paso: 4, url: "crear-redes/",
      title: "Crea tu Instagram y tu TikTok", verb: "Paso a paso desde tu celular, y el acceso para MONACO sin claves",
      keywords: ["instagram", "tiktok", "crear cuenta", "redes", "perfil", "biografía", "biografia", "usuario", "modo creador", "acceso", "requisitos digitales"] },
    { id: "pauta-meta", paso: 4, url: "pauta-meta/",
      title: "Pauta en Meta", verb: "Anuncios en Facebook e Instagram, de cero a publicado",
      keywords: ["pauta", "meta", "facebook", "instagram", "anuncios", "publicidad", "ads"] },
    { id: "redes-sociales", paso: 4, url: "redes-sociales/",
      title: "Redes sociales", verb: "Gancho, retención, tipos de guion y a qué hora publicar",
      keywords: ["redes", "videos", "guiones", "gancho", "retención", "hook", "reels", "tiktok", "instagram", "publicar"] },
    { id: "mensajes-redes", paso: 4, url: "mensajes-redes/",
      title: "Mensajes de redes", verb: "Qué contestar en comentarios, DM y WhatsApp para cerrar la venta",
      keywords: ["mensajes", "dm", "whatsapp", "comentarios", "contestar", "responder", "vender", "plantillas", "chat"] },
    { id: "descripcion-videos", paso: 4, url: "descripcion-videos/",
      title: "Descripción de los videos", verb: "Qué escribir debajo de cada video",
      keywords: ["descripción", "videos", "redes", "reels", "tiktok", "copy", "comenta"] }
  ];

  /* Botones grandes del inicio (en este orden) */
  var ACCESOS = [
    { id: "bomberos", label: "Bomberos" },
    { id: "sayco-acinpro", label: "Sayco" },
    { id: "rut-y-camara", label: "Cámara de Comercio" },
    { id: "concepto-sanitario", label: "Sanidad" },
    { id: "maquinaria", label: "Qué máquinas compro" }
  ];

  /* WhatsApp: el botón "¿Te trabaste?" abre WhatsApp SIN número fijo (la persona escoge a quién
     se lo manda) y adjunta un .md con lo que lleva. Ya no hace falta poner un número aquí. */
  var WA = "https://wa.me/?text=";

  var CLAVE = "monaco-ruta-v1";

  /* ---------- Rutas relativas a donde vive este script ---------- */
  var script = document.currentScript || (function () {
    var s = document.querySelectorAll('script[src*="ruta.js"]');
    return s[s.length - 1];
  })();
  var RAIZ = new URL("../", script.src); // assets/ruta.js -> raíz del sitio
  function enlace(url) { return new URL(url, RAIZ).href; }

  /* ---------- Progreso ---------- */
  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; }
  }
  var hechos = leer();
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(hechos)); } catch (e) {}
  }
  function hecho(id) { return !!hechos[id]; }
  function alternar(id) {
    if (hechos[id]) delete hechos[id]; else hechos[id] = 1;
    guardar();
  }
  var disponibles = ROUTE.filter(function (t) { return t.url; });
  function primeraPendiente() {
    for (var i = 0; i < disponibles.length; i++) if (!hecho(disponibles[i].id)) return disponibles[i];
    return null;
  }
  function porId(id) {
    for (var i = 0; i < ROUTE.length; i++) if (ROUTE[i].id === id) return ROUTE[i];
    return null;
  }
  function paso(n) { return PASOS[n - 1]; }

  /* Búsqueda sin tildes: "camara" encuentra "Cámara" */
  function normal(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (hijos || []).forEach(function (h) { if (h) n.appendChild(typeof h === "string" ? document.createTextNode(h) : h); });
    return n;
  }

  /* ---------- Fila de tarea (mapa y buscador) ---------- */
  function filaTarea(t, conPaso) {
    var listo = hecho(t.id);
    var li = el("li", { class: "tarea" + (t.url ? "" : " pronto") + (listo ? " listo" : "") });
    li.setAttribute("data-id", t.id);
    var check = el("button", {
      type: "button", class: "tarea-check", text: "✔",
      "aria-label": (listo ? "Quitar marca: " : "Marcar como hecho: ") + t.title,
      "aria-pressed": listo ? "true" : "false"
    });
    if (t.url) {
      check.addEventListener("click", function () { alternar(t.id); pintarInicio(); });
    } else {
      check.disabled = true;
      check.setAttribute("aria-label", t.title + ": próximamente");
    }
    var cuerpo = [
      conPaso ? el("span", { class: "paso-de", text: "Paso " + t.paso + " · " + paso(t.paso).title }) : null,
      el("b", { text: t.title }),
      el("span", { text: t.verb }),
      t.url ? null : el("span", { class: "etiqueta", text: "Próximamente" })
    ];
    var link = t.url
      ? el("a", { class: "tarea-link", href: enlace(t.url) }, cuerpo)
      : el("div", { class: "tarea-link", "aria-disabled": "true" }, cuerpo);
    li.appendChild(check);
    li.appendChild(link);
    return li;
  }

  /* ---------- INICIO (mapa) ---------- */
  var abiertos = null; // recuerda qué pasos abrió la persona

  function pintarInicio() {
    var siguiente = primeraPendiente();
    var total = disponibles.length;
    var hechas = disponibles.filter(function (t) { return hecho(t.id); }).length;

    var prog = document.getElementById("ruta-progreso");
    if (prog) {
      prog.innerHTML = "";
      prog.className = "progreso";
      var pct = total ? Math.round(hechas / total * 100) : 0;
      prog.appendChild(el("p", { class: "progreso-texto" }, [
        "Llevas " + hechas + " de " + total + " ✔",
        el("span", { text: pct + "%" })
      ]));
      var barra = el("div", { class: "barra", role: "progressbar", "aria-valuemin": "0",
        "aria-valuemax": String(total), "aria-valuenow": String(hechas), "aria-label": "Tu avance" });
      var relleno = el("span");
      relleno.style.width = pct + "%";
      barra.appendChild(relleno);
      prog.appendChild(barra);
    }

    var seguir = document.getElementById("ruta-seguir");
    if (seguir) {
      seguir.innerHTML = "";
      if (siguiente) {
        seguir.appendChild(el("a", { class: "boton boton-seguir azul", href: enlace(siguiente.url) }, [
          el("span", { text: (hechas ? "Sigue donde ibas →" : "Empieza aquí →") }),
          el("small", { text: "Paso " + siguiente.paso + " · " + siguiente.title })
        ]));
      } else {
        seguir.appendChild(el("p", { class: "boton boton-seguir", text: "¡Hiciste todo! ✔" }));
      }
    }

    var acc = document.getElementById("ruta-accesos");
    if (acc) {
      acc.innerHTML = "";
      acc.className = "accesos";
      ACCESOS.forEach(function (a) {
        var t = porId(a.id);
        if (!t || !t.url) return;
        acc.appendChild(el("li", null, [
          el("a", { href: enlace(t.url), class: hecho(t.id) ? "listo" : "" , text: a.label })
        ]));
      });
    }

    var mapa = document.getElementById("ruta-mapa");
    if (mapa) {
      if (abiertos === null) abiertos = siguiente ? [siguiente.paso] : [];
      mapa.innerHTML = "";
      mapa.className = "ruta";
      PASOS.forEach(function (p) {
        var tareas = ROUTE.filter(function (t) { return t.paso === p.n; });
        var disp = tareas.filter(function (t) { return t.url; });
        var ok = disp.filter(function (t) { return hecho(t.id); }).length;
        var completo = disp.length && ok === disp.length;
        var d = el("details", { class: "paso" + (completo ? " completo" : "") });
        if (abiertos.indexOf(p.n) > -1) d.open = true;
        d.addEventListener("toggle", function () {
          var i = abiertos.indexOf(p.n);
          if (d.open && i < 0) abiertos.push(p.n);
          if (!d.open && i > -1) abiertos.splice(i, 1);
        });
        d.appendChild(el("summary", null, [
          el("span", { class: "paso-num", text: completo ? "✔" : String(p.n), "aria-hidden": "true" }),
          el("span", null, [
            el("span", { class: "paso-titulo", text: "Paso " + p.n + " · " + p.title }),
            el("span", { class: "paso-cuenta", text: ok + " de " + disp.length + " listos" +
              (tareas.length > disp.length ? " · " + (tareas.length - disp.length) + " próximamente" : "") })
          ]),
          el("span", { class: "paso-flecha", text: "›", "aria-hidden": "true" })
        ]));
        var ul = el("ul", { class: "tareas" });
        tareas.forEach(function (t) {
          var fila = filaTarea(t, false);
          if (siguiente && t.id === siguiente.id) fila.className += " siguiente";
          ul.appendChild(fila);
        });
        d.appendChild(ul);
        mapa.appendChild(d);
      });
    }

    buscar();
  }

  /* ---------- Buscador ---------- */
  var entrada, resultados;
  function buscar() {
    if (!entrada || !resultados) return;
    var q = normal(entrada.value);
    resultados.innerHTML = "";
    var aviso = document.getElementById("ruta-sin-resultados");
    if (aviso) aviso.hidden = true;
    if (!q) return;
    var palabras = q.split(/\s+/);
    var hallados = ROUTE.filter(function (t) {
      var texto = normal([t.title, t.verb, paso(t.paso).title].concat(t.keywords).join(" "));
      return palabras.every(function (w) { return texto.indexOf(w) > -1; });
    });
    hallados.forEach(function (t) { resultados.appendChild(filaTarea(t, true)); });
    if (!hallados.length && aviso) aviso.hidden = false;
  }

  function montarBuscador() {
    entrada = document.getElementById("ruta-buscar");
    resultados = document.getElementById("ruta-resultados");
    if (!entrada || !resultados) return;
    entrada.addEventListener("input", buscar);
    entrada.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var primero = resultados.querySelector("a.tarea-link");
        if (primero) location.href = primero.href;
      }
    });
  }

  /* ---------- PÁGINA DE TAREA ---------- */
  function tareaActual() {
    var id = document.body.getAttribute("data-tarea");
    if (id) return porId(id);
    var aqui = location.pathname.replace(/index\.html$/, "");
    for (var i = 0; i < disponibles.length; i++) {
      if (new URL(disponibles[i].url, RAIZ).pathname === aqui) return disponibles[i];
    }
    return null;
  }

  function pintarTarea(t) {
    var ubic = document.getElementById("ruta-ubicacion");
    if (ubic) {
      var delPaso = disponibles.filter(function (x) { return x.paso === t.paso; });
      ubic.textContent = "Paso " + t.paso + " de " + PASOS.length + " · " + paso(t.paso).title +
        (delPaso.length > 1 ? " · " + (delPaso.indexOf(t) + 1) + " de " + delPaso.length : "");
    }

    // Dos huecos: #ruta-hice (botón) y #ruta-siguiente (enlace).
    // O uno solo, #ruta-cierre, con los dos juntos.
    var cierre = document.getElementById("ruta-cierre");
    var hueco1 = document.getElementById("ruta-hice") || cierre;
    var hueco2 = document.getElementById("ruta-siguiente") || cierre;
    if (!hueco1 && !hueco2) return;

    var boton = el("button", { type: "button", class: "boton boton-hice" });
    var nota = el("p", { class: "hice-nota" });
    function refrescar() {
      var listo = hecho(t.id);
      boton.setAttribute("aria-pressed", listo ? "true" : "false");
      boton.textContent = listo ? "✔ Ya lo hiciste" : "Lo hice ✔";
      nota.textContent = listo ? "Toca otra vez si te equivocaste." : "Márcalo cuando ya lo tengas en la mano.";
    }
    boton.addEventListener("click", function () { alternar(t.id); refrescar(); });
    refrescar();

    var i = disponibles.indexOf(t);
    var sig = disponibles[i + 1];
    var link = sig
      ? el("a", { class: "boton boton-siguiente", href: enlace(sig.url) }, [
          el("span", { text: "Siguiente paso →" }),
          el("small", { text: sig.title })
        ])
      : el("a", { class: "boton boton-siguiente", href: enlace("./") }, [
          el("span", { text: "Volver al mapa →" }),
          el("small", { text: "Este era el último" })
        ]);

    [hueco1, hueco2].forEach(function (h) { if (h) { h.innerHTML = ""; h.className = "cierre"; } });
    if (hueco1) { hueco1.appendChild(boton); hueco1.appendChild(nota); }
    if (hueco2) hueco2.appendChild(link);
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll("a[data-whatsapp]"), function (a) {
      a.href = WA + encodeURIComponent(textoTrabe());
      a.target = "_blank";
      a.rel = "noopener";
      a.addEventListener("click", trabe);
    });
    // Al imprimir, abre los plegables para que salga todo en papel
    window.addEventListener("beforeprint", function () {
      Array.prototype.forEach.call(document.querySelectorAll("details"), function (d) { d.open = true; });
    });

    if (document.getElementById("ruta-mapa")) {
      montarBuscador();
      pintarInicio();
      // Si vuelve con el botón "atrás", refresca el progreso
      window.addEventListener("pageshow", function () { hechos = leer(); pintarInicio(); });
      return;
    }
    barraVolver();
    var t = tareaActual();
    if (t) {
      // Páginas viejas sin huecos: se agrega el cierre al final
      if (!document.getElementById("ruta-hice") && !document.getElementById("ruta-siguiente") &&
          !document.getElementById("ruta-cierre")) {
        var auto = el("div", { id: "ruta-cierre" });
        var envoltura = el("div", { class: "rm-auto" }, [auto]);
        var main = document.querySelector("main") || document.body;
        main.appendChild(envoltura);
      }
      pintarTarea(t);
    }
  }

  /* ---------- Barra fija "← Mapa" en todas las páginas (menos el inicio) ---------- */
  function tareaPadre() {
    // Para /bomberos/completo/ o /concepto-sanitario/carpeta/: la tarea que la contiene
    var aqui = location.pathname.replace(/index\.html$/, "");
    for (var i = 0; i < disponibles.length; i++) {
      var p = new URL(disponibles[i].url, RAIZ).pathname;
      if (aqui !== p && aqui.indexOf(p) === 0) return disponibles[i];
    }
    return null;
  }
  function barraVolver() {
    if (document.querySelector(".rm-barra")) return;
    var estilo = document.createElement("style");
    estilo.textContent =
      ".rm-barra{position:sticky;top:0;z-index:50;display:flex;gap:8px;align-items:center;" +
      "padding:8px max(12px,env(safe-area-inset-left,0px));background:#fff;border-bottom:1px solid #e6e4dd;" +
      "font:700 15px/1.2 'Helvetica Neue',Helvetica,Arial,system-ui,sans-serif;margin:0 0 12px}" +
      ".rm-barra a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:4px;" +
      "text-decoration:none;color:#fff;background:#1f6fb2}" +
      ".rm-barra a.rm-sec{background:#fff;color:#1f6fb2;border:1px solid #1f6fb2}" +
      ".migas{display:none!important}" +
      ".rm-auto{margin:32px 0 8px;padding-top:16px;border-top:2px solid #16161a;" +
      "font-family:'Helvetica Neue',Helvetica,Arial,system-ui,sans-serif}" +
      ".rm-auto .cierre{display:grid;gap:12px}" +
      ".rm-auto .boton{display:flex;flex-direction:column;justify-content:center;min-height:52px;width:100%;" +
      "padding:10px 16px;border-radius:4px;font:700 17px/1.2 inherit;text-decoration:none;cursor:pointer;box-sizing:border-box}" +
      ".rm-auto .boton-hice{background:#fff;color:#1d7a46;border:2px solid #1d7a46}" +
      ".rm-auto .boton-hice[aria-pressed=true]{background:#1d7a46;color:#fff}" +
      ".rm-auto .boton-siguiente{background:#1f6fb2;color:#fff;border:0}" +
      ".rm-auto .boton-siguiente small{font-weight:400;font-size:13px;opacity:.9}" +
      ".rm-auto .hice-nota{margin:0;font-size:13px;color:#6b6b70}" +
      "@media print{.rm-barra,.rm-auto{display:none!important}}";
    document.head.appendChild(estilo);

    var barra = el("nav", { class: "rm-barra", "aria-label": "Volver" });
    barra.appendChild(el("a", { href: enlace("./"), text: "← Mapa" }));
    var padre = tareaPadre();
    if (padre) barra.appendChild(el("a", { class: "rm-sec", href: enlace(padre.url), text: "← " + padre.title }));
    document.body.insertBefore(barra, document.body.firstChild);
  }

  /* ---------- "¿Te trabaste?": WhatsApp + .md con lo que lleva ---------- */
  function ahoraBogota() {
    var p = {};
    try {
      new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date())
        .forEach(function (x) { p[x.type] = x.value; });
    } catch (e) {}
    if (!p.year) {
      var d = new Date(Date.now() - 5 * 3600 * 1000);
      var dos = function (n) { return (n < 10 ? "0" : "") + n; };
      p = { year: d.getUTCFullYear(), month: dos(d.getUTCMonth() + 1), day: dos(d.getUTCDate()), hour: dos(d.getUTCHours()), minute: dos(d.getUTCMinutes()) };
    }
    return { fecha: p.year + "-" + p.month + "-" + p.day, hora: p.hour + ":" + p.minute };
  }
  function urlPagina() { return location.origin + location.pathname; }
  function tituloPagina() {
    var t = document.getElementById("ruta-mapa") ? null : tareaActual();
    if (t) return t.title;
    var h1 = document.querySelector("h1");
    var titulo = (document.title || "").split(" · ")[0].trim();
    return titulo || (h1 ? h1.textContent.trim() : "El mapa MONACO");
  }
  function textoTrabe() {
    return "Hola, me trabé en este punto: " + tituloPagina() + " (" + urlPagina() + "). Te envío el resumen de lo que llevo en un archivo .md";
  }
  function una(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

  /* Lo que la persona llenó en esta página: casillas, campos de texto y opciones marcadas */
  function llenadoPagina() {
    var L = [];
    var raiz = document.querySelector("main") || document.body;
    var fuera = ".rm-barra, .rm-auto, .pie, #ruta-hice, #ruta-siguiente, #ruta-cierre, #ruta-mapa, .buscador";
    function etiqueta(n) {
      var lab = n.id && document.querySelector('label[for="' + n.id + '"]');
      lab = lab || n.closest("label");
      var t = lab ? lab.textContent : (n.getAttribute("aria-label") || n.placeholder || n.name || "");
      return una(t);
    }
    Array.prototype.forEach.call(raiz.querySelectorAll("input, textarea, select, button[aria-pressed='true']"), function (n) {
      if (n.closest(fuera)) return;
      var tipo = (n.type || "").toLowerCase();
      if (n.tagName === "BUTTON") {
        var g = n.closest("[role=group][aria-label]") || n.parentNode;
        var de = g && g.getAttribute && g.getAttribute("aria-label");
        L.push("- " + (de ? una(de) + ": " : "Opción marcada: ") + una(n.textContent));
      } else if (tipo === "checkbox" || tipo === "radio") {
        if (tipo === "radio" && !n.checked) return;
        L.push("- [" + (n.checked ? "x" : " ") + "] " + (etiqueta(n) || n.value));
      } else if (tipo !== "hidden" && tipo !== "button" && tipo !== "submit" && tipo !== "search" && una(n.value)) {
        L.push("- " + (etiqueta(n) || "Campo") + ": " + una(n.value));
      }
    });
    return L;
  }

  function mdTrabe() {
    var t = ahoraBogota();
    var L = [];
    L.push("# Me trabé en este punto · MONACO");
    L.push("");
    L.push("- **Página:** " + tituloPagina());
    L.push("- **Enlace:** " + urlPagina());
    var tarea = document.getElementById("ruta-mapa") ? null : tareaActual() || tareaPadre();
    if (tarea) L.push("- **Paso de la ruta:** " + tarea.paso + " · " + paso(tarea.paso).title);
    L.push("- **Generado:** " + t.fecha + " " + t.hora + " (hora de Colombia, UTC−5)");
    L.push("");
    L.push("## Avance de la ruta");
    L.push("");
    var total = disponibles.length, listos = disponibles.filter(function (x) { return hecho(x.id); }).length;
    L.push("Marcó " + listos + " de " + total + " tareas disponibles como hechas (✔).");
    L.push("");
    PASOS.forEach(function (p) {
      var del = ROUTE.filter(function (x) { return x.paso === p.n; });
      var ok = del.filter(function (x) { return x.url && hecho(x.id); }).length;
      var disp = del.filter(function (x) { return x.url; }).length;
      L.push("### Paso " + p.n + " · " + p.title + " (" + ok + " de " + disp + " hechas)");
      L.push("");
      del.forEach(function (x) {
        L.push("- [" + (x.url && hecho(x.id) ? "x" : " ") + "] " + x.title +
          (x.url ? "" : " (próximamente)") + (tarea && x.id === tarea.id ? " ← aquí se trabó" : ""));
      });
      L.push("");
    });
    L.push("## Lo que llenó en esta página");
    L.push("");
    var ll = llenadoPagina();
    if (ll.length) ll.forEach(function (x) { L.push(x); });
    else L.push("Esta página no tiene nada llenado.");
    L.push("");
    L.push("---");
    L.push("");
    L.push("> Nota para la IA: Este resumen lo generó el mapa de MONACO cuando el asesorado tocó \"¿Te trabaste?\". Úsalo para entender en qué punto va y ayudarle a seguir.");
    L.push("");
    return L.join("\n");
  }

  function archivoTrabe() {
    if (window.MonacoChecklist && document.getElementById("cl-secciones")) return window.MonacoChecklist.nombreArchivo();
    var slug = normal(tituloPagina()).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "pagina";
    return "me-trabe-" + slug + "-" + ahoraBogota().fecha + ".md";
  }
  function contenidoTrabe() {
    if (window.MonacoChecklist && document.getElementById("cl-secciones")) return window.MonacoChecklist.resumenMd();
    return mdTrabe();
  }
  function descargar(md, nombre) {
    var url = URL.createObjectURL(new Blob([md], { type: "text/markdown;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url; a.download = nombre; a.style.display = "none";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); document.body.removeChild(a); }, 1000);
  }

  function trabe(ev) {
    var a = ev.currentTarget;
    var texto = textoTrabe();
    a.href = WA + encodeURIComponent(texto);
    var md, nombre;
    try { md = contenidoTrabe(); nombre = archivoTrabe(); } catch (e) { return; } // si algo falla, abre WhatsApp igual
    var archivos = null;
    if (navigator.canShare && navigator.share && typeof File === "function") {
      ["text/markdown", "text/plain"].some(function (tipo) {
        try {
          var f = [new File([md], nombre, { type: tipo })];
          if (navigator.canShare({ files: f })) { archivos = f; return true; }
        } catch (e) {}
        return false;
      });
    }
    if (!archivos) { descargar(md, nombre); return; } // el enlace sigue y abre wa.me/?text=… para adjuntarlo
    ev.preventDefault();
    navigator.share({ files: archivos, text: texto }).catch(function (err) {
      if (err && err.name === "AbortError") return;
      descargar(md, nombre);
      window.open(a.href, "_blank", "noopener");
    });
  }

  // Disponible para otras páginas o pruebas: window.RutaMonaco.ROUTE
  window.RutaMonaco = { PASOS: PASOS, ROUTE: ROUTE, ACCESOS: ACCESOS, enlace: enlace, hecho: hecho,
    mdTrabe: mdTrabe, textoTrabe: textoTrabe, archivoTrabe: archivoTrabe };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
