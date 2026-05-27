export interface CinesSelectors {
  root: string;
  cinemaItem: string;
  cinemaName: string;
  cinemaLocation: string;
  searchInput: string;
  filterButton: string;
  sortButton: string;
  // Modal de filtros
  filterModal: string;
  filterModalTitle: string;
  filterModalCloseButton: string;
  filterModalOverlay: string;
  // Opciones generales
  cityFilterOption: string;
  featureFilterOption: string;
  accessibilityFilterCheckbox: string;
  // Checkboxes de FORMATOS
  formatImaxCheckbox: string;
  formatImax3dCheckbox: string;
  formatDimensCheckbox: string;
  formatDimens3dCheckbox: string;
  formatDboxCheckbox: string;
  formatXlCheckbox: string;
  formatXl3dCheckbox: string;
  formatSonandoCheckbox: string;
  // Checkboxes de IDIOMAS
  languageTeaCheckbox: string;
  languageVesaCheckbox: string;
  languageCatalanCheckbox: string;
  // Checkboxes de OTROS
  otherTenorGuasamoCheckbox: string;
  otherNuestrosCinesCheckbox: string;
  otherOtrasCheckbox: string;
  otherMulticinesPlusCheckbox: string;
  otherCrearCheckbox: string;
  // Botones del modal
  applyFiltersButton: string;
  clearFiltersButton: string;
  // Resultado de filtros
  filterResultsCount: string;
}

export const cinesSelectors: CinesSelectors = {
  root: "main",
  cinemaItem: "[data-testid='cinema-item']",
  cinemaName: "[data-testid='cinema-name']",
  cinemaLocation: "[data-testid='cinema-location']",
  searchInput: "[data-testid='cinema-search-input']",
  filterButton: "[data-testid='filter-button']",
  sortButton: "[data-testid='sort-button']",
  // Modal de filtros
  filterModal: "[data-testid='filter-modal']",
  filterModalTitle: "[data-testid='filter-modal-title']",
  filterModalCloseButton: "[data-testid='filter-modal-close']",
  filterModalOverlay: ".filter-modal-overlay",
  // Opciones generales
  cityFilterOption: "[data-testid='filter-city-option']",
  featureFilterOption: "[data-testid='filter-feature-option']",
  accessibilityFilterCheckbox: "[data-testid='filter-accessibility']",
  // Checkboxes de FORMATOS
  formatImaxCheckbox: "[data-testid='filter-format-imax']",
  formatImax3dCheckbox: "[data-testid='filter-format-imax-3d']",
  formatDimensCheckbox: "[data-testid='filter-format-dimens']",
  formatDimens3dCheckbox: "[data-testid='filter-format-dimens-3d']",
  formatDboxCheckbox: "[data-testid='filter-format-dbox']",
  formatXlCheckbox: "[data-testid='filter-format-xl']",
  formatXl3dCheckbox: "[data-testid='filter-format-xl-3d']",
  formatSonandoCheckbox: "[data-testid='filter-format-sonando']",
  // Checkboxes de IDIOMAS
  languageTeaCheckbox: "[data-testid='filter-language-tea']",
  languageVesaCheckbox: "[data-testid='filter-language-vesa']",
  languageCatalanCheckbox: "[data-testid='filter-language-catalan']",
  // Checkboxes de OTROS
  otherTenorGuasamoCheckbox: "[data-testid='filter-other-tenor-guasamo']",
  otherNuestrosCinesCheckbox: "[data-testid='filter-other-nuestros-cines']",
  otherOtrasCheckbox: "[data-testid='filter-other-otras']",
  otherMulticinesPlusCheckbox: "[data-testid='filter-other-multicines-plus']",
  otherCrearCheckbox: "[data-testid='filter-other-crear']",
  // Botones del modal
  applyFiltersButton: "[data-testid='apply-filters-btn']",
  clearFiltersButton: "[data-testid='clear-filters-btn']",
  // Resultado de filtros
  filterResultsCount: "[data-testid='filter-results-count']",
};
