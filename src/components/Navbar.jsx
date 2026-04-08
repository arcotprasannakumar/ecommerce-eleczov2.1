import { useEffect, useMemo, useRef, useState } from "react";
import {
  MapPin,
  Search,
  ShoppingCart,
  Menu,
  ChevronDown,
  Package,
  FileText,
  Truck,
  Settings,
  Home,
  CreditCard,
  LogOut,
  MessageCircle,
  Phone,
  Building2,
  X,
  ClipboardList,
  User,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/AI LOGO (2).png";
import {
  accountMenuLinks,
  settingsLinks,
} from "../data/storeData";
import {
  CART_CHANGED_EVENT,
  ENQUIRY_CHANGED_EVENT,
  getCartItems,
  getEnquiryItems,
  AUTH_CHANGED_EVENT,
  getAccountRedirectState,
  getAuthState,
  signOutUser,
  buildBrandNavigation,
  buildProductTypeNavigation,
  getCategoryNavigationData,
  splitCategoryNavigationByWidth,
} from "../data/appCore";

/* =========================
   HELPERS
========================= *//* =========================
   HELPERS
========================= */
const TOTAL_COLUMNS = 4;
const ITEMS_PER_COLUMN = 11;

const slugify = (value = "") =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, "-")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const navIconMap = {
  Package,
  FileText,
  Truck,
  Settings,
  Home,
  CreditCard,
};

function splitIntoColumns(links, itemsPerColumn = ITEMS_PER_COLUMN) {
  const cols = [];
  for (let i = 0; i < links.length; i += itemsPerColumn) {
    cols.push({ links: links.slice(i, i + itemsPerColumn) });
  }
  return cols;
}

function getDisplaySections(item) {
  if (!item) return [];

  if (item.label === "Wires & Cables") {
    const allLinks = item.sections.flatMap((section) => section.links);
    return splitIntoColumns(allLinks, ITEMS_PER_COLUMN);
  }

  return item.sections;
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialAuthState = getAuthState();

  const [activeMenu, setActiveMenu] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const [showLocationBox, setShowLocationBox] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showEnquiryMenu, setShowEnquiryMenu] = useState(false);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showShopAllSidebar, setShowShopAllSidebar] = useState(false);
  const [activeSidebarCategory, setActiveSidebarCategory] = useState("");

  const [enquiryItems, setEnquiryItems] = useState(getEnquiryItems);
  const [cartItems, setCartItems] = useState(getCartItems);

  const [pincode, setPincode] = useState(
    localStorage.getItem("deliveryPincode") || "521228"
  );
  const [inputPincode, setInputPincode] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1536
  );

  const [isLoggedIn, setIsLoggedIn] = useState(initialAuthState.isLoggedIn);
  const [userData, setUserData] = useState(initialAuthState.currentUser || {});

  const locationRef = useRef(null);
  const accountRef = useRef(null);
  const modalContentRef = useRef(null);
  const enquiryRef = useRef(null);
  const cartRef = useRef(null);
  const desktopNavRef = useRef(null);
  function closeSignInModal() {
    setShowSignInModal(false);
  }

  function syncAuthFromStorage() {
    const authState = getAuthState();
    setIsLoggedIn(authState.isLoggedIn);
    setUserData(authState.currentUser || {});
  }

  function syncCollectionsFromStorage() {
    setCartItems(getCartItems());
    setEnquiryItems(getEnquiryItems());
  }

  function openLoginPage(mode = "signin") {
    closeSignInModal();
    navigate("/login", {
      state: {
        mode,
        redirectTo: location.pathname === "/login" ? "/" : location.pathname,
      },
    });
  }
  function openRegisterPage() {
    closeSignInModal();
    navigate("/register", {
      state: {
        redirectTo: location.pathname === "/register" ? "/" : location.pathname,
      },
    });
  }

  function redirectToLogin(redirectTo = location.pathname) {
    setShowAccountMenu(false);
    setShowEnquiryMenu(false);
    setShowCartMenu(false);
    setMobileMenuOpen(false);
    closeSignInModal();
    const nextRoute = getAccountRedirectState(redirectTo === "/login" ? "/" : redirectTo);
    navigate(nextRoute.path, { state: nextRoute.state });
  }

  function ensureProtectedAccess(redirectTo) {
    if (isLoggedIn) return true;
    redirectToLogin(redirectTo);
    return false;
  }
  function closeShopAllSidebar() {
    setShowShopAllSidebar(false);
  }

  function handleShopAllClick() {
    setActiveMenu(null);
    setHoveredCategory(null);
    setActiveCategory(null);
    setShowLocationBox(false);
    setShowAccountMenu(false);
    setShowEnquiryMenu(false);
    setShowCartMenu(false);
    setActiveSidebarCategory(categoryMenus[0]?.label || "");
    setShowShopAllSidebar(true);
  }

  function closeDesktopCategoryMenus() {
    setHoveredCategory(null);
    setActiveCategory(null);
  }

  function handleDesktopCategoryHover(item) {
    if (!item?.sections?.length || activeCategory) return;
    setHoveredCategory(item.label);
  }

  function handleDesktopCategoryClick(item) {
    if (item?.label === "Shop by Brands" && item?.route) {
      navigate(item.route);
      setActiveMenu(null);
      closeDesktopCategoryMenus();
      return;
    }

    if (!item?.sections?.length) {
      handleMenuMainClick(item);
      closeDesktopCategoryMenus();
      return;
    }

    setHoveredCategory(null);
    setActiveCategory((current) => (current === item.label ? null : item.label));
  }

  const navigationData = useMemo(() => getCategoryNavigationData(), []);
  const { shopAllItem, brandItem, moreItem, categories } = navigationData;
  const { visibleCategories } = useMemo(
    () => splitCategoryNavigationByWidth(categories, viewportWidth),
    [categories, viewportWidth]
  );
  const desktopDropdownItems = useMemo(
    () => [...visibleCategories, brandItem].filter((item) => item?.sections?.length),
    [visibleCategories, brandItem]
  );

  const visibleDesktopCategory = activeCategory || hoveredCategory;
  const activeItem = useMemo(
    () =>
      desktopDropdownItems.find((item) => item.label === visibleDesktopCategory) ||
      null,
    [desktopDropdownItems, visibleDesktopCategory]
  );

  const hasDropdown = !!activeItem?.sections?.length;
  const displaySections = getDisplaySections(activeItem);

  const shopAllMenu = shopAllItem;
  const categoryMenus = categories;
  const centerMenus = visibleCategories;
  const rightMenus = [brandItem, moreItem].filter(Boolean);
  const mobileMenuItems = [shopAllItem, ...categories, brandItem, moreItem].filter(Boolean);
  const activeSidebarMenu =
    categoryMenus.find((item) => item.label === activeSidebarCategory) ||
    categoryMenus[0] ||
    null;
  const cartItemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.qty || 0), 0),
    [cartItems]
  );
  const enquiryItemCount = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + (item.qty || 0), 0),
    [enquiryItems]
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationBox(false);
      }

      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setShowAccountMenu(false);
      }

      if (enquiryRef.current && !enquiryRef.current.contains(event.target)) {
        setShowEnquiryMenu(false);
      }

      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setShowCartMenu(false);
      }

      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target)) {
        closeDesktopCategoryMenus();
      }

      if (
        showSignInModal &&
        modalContentRef.current &&
        !modalContentRef.current.contains(event.target)
      ) {
        closeSignInModal();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showSignInModal]);

  useEffect(() => {
    function handleAuthChange() {
      syncAuthFromStorage();
    }

    window.addEventListener("storage", handleAuthChange);
    window.addEventListener(AUTH_CHANGED_EVENT, handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener(AUTH_CHANGED_EVENT, handleAuthChange);
    };
  }, []);

  useEffect(() => {
    function handleCollectionChange() {
      syncCollectionsFromStorage();
    }

    window.addEventListener("storage", handleCollectionChange);
    window.addEventListener(CART_CHANGED_EVENT, handleCollectionChange);
    window.addEventListener(ENQUIRY_CHANGED_EVENT, handleCollectionChange);

    return () => {
      window.removeEventListener("storage", handleCollectionChange);
      window.removeEventListener(CART_CHANGED_EVENT, handleCollectionChange);
      window.removeEventListener(ENQUIRY_CHANGED_EVENT, handleCollectionChange);
    };
    }, []);

  useEffect(() => {
    function handleResize() {
      setViewportWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (
      activeCategory &&
      !desktopDropdownItems.some((item) => item.label === activeCategory)
    ) {
      setActiveCategory(null);
    }

    if (
      hoveredCategory &&
      !desktopDropdownItems.some((item) => item.label === hoveredCategory)
    ) {
      setHoveredCategory(null);
    }
  }, [activeCategory, hoveredCategory, desktopDropdownItems]);

  const handleMenuMainClick = (item) => {
    const route = item.route;
    setActiveMenu(item.sections?.length ? item.label : null);

    if (!item.sections?.length && route) {
      navigate(route);
      setMobileMenuOpen(false);
    }
  };

  const handleDropdownItemClick = (parentLabel, link) => {
    if (parentLabel === "Shop by Brands") {
      const nextRoute = buildBrandNavigation(link);
      navigate(nextRoute.href, { state: nextRoute.state });
      setActiveMenu(null);
      closeDesktopCategoryMenus();
      setMobileMenuOpen(false);
      return;
    }

    if (link.toLowerCase() === "see more") {
      const parentItem = categoryMenus.find((item) => item.label === parentLabel);
      navigate(parentItem?.route || `/category/${slugify(parentLabel)}`);
      setActiveMenu(null);
      closeDesktopCategoryMenus();
      setMobileMenuOpen(false);
      return;
    }

    const productName = link.includes(" - ")
      ? link.split(" - ")[0].trim()
      : link.trim();

    const nextRoute = buildProductTypeNavigation(productName, parentLabel);
    navigate(nextRoute.href, {
      state: nextRoute.state,
    });

    setActiveMenu(null);
    closeDesktopCategoryMenus();
    setMobileMenuOpen(false);
  };

  
  function handleSidebarMenuNavigate(item) {
    const route = item.route;
    if (!route) return;
    navigate(route);
    setShowShopAllSidebar(false);
    setMobileMenuOpen(false);
  }

  function handleShopAllLinkClick(parentLabel, link) {
    handleDropdownItemClick(parentLabel, link);
    setShowShopAllSidebar(false);
  }
  const handleUpdateLocation = () => {
    if (!inputPincode.trim()) return;
    const newPincode = inputPincode.trim();
    setPincode(newPincode);
    localStorage.setItem("deliveryPincode", newPincode);
    setShowLocationBox(false);
    setInputPincode("");
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setShowAccountMenu(false);
    setUserData({});
    signOutUser();
  };

  const handleSearch = () => {
    const value = searchQuery.trim();
    if (!value) return;
    navigate(`/search?query=${encodeURIComponent(value)}`);
    setMobileMenuOpen(false);
  };

  const displayUserName =
    userData.name || userData.mobile || userData.email || "My Account";
  const userInitial =
    isLoggedIn && displayUserName
      ? displayUserName.charAt(0).toUpperCase()
      : "";

  const renderMenuButton = (item, extraClass = "") => {
    const isShopAll = item.label === "Shop All";
    const isActive = isShopAll
      ? showShopAllSidebar
      : visibleDesktopCategory === item.label;
    const hasDrop = item.sections && item.sections.length > 0;

    return (
      <div
        key={item.label}
        className={`shrink-0 ${extraClass}`}
        onMouseEnter={() => hasDrop && !isShopAll && handleDesktopCategoryHover(item)}
      >
        <button
          type="button"
          onClick={() =>
            isShopAll ? handleShopAllClick() : handleDesktopCategoryClick(item)
          }
          className={`flex h-[42px] items-center gap-[4px] whitespace-nowrap border-b-2 px-0 text-[11px] font-medium transition ${
            isActive
              ? "border-slate-900 text-slate-900"
              : "border-transparent text-slate-700 hover:border-slate-900 hover:text-slate-900"
          }`}
        >
          {item.icon === "menu" && (
            <Menu size={15} strokeWidth={2.2} className="shrink-0" />
          )}
          <span className="whitespace-nowrap">{item.label}</span>
          {hasDrop && !isShopAll && (
            <ChevronDown
              size={12}
              className={`shrink-0 transition ${
                isActive ? "rotate-180 text-slate-900" : ""
              }`}
            />
          )}
        </button>
      </div>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="border-b border-slate-200">
          <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex min-h-[88px] items-center gap-4 lg:gap-6">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
              >
                <Menu size={20} />
              </button>

              <div className="w-[168px] shrink-0 lg:w-[188px]">
                <Link to="/" className="relative flex h-[64px] items-center overflow-hidden">
                  <img
                    src={logo}
                    alt="Arcot Logo"
                    className="h-[112px] w-auto object-contain"
                  />
                  <span className="absolute bottom-0 left-0 text-[10px] text-slate-500">
                    Premium Electrical Marketplace
                  </span>
                </Link>
              </div>

              <div ref={locationRef} className="relative hidden lg:block lg:w-[220px] xl:w-[240px]">
                <button
                  type="button"
                  onClick={() => setShowLocationBox((prev) => !prev)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-slate-300 hover:bg-white"
                >
                  <MapPin
                    className="shrink-0 text-[#111827]"
                    size={24}
                    strokeWidth={1.9}
                  />

                  <div className="min-w-0 leading-tight">
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-slate-500">
                      Delivery
                    </p>
                    <p className="truncate text-[15px] font-semibold text-[#111827]">
                      {pincode}
                    </p>
                  </div>

                  <ChevronDown
                    size={16}
                    className={`ml-auto shrink-0 text-[#111827] transition-transform duration-200 ${
                      showLocationBox ? "rotate-180" : ""
                    }`}
                    strokeWidth={2.2}
                  />
                </button>

                {showLocationBox && (
                  <div className="absolute left-0 top-[calc(100%+10px)] z-50 w-[340px] rounded-[14px] border border-slate-200 bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.16)]">
                    <h3 className="text-[20px] font-semibold text-black">
                      Change Location
                    </h3>

                    <input
                      type="text"
                      value={inputPincode}
                      onChange={(e) => setInputPincode(e.target.value)}
                      placeholder="Enter pincode"
                      className="mt-4 h-[52px] w-full rounded-[10px] border border-[#d1d5db] bg-white px-4 text-[16px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#6b7280] focus:ring-2 focus:ring-[#e5e7eb]"
                    />

                    <button
                      type="button"
                      onClick={handleUpdateLocation}
                      className="mt-4 h-[52px] w-full rounded-[10px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#000000]"
                    >
                      Update Location
                    </button>
                  </div>
                )}
              </div>

              <div className="flex h-12 min-w-0 flex-1 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 lg:max-w-none">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
                  placeholder="Enter Keyword, Model No, Product Name"
                  className="h-full w-full min-w-0 bg-transparent text-sm outline-none"
                />
                <button type="button" onClick={handleSearch} className="shrink-0">
                  <Search size={20} className="ml-auto text-gray-500" />
                </button>
              </div>

              <div className="hidden shrink-0 items-center gap-2 xl:gap-3 lg:flex">
                <div ref={accountRef} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      if (isLoggedIn) {
                        setShowAccountMenu((prev) => !prev);
                        return;
                      }

                      const nextRoute = getAccountRedirectState("/account-settings");
                      navigate(nextRoute.path, { state: nextRoute.state });
                    }}
                    className="flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-slate-50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111827] text-[18px] font-semibold text-white">
                      {isLoggedIn ? (
                        userInitial
                      ) : (
                        <User size={18} strokeWidth={2.2} />
                      )}
                    </div>

                    <div className="text-left leading-tight">
                      <p className="text-[15px] font-semibold text-[#111827]">
                        {isLoggedIn ? displayUserName : "Sign In"}
                      </p>
                      <p className="text-[13px] font-medium text-[#111827]">
                        {isLoggedIn
                          ? userData.email || userData.mobile
                          : "My Account"}
                      </p>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`text-[#111827] transition-transform ${
                        showAccountMenu ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isLoggedIn && showAccountMenu && (
                    <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[460px] overflow-hidden rounded-[20px] border border-slate-300 bg-white shadow-[0_16px_35px_rgba(15,23,42,0.18)]">
                      <div className="bg-[#111827] px-4 py-4 text-white">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(255,255,255,0.18)] text-[30px] font-semibold text-white">
                              {userInitial}
                            </div>

                            <div className="pt-0.5">
                              <h3 className="text-[18px] font-semibold leading-none">
                                {displayUserName}
                              </h3>
                              <p className="mt-1.5 text-[14px] font-medium leading-none text-white/95">
                                Personal account
                              </p>
                              <p className="mt-2 text-[13px] text-white/95">
                                {userData.email || userData.mobile}
                              </p>
                            </div>
                          </div>

                          <div className="rounded-full bg-[#1f2937] px-3 py-1 text-[13px] font-semibold">
                            B2C
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="rounded-2xl bg-[#f3f4f6] px-4 py-3.5">
                          <div className="flex items-start gap-3">
                            <div className="pt-1 text-slate-500">
                              <Building2 size={22} strokeWidth={1.8} />
                            </div>

                            <div>
                              <h4 className="text-[15px] font-semibold text-slate-700">
                                Upgrade to Business Account
                              </h4>
                              <p className="mt-1 text-[13px] font-medium text-slate-700">
                                Get GST claim and refund benefits
                              </p>

                              <Link
                                to="/convert-to-b2b"
                                className="mt-3 inline-flex rounded-xl bg-slate-900 px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-slate-800"
                              >
                                Convert to B2B
                              </Link>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <Link
                            to="/my-orders"
                            className="rounded-2xl bg-[#f3f4f6] px-4 py-3 text-center transition hover:bg-[#e5e7eb]"
                          >
                            <p className="text-[18px] font-semibold text-[#111827]">
                              {enquiryItemCount}
                            </p>
                            <p className="text-[13px] font-semibold text-slate-600">
                              Orders
                            </p>
                          </Link>

                          <Link
                            to="/my-enquiries"
                            className="rounded-2xl bg-[#f3f4f6] px-4 py-3 text-center transition hover:bg-[#e5e7eb]"
                          >
                            <p className="text-[18px] font-semibold text-[#374151]">
                              0
                            </p>
                            <p className="text-[13px] font-semibold text-slate-600">
                              Enquiries
                            </p>
                          </Link>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-[15px] font-bold text-black">
                              MY ACCOUNT
                            </h4>

                            <div className="mt-3 space-y-3">
                              {accountMenuLinks.map((item) => {
                                const Icon = navIconMap[item.icon] || User;
                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    className="flex items-center gap-3 text-[13px] font-semibold text-slate-600 transition hover:text-[#111827]"
                                  >
                                    <Icon
                                      size={18}
                                      strokeWidth={1.8}
                                      className="text-slate-400"
                                    />
                                    <span>{item.label}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-[15px] font-bold text-black">
                              SETTINGS
                            </h4>

                            <div className="mt-3 space-y-3">
                              {settingsLinks.map((item) => {
                                const Icon = navIconMap[item.icon] || User;
                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    className="flex items-center gap-3 text-[13px] font-semibold text-slate-600 transition hover:text-[#111827]"
                                  >
                                    <Icon
                                      size={18}
                                      strokeWidth={1.8}
                                      className="text-slate-400"
                                    />
                                    <span>{item.label}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-slate-200 pt-3">
                          <h4 className="text-[15px] font-bold text-black">
                            Support
                          </h4>

                          <div className="mt-3 flex items-center gap-6">
                            <Link
                              to="/support/whatsapp"
                              className="flex items-center gap-2 text-[13px] font-medium text-[#374151] transition hover:opacity-80"
                            >
                              <MessageCircle size={18} strokeWidth={1.8} />
                              <span>WhatsApp</span>
                            </Link>

                            <Link
                              to="/support/call"
                              className="flex items-center gap-2 text-[13px] font-medium text-[#374151] transition hover:opacity-80"
                            >
                              <Phone size={18} strokeWidth={1.8} />
                              <span>Call Support</span>
                            </Link>
                          </div>
                        </div>

                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={handleSignOut}
                            className="flex h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-400 text-[14px] font-medium text-slate-700 transition hover:bg-slate-100"
                          >
                            <LogOut size={18} strokeWidth={1.8} />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div ref={enquiryRef} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      if (!ensureProtectedAccess("/my-enquiries")) return;
                      navigate("/my-enquiries");
                      setShowEnquiryMenu(false);
                      setShowCartMenu(false);
                    }}
                    className="relative flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-slate-50"
                  >
                    <div className="relative">
                      <ClipboardList
                        className="text-[#111827]"
                        size={30}
                        strokeWidth={1.8}
                      />
                      <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#374151] px-1 text-[11px] font-bold text-white">
                        {enquiryItemCount}
                      </span>
                    </div>

                    <div className="text-left leading-tight">
                      <p className="text-[15px] font-semibold text-[#111827]">
                        Enquiry
                      </p>
                      <p className="text-[13px] font-medium text-[#111827]">
                        And Quotation
                      </p>
                    </div>
                  </button>

                  {showEnquiryMenu && (
                    <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[260px] rounded-[12px] border border-slate-200 bg-white px-3 py-3 shadow-[0_8px_20px_rgba(15,23,42,0.12)]">
                      <h3 className="text-[14px] font-semibold text-[#111827]">
                        Enquiry ({enquiryItemCount})
                      </h3>

                      <div className="flex min-h-[60px] flex-col items-center justify-center">
                        <ClipboardList
                          className="text-[#111827]"
                          size={26}
                          strokeWidth={1.7}
                        />

                        <p className="mt-2 text-[13px] font-semibold text-[#111827]">
                          No items
                        </p>

                        <p className="text-center text-[11px] text-[#9aaa9e]">
                          Add products to request quotes
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div ref={cartRef} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      if (!ensureProtectedAccess("/cart")) return;
                      navigate("/cart");
                      setShowCartMenu(false);
                      setShowEnquiryMenu(false);
                    }}
                    className="relative flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-slate-50"
                  >
                    <div className="relative">
                      <ShoppingCart
                        className="text-[#111827]"
                        size={30}
                        strokeWidth={1.8}
                      />
                      <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#374151] px-1 text-[11px] font-bold text-white">
                        {cartItemCount}
                      </span>
                    </div>

                    <div className="text-left leading-tight">
                      <p className="text-[15px] font-semibold text-[#111827]">
                        {cartItemCount} {cartItemCount === 1 ? "item" : "items"}
                      </p>
                      <p className="text-[13px] font-medium text-[#111827]">
                        Cart
                      </p>
                    </div>
                  </button>

                  {showCartMenu && (
                    <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[260px] rounded-[12px] border border-slate-200 bg-white px-3 py-3 shadow-[0_8px_20px_rgba(15,23,42,0.12)]">
                      <h3 className="text-[14px] font-semibold text-[#111827]">
                        Cart ({cartItemCount})
                      </h3>

                      <div className="flex min-h-[60px] flex-col items-center justify-center">
                        <ShoppingCart
                          className="text-[#111827]"
                          size={26}
                          strokeWidth={1.7}
                        />

                        <p className="mt-2 text-[13px] font-semibold text-[#111827]">
                          No items
                        </p>

                        <p className="text-center text-[11px] text-[#9aaa9e]">
                          Add products to continue
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav
          ref={desktopNavRef}
          className="relative hidden border-b border-slate-200 bg-white lg:block"
          onMouseLeave={() => setHoveredCategory(null)}
        >
          <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="grid h-[48px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6">
              <div className="flex items-center justify-start border-r border-slate-200 pr-6">
                {shopAllMenu ? renderMenuButton(shopAllMenu) : null}
              </div>

              <div className="flex min-w-0 items-center justify-center gap-5 xl:gap-7">
                {centerMenus.map((item) => renderMenuButton(item))}
              </div>

              <div className="flex items-center justify-end gap-5 border-l border-slate-200 pl-6 xl:gap-7">
                {rightMenus.map((item) => renderMenuButton(item))}
              </div>
            </div>
          </div>

          {hasDropdown && (
            <div className="absolute top-full z-50 w-full">
              <div className="mx-auto max-w-[1540px] px-4 sm:px-6 lg:px-8 xl:px-10">
                <div className="overflow-hidden border border-slate-200 border-t-0 bg-white shadow-[0_10px_26px_rgba(15,23,42,0.10)]">
                  <div
                    className="grid min-h-[405px]"
                    style={{
                      gridTemplateColumns: `repeat(${TOTAL_COLUMNS}, auto)`,
                    }}
                  >
                    {Array.from({ length: TOTAL_COLUMNS }).map((_, index) => {
                      const section = displaySections[index];

                      const bgClass = section
                        ? index % 2 === 0
                          ? "bg-white"
                          : "bg-[#f3f3f3]"
                        : "bg-white";

                      return (
                        <div
                          key={`${activeItem?.label || "menu"}-${index}`}
                          className={`min-w-[265px] px-6 py-4 ${bgClass}`}
                        >
                          {section ? (
                            <ul className="space-y-[15px]">
                              {section.links.map((link, linkIndex) => (
                                <li
                                  key={`${link}-${linkIndex}`}
                                  onClick={() =>
                                    handleDropdownItemClick(activeItem.label, link)
                                  }
                                  className={`cursor-pointer whitespace-nowrap text-[14px] leading-[1.35] text-slate-900 transition hover:text-black ${
                                    linkIndex === 0 ? "font-bold" : "font-medium"
                                  }`}
                                >
                                  {link}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </nav>
                {showShopAllSidebar && (
          <div className="fixed inset-0 z-[120]">
            <button
              type="button"
              aria-label="Close shop all sidebar"
              onClick={closeShopAllSidebar}
              className="absolute inset-0 bg-black/35"
            />

            <aside className="absolute left-0 top-0 flex h-screen w-[430px] max-w-[92vw] flex-col border-r border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]">
              <div className="flex items-start justify-between border-b border-slate-200 bg-white px-6 py-5">
                <div>
                  <p className="text-[18px] font-semibold text-slate-900">Shop All</p>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    Browse all categories and brands
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeShopAllSidebar}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-[#f8f8f8] px-4 py-5 sm:px-5">
                <section>
                  <h3 className="mb-3 px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                    Categories
                  </h3>
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {categoryMenus.map((item) => {
                      const isSelected = activeSidebarMenu?.label === item.label;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setActiveSidebarCategory(item.label)}
                          className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
                            isSelected
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {activeSidebarMenu && (
                  <section className="mt-5 rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
                    <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <p className="text-[16px] font-semibold text-slate-900">
                          {activeSidebarMenu.label}
                        </p>
                        <p className="mt-1 text-[12px] text-slate-500">
                          Browse products in this category
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSidebarMenuNavigate(activeSidebarMenu)}
                        className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                      >
                        View all
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {activeSidebarMenu.sections
                        .flatMap((section) => section.links)
                        .map((link, index) => (
                          <button
                            key={`${activeSidebarMenu.label}-${link}-${index}`}
                            type="button"
                            onClick={() => handleShopAllLinkClick(activeSidebarMenu.label, link)}
                            className={`rounded-xl border px-3 py-2 text-left text-[13px] transition ${
                              link.toLowerCase() === "see more"
                                ? "border-slate-300 bg-slate-50 font-semibold text-slate-800 hover:border-slate-400"
                                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                            }`}
                          >
                            {link}
                          </button>
                        ))}
                    </div>
                  </section>
                )}

                {brandItem && (
                  <section className="mt-5 rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                          Brands
                        </h3>
                        <p className="mt-1 text-[12px] text-slate-500">
                          Popular brands available across Arcot
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSidebarMenuNavigate(brandItem)}
                        className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                      >
                        View all
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {brandItem.sections.flatMap((section) => section.links).map((brand, index) => (
                        <button
                          key={`${brand}-${index}`}
                          type="button"
                          onClick={() => handleShopAllLinkClick(brandItem.label, brand)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-[13px] font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </aside>
          </div>
        )}


        {mobileMenuOpen && (
          <div className="border-b border-slate-200 bg-white lg:hidden">
            <div className="space-y-3 px-4 py-4">
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-3 flex items-center gap-3">
                  <MapPin className="text-[#111827]" size={22} />
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      {pincode}
                    </p>
                    <p className="text-xs text-slate-500">Delivery Location</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputPincode}
                    onChange={(e) => setInputPincode(e.target.value)}
                    placeholder="Enter pincode"
                    className="h-11 flex-1 rounded-xl border border-slate-300 px-3 text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleUpdateLocation}
                    className="rounded-xl bg-[#111111] px-4 text-sm font-semibold text-white"
                  >
                    Update
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-3">
                {mobileMenuItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-100 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (item.label === "Shop All") {
                          handleShopAllClick();
                          setMobileMenuOpen(false);
                        } else if (item.label === "Shop by Brands" && item.route) {
                          navigate(item.route);
                          setActiveMenu(null);
                          setMobileMenuOpen(false);
                        } else if (item.sections?.length) {
                          setActiveMenu((prev) =>
                            prev === item.label ? null : item.label
                          );
                        } else {
                          handleMenuMainClick(item);
                        }
                      }}
                      className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-[#111111]"
                    >
                      <span>{item.label}</span>
                      {item.sections?.length ? (
                        <ChevronDown
                          size={16}
                          className={`transition ${
                            activeMenu === item.label ? "rotate-180" : ""
                          }`}
                        />
                      ) : null}
                    </button>

                    {activeMenu === item.label && item.sections?.length > 0 && (
                      <div className="pb-3 pl-2">
                        {getDisplaySections(item).map((section, sectionIndex) => (
                          <div key={sectionIndex} className="mb-3">
                            {section.links.map((link, linkIndex) => (
                              <button
                                key={`${link}-${linkIndex}`}
                                type="button"
                                onClick={() =>
                                  handleDropdownItemClick(item.label, link)
                                }
                                className={`block py-1 text-left text-sm ${
                                  linkIndex === 0
                                    ? "font-semibold text-slate-900"
                                    : "text-slate-600"
                                }`}
                              >
                                {link}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/my-orders"
                  onClick={(event) => {
                    if (!ensureProtectedAccess("/my-orders")) {
                      event.preventDefault();
                      return;
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-medium text-slate-700"
                >
                  My Orders
                </Link>
                <Link
                  to="/my-enquiries"
                  onClick={(event) => {
                    if (!ensureProtectedAccess("/my-enquiries")) {
                      event.preventDefault();
                      return;
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-medium text-slate-700"
                >
                  My Enquiries
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

            {showSignInModal && (
        <div className="fixed inset-0 z-[100] bg-black/35 px-4 py-20 lg:px-6">
          <div
            ref={modalContentRef}
            className="ml-auto w-full max-w-[360px] overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.22)]"
          >
            <div className="bg-[#111827] px-5 py-4 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[19px] font-semibold leading-tight">
                    Welcome To Arcot
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-white/90">
                    Indian&apos;s Largest Electrical Store!
                  </p>
                </div>
                <div className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
                  Account
                </div>
              </div>
            </div>

            <div className="border-b border-slate-200 px-5 py-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-[16px] font-semibold text-slate-900">
                    My Account
                  </h2>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    Access orders, support, and account tools.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeSignInModal}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="px-5 py-4">
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openLoginPage("signin")}
                    className="flex h-10 w-full items-center justify-center rounded-[10px] bg-[#111111] px-4 text-[13px] font-semibold text-white transition hover:bg-[#000000]"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={openRegisterPage}
                    className="flex h-10 w-full items-center justify-center rounded-[10px] border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    Create Account
                  </button>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                    Quick Access
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <Link
                      to="/convert-to-b2b"
                      onClick={closeSignInModal}
                      className="flex w-full items-start gap-3 rounded-[10px] border border-slate-200 px-3 py-2.5 text-left transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <Building2 size={16} className="mt-0.5 shrink-0 text-[#111111]" />
                      <div>
                        <p className="text-[13px] font-medium text-slate-800">
                          Create a Business Account
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Get started with account access for business buying.
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/about"
                      onClick={closeSignInModal}
                      className="flex items-start gap-3 rounded-[10px] border border-slate-200 px-3 py-2.5 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <ClipboardList size={16} className="mt-0.5 shrink-0 text-[#111111]" />
                      <div>
                        <p className="text-[13px] font-medium text-slate-800">
                          About Us
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          57 Years of Legacy with Vision
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                    Support
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <a
                      href="https://wa.me/919090903837"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-[10px] border border-slate-200 px-3 py-2.5 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <MessageCircle size={16} className="shrink-0 text-[#374151]" />
                      <p className="text-[13px] text-slate-700">Chat on WhatsApp</p>
                    </a>
                    <a
                      href="tel:+919090903837"
                      className="flex items-center gap-3 rounded-[10px] border border-slate-200 px-3 py-2.5 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <Phone size={16} className="shrink-0 text-[#111111]" />
                      <p className="text-[13px] text-slate-700">Call: +919090903837</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}































































