// =========================================================
//  PRENSA — participaciones en medios (sección "En los medios" de la home)
//  Para agregar una nota, copiá un bloque { ... } y completalo:
//  - medio:  nombre del diario, revista, radio o programa
//  - titulo: título corto de la nota (que entre en 2 o 3 líneas)
//  - fecha:  ej. "Marzo 2026" (opcional)
//  - imagen: foto o captura guardada en img/prensa/ (ej. "img/prensa/clarin-2026.jpg")
//            si queda vacía se muestra un recuadro gris con el nombre del medio.
//            Las 3 primeras usan la portada de la nota; el resto, el logo de su medio (img/prensa/logo-...)
//  - link:   link a la nota, video o audio (sin el "?fbclid=..." del final)
//  El orden de la lista es el orden en que se ven. Primero van Ámbito, Infobae e iProfesional
//  con portada; después el resto, de la más nueva a la más vieja.
// =========================================================

window.PRENSA = [
  // --- Las 3 primeras, con la portada de la nota ---
  { medio: "Ámbito Financiero", fecha: "Noviembre 2026", imagen: "img/prensa/portada-ambito.jpg", titulo: "Escrituras en CABA: casi 55.000 propiedades vendidas en diez meses",
    link: "https://www.ambito.com/real-estate/escrituras-caba-se-vendieron-casi-55000-propiedades-diez-meses-pese-la-caida-del-credito-n6349267" },
  { medio: "Infobae", fecha: "Abril 2024", imagen: "img/prensa/portada-infobae.jpg", titulo: "Nuevos créditos hipotecarios: qué viviendas pueden calificar",
    link: "https://www.infobae.com/economia/2024/04/25/nuevos-creditos-hipotecarios-cuales-son-las-viviendas-que-pueden-calificar-para-comprar-refaccionar-o-ampliar/" },
  { medio: "iProfesional", fecha: "Junio 2026", imagen: "img/prensa/portada-iprofesional.jpg", titulo: "3 barrios donde alquilar un departamento rinde más del 8%",
    link: "https://www.iprofesional.com/realestate/453987-3-barrios-donde-poner-en-alquiler-un-departamento-da-una-rentabilidad-mayor-al-8-por-ciento" },

  // --- El resto, con el logo del medio ---
  { medio: "iProfesional", fecha: "Abril 2026", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Créditos hipotecarios: la brecha entre el banco más barato y el más caro",
    link: "https://www.iprofesional.com/realestate/452319-cuidado-la-enorme-diferencia-en-las-cuotas-de-creditos-hipotecarios-segun-el-banco" },
  { medio: "iProfesional", fecha: "Marzo 2026", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "La extraña foto del mercado inmobiliario",
    link: "https://www.iprofesional.com/realestate/449716-la-extrana-foto-del-mercado-inmobiliario-por-que-volvieron-los-numeros-rojos" },
  { medio: "iProfesional", fecha: "Enero 2026", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "La permuta inmobiliaria gana terreno",
    link: "https://www.iprofesional.com/realestate/446205-la-permuta-inmobiliaria-gana-terreno-ventajas-para-compradores-y-vendedores" },
  { medio: "Ámbito Financiero", fecha: "Octubre 2025", imagen: "img/prensa/logo-ambito.svg", titulo: "Sin Ley de Alquileres, una propiedad tarda hasta 60 días en ocuparse",
    link: "https://www.ambito.com/real-estate/sin-ley-alquileres-una-propiedad-tarda-60-dias-ocuparse-causas-y-precios-dos-ambientes-caba-n6197103" },
  { medio: "Ámbito Financiero", fecha: "Septiembre 2025", imagen: "img/prensa/logo-ambito.svg", titulo: "El freno hipotecario golpea al mercado inmobiliario",
    link: "https://www.ambito.com/real-estate/el-freno-hipotecario-golpea-al-mercado-inmobiliario-y-abre-dudas-las-elecciones-octubre-n6187949" },
  { medio: "iProfesional", fecha: "Junio 2025", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Qué propiedades subirán de precio tras el plan dólar colchón",
    link: "https://www.iprofesional.com/economia/430088-oportunidad-que-propiedades-subiran-precio-tras-plan-dolar-colchon" },
  { medio: "iProfesional", fecha: "Marzo 2025", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Explotó la compraventa: 5 factores detrás del récord en casi 20 años",
    link: "https://www.iprofesional.com/realestate/425132-exploto-compraventa-propiedades-5-factores-detras-record-casi-20-anos" },
  { medio: "iProfesional", fecha: "Diciembre 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Qué pasará con los precios de las propiedades en 2025",
    link: "https://www.iprofesional.com/realestate/419588-que-pasara-con-precios-de-propiedades-en-2025" },
  { medio: "iProfesional", fecha: "Diciembre 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Plan canje: tu terreno por departamentos y efectivo",
    link: "https://www.iprofesional.com/realestate/417089-plan-canje-si-tenes-un-terreno-podes-cambiarlo-por-departamentos-y-dolares" },
  { medio: "iProfesional", fecha: "Octubre 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Las 4 zonas grises del blanqueo de capitales",
    link: "https://www.iprofesional.com/economia/413920-cuales-son-las-cuatro-zonas-grises-del-blanqueo-de-capitales" },
  { medio: "iProfesional", fecha: "Agosto 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Por qué cierran los hoteles alojamiento de la Ciudad",
    link: "https://www.iprofesional.com/realstate/411666-por-que-hay-ola-cierres-hoteles-alojamiento-ciudad" },
  { medio: "iProfesional", fecha: "Abril 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Villa Lugano, el barrio más barato para alquilar; Puerto Madero, el más caro",
    link: "https://www.iprofesional.com/economia/403293-departamentos-baratos-y-caros-en-alquiler-caba-que-barrios" },
  { medio: "iProfesional", fecha: "Marzo 2024", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Cuánto cuesta alquilar en CABA siendo estudiante",
    link: "https://www.iprofesional.com/finanzas/401117-departamentos-para-estudiantes-cuanta-plata-cuesta-un-alquiler-en-caba" },
  { medio: "iProfesional", fecha: "Noviembre 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Cómo serán los nuevos edificios porteños",
    link: "https://www.iprofesional.com/negocios/393237-cambios-en-construccion-como-seran-los-nuevos-edificios-portenos" },
  { medio: "iProfesional", fecha: "Octubre 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Alquileres de verano en las playas top de Argentina",
    link: "https://www.iprofesional.com/economia/390983-precios-de-alquileres-para-el-verano-en-playas-top-de-argentina" },
  { medio: "iProfesional", fecha: "Octubre 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Récord de escrituras en plena crisis",
    link: "https://www.iprofesional.com/economia/390314-por-que-hay-record-de-escrituras-en-el-mercado-inmobiliario" },
  { medio: "iProfesional", fecha: "Septiembre 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "3 barrios de moda para comprar a buen precio",
    link: "https://www.iprofesional.com/economia/388073-3-barrios-de-moda-para-comprar-departamento-a-buen-precio" },
  { medio: "iProfesional", fecha: "Junio 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Departamentos en el Microcentro: cuánto cuestan",
    link: "https://www.iprofesional.com/economia/383328-departamentos-en-microcentro-estan-regalados-cuanto-cuestan" },
  { medio: "iProfesional", fecha: "Abril 2023", imagen: "img/prensa/logo-iprofesional.jpg", titulo: "Recoleta: por qué cae el precio del m2",
    link: "https://www.iprofesional.com/negocios/379917-el-misterio-de-recoleta-por-que-precios-del-m2-no-paran-de-caer" },
];
