import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { categoryProducts } from "../data/storeData";
import { slugify } from "../data/appCore";
function RelatedProductsSection({ products, onProductClick }) {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    el.scrollTo({ left: 0, behavior: "auto" });
    updateScrollState();

    el.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [products, updateScrollState]);

  const scrollByCards = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    const amount = 280 * 2;
    el.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  if (!products.length) return null;

  return (
    <section className="mt-6">
      <div className="relative">
        <div
          ref={sliderRef}
          className="overflow-x-auto overflow-y-hidden pb-2 scroll-smooth"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="flex gap-4 pr-4 sm:gap-5">
            {products.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                onClick={() => onProductClick(item)}
                className="w-[220px] min-w-[220px] flex-shrink-0 cursor-pointer rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-sm transition hover:shadow-md sm:w-[240px] sm:min-w-[240px] xl:w-[260px] xl:min-w-[260px]"
              >
                <div className="relative flex h-[180px] items-center justify-center">
                  {item.badge && (
                    <div className="absolute left-0 top-0 rounded-md bg-[#111111] px-3 py-1 text-[12px] font-semibold text-white">
                      {item.badge}
                    </div>
                  )}

                  {item.discount && (
                    <div className="absolute right-0 top-0 rounded-md bg-[#374151] px-3 py-1 text-[12px] font-semibold text-white">
                      {item.discount}
                    </div>
                  )}

                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-[150px] w-auto object-contain"
                  />
                </div>

                <div className="mt-4">
                  <div className="text-[16px] font-bold text-[#111111]">
                    {item.price}
                    {item.oldPrice && (
                      <span className="ml-2 text-[14px] font-medium text-[#8b8b8b] line-through">
                        {item.oldPrice}
                      </span>
                    )}
                  </div>

                  {item.save && (
                    <div className="mt-1 text-[14px] font-semibold text-[#374151]">
                      {item.save}
                    </div>
                  )}

                  <h4 className="mt-3 min-h-[44px] line-clamp-2 text-[15px] leading-[1.45] text-[#333]">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollByCards("left")}
            className="absolute left-1 top-1/2 z-20 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollByCards("right")}
            className="absolute right-1 top-1/2 z-20 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product, isActive, onSelectCard, onRedirect }) {
  const [brandIndex, setBrandIndex] = useState(0);

  const brands = Array.isArray(product.brands) ? product.brands : [];
  const currentBrand = brands[brandIndex] || {};


  const handleCardClick = () => {
    onSelectCard(
      product.title,
      currentBrand.name || "",
      currentBrand.relatedProducts || []
    );

    onRedirect(product, currentBrand);
  };

  const prevBrand = (e) => {
    e.stopPropagation();
    if (!brands.length) return;

    const nextIndex = brandIndex === 0 ? brands.length - 1 : brandIndex - 1;
    const nextBrandData = brands[nextIndex] || {};

    setBrandIndex(nextIndex);

    onSelectCard(
      product.title,
      nextBrandData.name || "",
      nextBrandData.relatedProducts || []
    );
  };

  const nextBrand = (e) => {
    e.stopPropagation();
    if (!brands.length) return;

    const nextIndex = brandIndex === brands.length - 1 ? 0 : brandIndex + 1;
    const nextBrandData = brands[nextIndex] || {};

    setBrandIndex(nextIndex);

    onSelectCard(
      product.title,
      nextBrandData.name || "",
      nextBrandData.relatedProducts || []
    );
  };

  return (
    <div
      onClick={handleCardClick}
      className={`group cursor-pointer rounded-[12px] border p-5 transition hover:shadow-md ${
        isActive
          ? "border-[#111111] bg-white ring-2 ring-[#e5e7eb]"
          : "border-[#d8e1ea] bg-white hover:border-[#111111]"
      }`}
    >
      <div className="relative flex h-[180px] items-center justify-center">
        <div className="absolute right-0 top-0 inline-flex items-center gap-1 rounded-lg bg-[#374151] px-3 py-1 text-[12px] font-bold text-white shadow">
          <Tag size={13} />
          {product.discount}
        </div>

        <img
          src={currentBrand.image || ""}
          alt={product.title}
          className="max-h-[160px] w-auto object-contain transition duration-200 group-hover:scale-[1.03]"
        />
      </div>

      <h3 className="mt-4 min-h-[52px] text-center text-[17px] font-semibold leading-[1.25] text-[#333]">
        {product.title}
      </h3>

      <div className="mt-3 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prevBrand}
          className="text-slate-500 transition hover:text-black"
        >
          <ChevronLeft size={18} />
        </button>

        <img
          src={currentBrand.logo || ""}
          alt={currentBrand.name || ""}
          className="h-[22px] object-contain"
        />

        <button
          type="button"
          onClick={nextBrand}
          className="text-slate-500 transition hover:text-black"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default function FeaturedCategoryProducts({ selectedCategory = "OEM's" }) {
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  const products = useMemo(() => {
    return categoryProducts[selectedCategory] || [];
  }, [selectedCategory]);

  const firstProduct = products[0];
  const firstBrand = firstProduct?.brands?.[0];

  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [selectedRelatedProducts, setSelectedRelatedProducts] = useState(
    firstBrand?.relatedProducts || []
  );
  const [selectedMeta, setSelectedMeta] = useState({
    productTitle: firstProduct?.title || "",
    brandName: firstBrand?.name || "",
  });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);


  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    el.scrollTo({ left: 0, behavior: "auto" });
    updateScrollState();

    el.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [products, selectedCategory, updateScrollState]);

  const scrollByCards = (direction) => {
    const el = sliderRef.current;
    if (!el) return;

    const amount = 260 * 2;
    el.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handleMainProductRedirect = (product, brand) => {
    const categorySlug = slugify(selectedCategory);
    const productSlug = slugify(product?.title || "");

    navigate(`/category/${categorySlug}/product/${productSlug}`, {
      state: {
        selectedCategory,
        product,
        brand,
      },
    });
  };

  const handleRelatedRedirect = (item) => {
    const categorySlug = slugify(selectedCategory);
    const relatedSlug = slugify(item?.title || "");

    navigate(`/category/${categorySlug}/related/${relatedSlug}`, {
      state: {
        selectedCategory,
        product: item,
        parentProduct: selectedMeta.productTitle,
        brandName: selectedMeta.brandName,
      },
    });
  };

  if (!products.length) {
    return (
      <section className="w-full py-6">
        <div className="w-full px-3 sm:px-4 lg:px-4">
          <div className="rounded-[22px] bg-white p-10 text-center text-[18px] font-medium text-slate-700 shadow-sm">
            No products added yet for {selectedCategory}.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-6">
      <div className="w-full px-3 sm:px-4 lg:px-4">
        <div className="relative">
          <div
            ref={sliderRef}
            className="overflow-x-auto overflow-y-hidden scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className="flex gap-4 pr-4">
              {products.map((product, index) => (
                <div
                  key={`${selectedCategory}-${index}-${product.title}`}
                  className="w-[240px] min-w-[240px] flex-shrink-0"
                >
                  <ProductCard
                    product={product}
                    isActive={activeProductIndex === index}
                    onSelectCard={(productTitle, brandName, relatedProducts) => {
                      setActiveProductIndex(index);
                      setSelectedRelatedProducts(relatedProducts || []);
                      setSelectedMeta({
                        productTitle: productTitle || "",
                        brandName: brandName || "",
                      });
                    }}
                    onRedirect={handleMainProductRedirect}
                  />
                </div>
              ))}
            </div>
          </div>

          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByCards("left")}
              className="absolute left-1 top-1/2 z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByCards("right")}
              className="absolute right-1 top-1/2 z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#4b5563] shadow-lg transition hover:bg-white hover:text-black"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {selectedRelatedProducts.length > 0 && (
          <>
            <div className="mt-8 flex items-center justify-between gap-4">
              <h2 className="text-[22px] font-semibold text-[#1f2937]">
                {selectedMeta.brandName} related products for{" "}
                {selectedMeta.productTitle}
              </h2>
            </div>

            <RelatedProductsSection
              products={selectedRelatedProducts}
              onProductClick={handleRelatedRedirect}
            />
          </>
        )}
      </div>
    </section>
  );
}


