import { useMemo, useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { categoryProducts } from "../data/storeData";
import { slugify } from "../data/appCore";

function buildSearchEntries() {
  return Object.entries(categoryProducts).flatMap(([categoryName, products]) =>
    (products || []).flatMap((product) =>
      (product?.brands || []).map((brand) => ({
        id: `${slugify(categoryName)}-${slugify(product?.title || "")}-${slugify(
          brand?.name || ""
        )}`,
        categoryName,
        product,
        brand,
      }))
    )
  );
}

function getSearchableText(entry) {
  return [
    entry.categoryName,
    entry.product?.title,
    entry.brand?.name,
    entry.brand?.relatedProducts?.map((item) => item?.title).join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export default function SearchResultsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [searchInput, setSearchInput] = useState(query);

  const searchEntries = useMemo(() => buildSearchEntries(), []);
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return searchEntries.filter((entry) =>
      getSearchableText(entry).includes(normalizedQuery)
    );
  }, [query, searchEntries]);

  const handleSearch = () => {
    const nextQuery = searchInput.trim();

    if (!nextQuery) {
      setSearchParams({});
      return;
    }

    setSearchParams({ query: nextQuery });
  };

  const handleOpenResult = (entry) => {
    const categorySlug = slugify(entry.categoryName);
    const productSlug = slugify(entry.product?.title || "");

    navigate(`/category/${categorySlug}/product/${productSlug}`, {
      state: {
        selectedCategory: entry.categoryName,
        product: entry.product,
        brand: entry.brand,
        source: "search-results",
      },
    });
  };

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1480px]">
        <div className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-slate-500">
            Search
          </p>
          <h1 className="mt-2 text-[30px] font-bold text-slate-900">
            Search Products
          </h1>
          <p className="mt-2 text-[15px] text-slate-600">
            Search across product names, brands, and category data from the dummy
            catalog.
          </p>

          <div className="mt-6 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSearch();
                }}
                placeholder="Search by product, brand, model, or category"
                className="h-[52px] w-full rounded-[14px] border border-slate-300 bg-white pl-11 pr-4 text-[15px] text-slate-900 outline-none transition focus:border-[#111111]"
              />
            </div>

            <button
              type="button"
              onClick={handleSearch}
              className="inline-flex h-[52px] items-center justify-center rounded-[14px] bg-[#111111] px-6 text-[15px] font-semibold text-white transition hover:bg-[#000000]"
            >
              Search
            </button>
          </div>
        </div>

        <div className="mt-6">
          {!query.trim() ? (
            <div className="rounded-[18px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
              <p className="text-[18px] font-semibold text-slate-900">
                Start by entering a search keyword
              </p>
              <p className="mt-2 text-[14px] text-slate-500">
                Try product names like MCCB, PLC, VFD, switches, or a brand name.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-[18px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
              <p className="text-[18px] font-semibold text-slate-900">
                No results found for "{query}"
              </p>
              <p className="mt-2 text-[14px] text-slate-500">
                Try a broader keyword or browse categories from the homepage.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-[15px] font-semibold text-slate-700">
                  {results.length} matching products
                </p>
                <p className="text-[13px] text-slate-500">
                  Query: {query}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {results.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleOpenResult(entry)}
                    className="rounded-[18px] border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                          {entry.categoryName}
                        </p>
                        <h2 className="mt-2 text-[18px] font-semibold leading-[1.35] text-slate-900">
                          {entry.product?.title}
                        </h2>
                        <p className="mt-2 text-[14px] text-slate-600">
                          Brand: {entry.brand?.name}
                        </p>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-slate-100">
                        {entry.brand?.logo ? (
                          <img
                            src={entry.brand.logo}
                            alt={entry.brand.name}
                            className="h-8 w-auto object-contain"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] text-slate-500">Starting from</p>
                        <p className="mt-1 text-[20px] font-bold text-[#111111]">
                          {entry.brand?.relatedProducts?.[0]?.price || "Price on request"}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-900">
                        View products
                        <ChevronRight size={16} />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
