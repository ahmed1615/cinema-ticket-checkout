export interface ExperienciasSelectors {
  root: string;
  pageWrapper: string;
  experienceCardLinks: string;
  isenseCardLink: string;
  imaxCardLink: string;
  salaXlCardLink: string;
  screenXCardLink: string;
  dboxCardLink: string;
  terrorYSuspensoLink: string;
  voseLink: string;
  esNuestroCineLink: string;
  familiasYColegiosLink: string;
  cinesaLuxeLink: string;
  vipBedsParquePrincipadoLink: string;
  vipBedsParcVallesLink: string;
  productosDeBarLink: string;
  terrorYSuspensoTitle: string;
  terrorYSuspensoImage: string;
  voseTitle: string;
  voseImage: string;
  esNuestroCineTitle: string;
  esNuestroCineImage: string;
  familiasYColegiosTitle: string;
  familiasYColegiosImage: string;
  cinesaLuxeTitle: string;
  cinesaLuxeImage: string;
  vipBedsTitle: string;
  vipBedsImage: string;
  productosDeBarTitle: string;
  productosDeBarImage: string;
  experienceCardTitle: string;
  experienceCardImage: string;
}

export const experienciasSelectors: ExperienciasSelectors = {
  root: "main",
  pageWrapper: ".page-wrapper",
  experienceCardLinks: [
    "a[href='/salas-premium/isense/']",
    "a[href='/salas-premium/imax/']",
    "a[href='/experiencias/sala-xl/']",
    "a[href='/salas-premium/screenx/']",
    "a[href='/salas-premium/dbox/']",
    "a[href='/experiencias/terror-y-suspense/']",
    "a[href='/experiencias/vose/']",
    "a[href='/experiencias/es-nuestro-cine/']",
    "a[href='/infantil/']",
    "a[href='/experiencias/luxe/']",
    "a[href='/cines/parque-principado/']",
    "a[href='/cines/parc-valles/']",
    "a[href='/productos-de-bar/']",
  ].join(", "),
  isenseCardLink: "a[href='/salas-premium/isense/']",
  imaxCardLink: "a[href='/salas-premium/imax/']",
  salaXlCardLink: "a[href='/experiencias/sala-xl/']",
  screenXCardLink: "a[href='/salas-premium/screenx/']",
  dboxCardLink: "a[href='/salas-premium/dbox/']",
  terrorYSuspensoLink: "a[href='/experiencias/terror-y-suspense/']",
  voseLink: "a[href='/experiencias/vose/']",
  esNuestroCineLink: "a[href='/experiencias/es-nuestro-cine/']",
  familiasYColegiosLink: "a[href='/infantil/']",
  cinesaLuxeLink: "a[href='/experiencias/luxe/']",
  vipBedsParquePrincipadoLink: "a[href='/cines/parque-principado/']",
  vipBedsParcVallesLink: "a[href='/cines/parc-valles/']",
  productosDeBarLink: "a[href='/productos-de-bar/']",
  terrorYSuspensoTitle: "h2:has-text('myCINESA TERROR Y SUSPENSE')",
  terrorYSuspensoImage: "img[alt*='Terror y Suspense']",
  voseTitle: "h2:has-text('Películas en versión original')",
  voseImage: "img[alt*='VOSE']",
  esNuestroCineTitle: "h2:has-text('ES NUESTRO CINE')",
  esNuestroCineImage: "img[alt*='Es Nuestro Cine']",
  familiasYColegiosTitle: "h2:has-text('FAMILIAS Y COLEGIOS')",
  familiasYColegiosImage: "img[alt*='familia']",
  cinesaLuxeTitle: "h2:has-text('Cinesa LUXE')",
  cinesaLuxeImage: "img[src*='cinesa-luxe']",
  vipBedsTitle: "h2:has-text('VIP BEDS')",
  vipBedsImage: "img[alt*='Vip Beds']",
  productosDeBarTitle: "h2:has-text('Productos de bar')",
  productosDeBarImage: "img[alt*='snacks']",
  experienceCardTitle:
    "main .grid-column:has(a[href='/salas-premium/isense/']) h3, main .grid-column:has(a[href='/salas-premium/imax/']) h3, main .grid-column:has(a[href='/experiencias/sala-xl/']) h3, main .grid-column:has(a[href='/salas-premium/screenx/']) h3, main .grid-column:has(a[href='/salas-premium/dbox/']) h3",
  experienceCardImage:
    "main .grid-column:has(a[href='/salas-premium/isense/']) img, main .grid-column:has(a[href='/salas-premium/imax/']) img, main .grid-column:has(a[href='/experiencias/sala-xl/']) img, main .grid-column:has(a[href='/salas-premium/screenx/']) img, main .grid-column:has(a[href='/salas-premium/dbox/']) img",
};
