import {
  AUTH_CHANGED_EVENT,
  CART_CHANGED_EVENT,
  ENQUIRY_CHANGED_EVENT,
  WISHLIST_CHANGED_EVENT,
  addCartItem as addCartItemData,
  addEnquiryItem as addEnquiryItemData,
  addWishlistItem as addWishlistItemData,
  buildBrandNavigation as buildBrandNavigationData,
  buildBrandProductNavigation as buildBrandProductNavigationData,
  buildProductTypeNavigation as buildProductTypeNavigationData,
  clearCartItems as clearCartItemsData,
  clearEnquiryItems as clearEnquiryItemsData,
  clearWishlistItems as clearWishlistItemsData,
  findBrandByName as findBrandByNameData,
  findIndustrialDealsBannerConfig,
  findProductByTitle as findProductByTitleData,
  getAccountEntryRoute as getAccountEntryRouteData,
  getAccountRedirectState as getAccountRedirectStateData,
  getAuthState as getAuthStateData,
  getBrandLandingData as getBrandLandingDataData,
  getCartItems as getCartItemsData,
  getCategoryLandingData as getCategoryLandingDataData,
  getCategoryNavigationData as getCategoryNavigationDataData,
  getCurrentUser as getCurrentUserData,
  getEnquiryItems as getEnquiryItemsData,
  getFilteredMorePageCategories as getFilteredMorePageCategoriesData,
  getHeroSlidesForCategory as getHeroSlidesForCategoryData,
  getProductsForType as getProductsForTypeData,
  getRegisteredUser as getRegisteredUserData,
  getWishlistItems as getWishlistItemsData,
  getVisibleNavbarCategoryCount as getVisibleNavbarCategoryCountData,
  hasRegisteredUser as hasRegisteredUserData,
  isUserLoggedIn as isUserLoggedInData,
  registerUser as registerUserData,
  removeCartItem as removeCartItemData,
  removeEnquiryItem as removeEnquiryItemData,
  removeWishlistItem as removeWishlistItemData,
  resolveCard as resolveCardData,
  signInUser as signInUserData,
  signOutUser as signOutUserData,
  slugify as slugifyData,
  splitCategoryNavigationByWidth as splitCategoryNavigationByWidthData,
  updateCartItemQuantity as updateCartItemQuantityData,
  updateEnquiryItemQuantity as updateEnquiryItemQuantityData,
} from "./storeData";

export {
  AUTH_CHANGED_EVENT,
  CART_CHANGED_EVENT,
  ENQUIRY_CHANGED_EVENT,
  WISHLIST_CHANGED_EVENT,
};
export const authEvents = {
  AUTH_CHANGED_EVENT,
};

export const collectionEvents = {
  CART_CHANGED_EVENT,
  ENQUIRY_CHANGED_EVENT,
  WISHLIST_CHANGED_EVENT,
};

export function slugify(value = "") {
  return slugifyData(value);
}

export function getHeroSlidesForCategory(selectedCategory) {
  return getHeroSlidesForCategoryData(selectedCategory);
}

export function findProductByTitle(categoryName, searchTitle) {
  return findProductByTitleData(categoryName, searchTitle);
}

export function findBrandByName(product, searchBrandName) {
  return findBrandByNameData(product, searchBrandName);
}

export function resolveCard(card) {
  return resolveCardData(card);
}

export function getProductsForType(productType = "") {
  return getProductsForTypeData(productType);
}

export function getRegisteredUser() {
  return getRegisteredUserData();
}

export function getCurrentUser() {
  return getCurrentUserData();
}

export function hasRegisteredUser() {
  return hasRegisteredUserData();
}

export function isUserLoggedIn() {
  return isUserLoggedInData();
}

export function getAuthState() {
  return getAuthStateData();
}

export function registerUser(user) {
  return registerUserData(user);
}

export function signInUser(credentials) {
  return signInUserData(credentials);
}

export function signOutUser() {
  return signOutUserData();
}

export function getAccountEntryRoute() {
  return getAccountEntryRouteData();
}

export function getAccountRedirectState(redirectTo = "/account-settings") {
  return getAccountRedirectStateData(redirectTo);
}

export function getCartItems() {
  return getCartItemsData();
}

export function getEnquiryItems() {
  return getEnquiryItemsData();
}

export function getWishlistItems() {
  return getWishlistItemsData();
}

export function addCartItem(payload) {
  return addCartItemData(payload);
}

export function updateCartItemQuantity(id, qty) {
  return updateCartItemQuantityData(id, qty);
}

export function removeCartItem(id) {
  return removeCartItemData(id);
}

export function clearCartItems() {
  return clearCartItemsData();
}

export function addEnquiryItem(payload) {
  return addEnquiryItemData(payload);
}

export function removeEnquiryItem(id) {
  return removeEnquiryItemData(id);
}

export function updateEnquiryItemQuantity(id, qty) {
  return updateEnquiryItemQuantityData(id, qty);
}

export function clearEnquiryItems() {
  return clearEnquiryItemsData();
}

export function addWishlistItem(payload) {
  return addWishlistItemData(payload);
}

export function removeWishlistItem(id) {
  return removeWishlistItemData(id);
}

export function clearWishlistItems() {
  return clearWishlistItemsData();
}

export function buildProductTypeNavigation(productType, selectedCategory = "") {
  return buildProductTypeNavigationData(productType, selectedCategory);
}

export function buildBrandNavigation(brandName = "") {
  return buildBrandNavigationData(brandName);
}

export function getVisibleNavbarCategoryCount(width = 0) {
  return getVisibleNavbarCategoryCountData(width);
}

export function getCategoryNavigationData() {
  return getCategoryNavigationDataData();
}

export function splitCategoryNavigationByWidth(categories, width = 0) {
  return splitCategoryNavigationByWidthData(categories, width);
}

export function getCategoryLandingData() {
  return getCategoryLandingDataData();
}

export function getFilteredMorePageCategories(bannerFilter = "") {
  return getFilteredMorePageCategoriesData(bannerFilter);
}

export function getBrandLandingData() {
  return getBrandLandingDataData();
}

export function buildBrandProductNavigation(item) {
  return buildBrandProductNavigationData(item);
}

export function getIndustrialDealsBannerConfig(filterKey = "") {
  return findIndustrialDealsBannerConfig(filterKey);
}



