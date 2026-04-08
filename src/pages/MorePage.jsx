import { useMemo, useState } from "react";
import { ChevronRight, LayoutGrid } from "lucide-react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import LandingPageShell from "../components/LandingPageShell";
import { buildProductTypeNavigation } from "../data/appCore";
import { getFilteredMorePageCategories } from "../data/appCore";

export default function MorePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const bannerFilter =
    location.state?.bannerFilter || searchParams.get("banner") || "";
  const categories = useMemo(
    () => getFilteredMorePageCategories(bannerFilter),
    [bannerFilter]
  );
  const [selectedCategoryKey, setSelectedCategoryKey] = useState(
    categories[0]?.key || ""
  );
  const [expandedCategories, setExpandedCategories] = useState({});
  const resolvedSelectedCategoryKey = categories.some(
    (category) => category.key === selectedCategoryKey
  )
    ? selectedCategoryKey
    : categories[0]?.key || "";

  const selectedCategory =
    categories.find((category) => category.key === resolvedSelectedCategoryKey) ||
    categories[0] ||
    null;
  const isExpanded = Boolean(
    selectedCategory?.key && expandedCategories[selectedCategory.key]
  );
  const visibleSubcategories = isExpanded
    ? selectedCategory?.subcategories || []
    : (selectedCategory?.subcategories || []).slice(0, 4);

  const handleViewProducts = (subcategory) => {
    const nextRoute = buildProductTypeNavigation(
      subcategory.label,
      selectedCategory?.label || ""
    );

    navigate(nextRoute.href, {
      state: nextRoute.state,
    });
  };

  const handleViewAll = () => {
    if (!selectedCategory?.key) return;

    setExpandedCategories((current) => ({
      ...current,
      [selectedCategory.key]: true,
    }));
  };

  return (
    <LandingPageShell
      railItems={categories}
      selectedKey={resolvedSelectedCategoryKey}
      onSelect={setSelectedCategoryKey}
      renderRailItem={({ item, isActive, onSelect }) => (
        <button
          key={item.key}
          type="button"
          onClick={onSelect}
          className={`flex w-full items-center justify-between rounded-[16px] px-4 py-3 text-left transition ${isActive
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
          <span className="text-[14px] font-semibold">{item.label}</span>
          <ChevronRight
            size={16}
            className={isActive ? "text-white" : "text-slate-400"}
          />
        </button>
      )}
    >
      {selectedCategory ? (
        <>
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-slate-100 text-slate-700">
                <LayoutGrid size={20} />
              </div>

              <div className="flex flex-col">
                <h2 className="text-[26px] font-bold text-slate-900">
                  {selectedCategory.label}
                </h2>
                <p className="text-[14px] text-slate-500">
                  {selectedCategory.subcategories.length} product types available
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {visibleSubcategories.map((subcategory) => (
              <article
                key={`${selectedCategory.key}-${subcategory.slug}`}
                className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-[18px] font-semibold leading-[1.35] text-slate-900">
                  {subcategory.label}
                </p>
                <p className="mt-2 min-h-[42px] text-[13px] leading-5 text-slate-500">
                  {subcategory.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleViewProducts(subcategory)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#111111] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#000000]"
                >
                  View products
                  <ChevronRight size={15} />
                </button>
              </article>
            ))}
          </div>

          {!isExpanded && selectedCategory.subcategories.length > 4 ? (
            <div className="mt-6">
              <button
                type="button"
                onClick={handleViewAll}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                View All
                <ChevronRight size={15} />
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="rounded-[18px] border border-slate-200 bg-[#fafafa] px-6 py-10 text-[15px] text-slate-600">
          No categories are available right now.
        </div>
      )}
    </LandingPageShell>
  );
}
