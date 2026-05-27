export interface ProgramasSelectors {
  root: string;
  activeHeaderLink: string;
  heroBanner: string;
  heroSectionTitle: string;
  programsSectionTitle: string;
  myCinesaProgramButton: string;
  unlimitedProgramButton: string;
}

export const programasSelectors: ProgramasSelectors = {
  root: "div.page-wrapper",
  activeHeaderLink: "nav.header-nav a[aria-current=\"page\"]",
  heroBanner: "picture.banner-image",
  heroSectionTitle:
    "#vive-el-cine-sin-limites-y-con-ventajas-exclusivas .component-title-container__content",
  programsSectionTitle:
    "#descubre-nuestros-programas-de-fidelizacion .component-title-container__content",
  myCinesaProgramButton: "#Ventajas-myCINESA a",
  unlimitedProgramButton: "#Vive-el-cine-sin-l-mites a",
};
