import { useMemo, useState } from "react";
import { ChevronRight, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LandingPageShell from "../components/LandingPageShell";
import {
  buildBrandProductNavigation,
  getBrandLandingData,
} from "../data/appCore";

export default function ShopByBrandsPage() {
  const navigate = useNavigate();
  const brands = useMemo(() => getBrandLandingData(), []);
  const [selectedBrandKey, setSelectedBrandKey] = useState(brands[0]?.key || "");
  const [expandedGroupKey, setExpandedGroupKey] = useState("");

  const selectedBrand =
    brands.find((brand) => brand.key === selectedBrandKey) || brands[0] || null;
  const expandedGroup =
    selectedBrand?.groups.find((group) => group.key === expandedGroupKey) || null;

  const handleViewProducts = (item) => {
    const nextRoute = buildBrandProductNavigation(item);

    navigate(nextRoute.href, {
      state: nextRoute.state,
    });
  };

  const handleGroupClick = (groupKey) => {
    setExpandedGroupKey((current) => (current === groupKey ? "" : groupKey));
  };

  return (
    <LandingPageShell
      railItems={brands}
      selectedKey={selectedBrand?.key || ""}
      onSelect={(nextKey) => {
        setSelectedBrandKey(nextKey);
        setExpandedGroupKey("");
      }}
      renderRailItem={({ item, isActive, onSelect }) => (
        <button
          key={item.key}
          type="button"
          onClick={onSelect}
          className={`flex w-full items-center gap-3 rounded-[16px] px-4 py-3 text-left transition ${isActive
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-slate-100">
            {item.image ? (
              <img
                src={item.image}
                alt={item.label}
                className="h-full w-full object-cover"
              />
            ) : (
              <LayoutGrid size={16} />
            )}
          </span>
          <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">
            {item.label}
          </span>
          <ChevronRight
            size={16}
            className={`shrink-0 ${isActive ? "text-white" : "text-slate-400"}`}
          />
        </button>
      )}
    >
      {selectedBrand ? (
        <>
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4">
              {/* Brand Image */}
              <div className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] bg-slate-100 text-slate-700">
                {selectedBrand.image ? (
                  <img
                    src={selectedBrand.image}
                    alt={selectedBrand.label}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <LayoutGrid size={20} />
                )}
              </div>

              {/* Brand Text */}
              <div className="flex flex-col">
                <h2 className="text-[26px] font-bold text-slate-900">
                  {selectedBrand.label}
                </h2>
                <p className="text-[14px] text-slate-500">
                  {selectedBrand.groups.length} brand categories available
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {selectedBrand.groups.map((group) => {
                const isExpanded = expandedGroup?.key === group.key;

                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => handleGroupClick(group.key)}
                    className={`rounded-[18px] border p-5 text-left shadow-sm transition ${isExpanded
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                  >
                    <p className="text-[18px] font-semibold leading-[1.35]">
                      {group.title}
                    </p>
                    <p
                      className={`mt-2 text-[13px] leading-5 ${isExpanded ? "text-white/80" : "text-slate-500"
                        }`}
                    >
                      {group.totalProducts} products
                    </p>
                    <span
                      className={`mt-5 inline-flex items-center gap-2 text-[13px] font-semibold ${isExpanded ? "text-white" : "text-slate-700"
                        }`}
                    >
                      {isExpanded ? "Hide products" : "View products"}
                      <ChevronRight size={15} />
                    </span>
                  </button>
                );
              })}
            </div>

            {expandedGroup ? (
              <section className="mt-8">
                <div className="mb-4">
                  <h3 className="text-[18px] font-semibold text-slate-900">
                    {expandedGroup.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-500">
                    Select a product to continue
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {expandedGroup.items.map((item) => (
                    <article
                      key={item.key}
                      className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <p className="text-[18px] font-semibold leading-[1.35] text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-2 min-h-[42px] text-[13px] leading-5 text-slate-500">
                        {item.productTitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleViewProducts(item)}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#111111] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#000000]"
                      >
                        View products
                        <ChevronRight size={15} />
                      </button>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </>
      ) : (
        <div className="rounded-[18px] border border-slate-200 bg-[#fafafa] px-6 py-10 text-[15px] text-slate-600">
          No brands are available right now.
        </div>
      )}
    </LandingPageShell>
  );
}
