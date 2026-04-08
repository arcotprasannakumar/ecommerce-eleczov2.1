import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getHeroSlidesForCategory, slugify } from "../data/appCore";

export default function HeroSection({ selectedCategory = "OEM's" }) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const filteredSlides = getHeroSlidesForCategory(selectedCategory) || [];
  const activeIndex = current >= filteredSlides.length ? 0 : current;
  const activeSlide = filteredSlides[activeIndex] || null;

  const prevSlide = () => {
    if (filteredSlides.length <= 1) return;

    setCurrent((prev) => {
      const safeIndex = prev >= filteredSlides.length ? 0 : prev;
      return safeIndex === 0 ? filteredSlides.length - 1 : safeIndex - 1;
    });
  };

  const nextSlide = () => {
    if (filteredSlides.length <= 1) return;

    setCurrent((prev) => {
      const safeIndex = prev >= filteredSlides.length ? 0 : prev;
      return safeIndex === filteredSlides.length - 1 ? 0 : safeIndex + 1;
    });
  };

  const handleBannerClick = (slide) => {
    if (!slide?.productTitle) return;

    const targetCategory = selectedCategory || slide.selectedCategory;

    if (!targetCategory) return;

    const query = new URLSearchParams({
      source: "heroBanner",
      selectedCategory: targetCategory,
      productTitle: slide.productTitle,
      filterType: slide.filterType || "",
      filterValue: slide.filterValue || "",
    }).toString();

    navigate(
      "/category/" +
        slugify(targetCategory) +
        "/product/" +
        slugify(slide.productTitle) +
        "?" +
        query,
      {
        state: {
          source: "heroBanner",
          selectedCategory: targetCategory,
          productTitle: slide.productTitle,
          filterType: slide.filterType,
          filterValue: slide.filterValue,
        },
      }
    );
  };

  useEffect(() => {
    if (filteredSlides.length <= 1) return undefined;

    const timer = setInterval(() => {
      setCurrent((prev) => {
        const safeIndex = prev >= filteredSlides.length ? 0 : prev;
        return safeIndex === filteredSlides.length - 1 ? 0 : safeIndex + 1;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [filteredSlides.length]);

  if (!activeSlide) return null;

  return (
    <section className="w-full bg-white">
      <div className="relative h-[320px] overflow-hidden">
        <button
          key={activeSlide.id}
          type="button"
          onClick={() => handleBannerClick(activeSlide)}
          className="block h-full w-full text-left"
          aria-label={activeSlide.title || "Open banner products"}
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.title || "banner"}
            className="block h-full w-full object-cover"
          />
        </button>

        {filteredSlides.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition hover:bg-white/30"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition hover:bg-white/30"
            >
              <ChevronRight size={20} />
            </button>
          </>
        ) : null}
      </div>
    </section>
  );
}
