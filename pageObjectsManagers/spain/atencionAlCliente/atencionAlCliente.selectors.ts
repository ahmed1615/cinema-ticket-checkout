export interface AtencionAlClienteSelectors {
  root: string;
  searchHeading: string;
  searchForm: string;
  searchInput: string;
  categoryList: string;
  categoryItem: string;
  categoryLink: string;
  categoryTitle: string;
}

export const atencionAlClienteSelectors: AtencionAlClienteSelectors = {
  root: "section.section.knowledge-base",
  searchHeading: "h2",
  searchForm: "form.search.search-full",
  searchInput: "form.search.search-full input[type='search']",
  categoryList: ".blocks-list",
  categoryItem: ".blocks-list .blocks-item",
  categoryLink: ".blocks-list .blocks-item .blocks-item-link",
  categoryTitle: ".blocks-list .blocks-item .blocks-item-title",
};
