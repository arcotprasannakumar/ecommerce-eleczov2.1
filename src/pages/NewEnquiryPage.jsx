import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Plus,
  Search,
  Trash2,
  Minus,
  FileText,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  clearEnquiryItems,
  ENQUIRY_CHANGED_EVENT,
  getEnquiryItems,
  removeEnquiryItem,
  updateEnquiryItemQuantity,
} from "../data/appCore";
import { getAccountRedirectState, isUserLoggedIn } from "../data/appCore";

function getNumericPrice(value) {
  const num = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function formatPrice(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function NewEnquiryPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("Project RFQ");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [enquiryItems, setEnquiryItems] = useState(getEnquiryItems);

  useEffect(() => {
    if (!isUserLoggedIn()) {
      const nextRoute = getAccountRedirectState("/new-enquiry");
      navigate(nextRoute.path, {
        state: nextRoute.state,
        replace: true,
      });
    }
  }, [navigate]);

  useEffect(() => {
    const syncEnquiries = () => setEnquiryItems(getEnquiryItems());

    window.addEventListener("storage", syncEnquiries);
    window.addEventListener(ENQUIRY_CHANGED_EVENT, syncEnquiries);

    return () => {
      window.removeEventListener("storage", syncEnquiries);
      window.removeEventListener(ENQUIRY_CHANGED_EVENT, syncEnquiries);
    };
  }, []);

  const totalItems = enquiryItems.length;
  const totalQuantity = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + (item.qty || 0), 0),
    [enquiryItems]
  );
  const estimatedTotal = useMemo(
    () =>
      enquiryItems.reduce(
        (sum, item) => sum + getNumericPrice(item.price) * (item.qty || 0),
        0
      ),
    [enquiryItems]
  );

  const handleQtyChange = (id, direction) => {
    const currentItem = enquiryItems.find((item) => item.id === id);
    if (!currentItem) return;
    const nextQty = direction === "dec" ? currentItem.qty - 1 : currentItem.qty + 1;
    setEnquiryItems(updateEnquiryItemQuantity(id, nextQty));
  };

  const handleRemove = (id) => {
    setEnquiryItems(removeEnquiryItem(id));
  };

  const handleClear = () => {
    setEnquiryItems(clearEnquiryItems());
  };

  const handleSearch = () => {
    const value = searchQuery.trim();
    if (!value) {
      setStatusMessage("Search for a product name or add items from product pages.");
      return;
    }
    navigate(`/search?query=${encodeURIComponent(value)}`);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      setStatusMessage("Please add an enquiry title before submitting.");
      return;
    }

    if (enquiryItems.length === 0) {
      setStatusMessage("Add at least one product to create an enquiry.");
      return;
    }

    setStatusMessage(
      "Frontend-safe enquiry draft is ready. Backend submission can be connected later."
    );
  };

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-5 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[1720px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">
              Enquiry Workspace
            </p>
            <h1 className="mt-2 text-[28px] font-bold tracking-tight text-black md:text-[38px]">
              Create New Enquiry
            </h1>
            <p className="mt-2 max-w-[720px] text-[15px] font-medium text-slate-600">
              Build a quotation request, review selected products, and prepare the
              enquiry for submission.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/my-enquiries"
              className="inline-flex h-[48px] items-center rounded-[12px] border border-[#d1d5db] bg-white px-5 text-[15px] font-semibold text-[#374151] transition hover:bg-[#fafafa]"
            >
              Back to Enquiries
            </Link>
            <Link
              to="/rate-contract"
              className="inline-flex h-[48px] items-center gap-2 rounded-[12px] bg-[#111111] px-5 text-[15px] font-semibold text-white transition hover:bg-[#000000]"
            >
              Convert to Rate Contract
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {statusMessage ? (
          <div className="mt-5 rounded-[14px] border border-[#d1d5db] bg-white px-4 py-3 text-[14px] font-medium text-slate-700 shadow-sm">
            {statusMessage}
          </div>
        ) : null}

        <div className="mt-6 grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-6">
            <div className="rounded-[16px] border border-[#d9dee5] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f3f4f6] text-[#111111]">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="text-[20px] font-bold text-[#111827]">
                    Enquiry Details
                  </h2>
                  <p className="mt-1 text-[13px] text-slate-500">
                    Set a clear title and refine the items for this quotation request.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <label className="text-[14px] font-semibold text-[#111827]">
                  Enquiry Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Enter enquiry title"
                  className="mt-2 h-[52px] w-full rounded-[12px] border border-[#d1d5db] bg-white px-4 text-[15px] text-[#111827] outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div className="rounded-[16px] border border-[#d9dee5] bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-[20px] font-bold text-[#111827]">Add Product</h2>
                  <p className="mt-1 text-[13px] text-slate-500">
                    Search the catalog or continue adding products from listing and detail pages.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 md:flex-row">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSearch();
                  }}
                  placeholder="Search by product name, model, or reference no"
                  className="h-[52px] flex-1 rounded-[12px] border border-[#d1d5db] bg-white px-4 text-[15px] text-[#111827] outline-none focus:border-[#111111]"
                />
                <button
                  type="button"
                  onClick={handleSearch}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[12px] bg-[#374151] px-6 text-[15px] font-semibold text-white transition hover:bg-[#111111]"
                >
                  <Search size={18} />
                  Search
                </button>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#d9dee5] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb] pb-4">
                <div>
                  <h2 className="text-[20px] font-bold text-[#111827]">Items Added</h2>
                  <p className="mt-1 text-[13px] text-slate-500">
                    Adjust quantities or remove items before submitting.
                  </p>
                </div>

                {enquiryItems.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-[#111111] bg-white px-4 text-[14px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
                  >
                    <Trash2 size={16} />
                    Clear All
                  </button>
                ) : null}
              </div>

              {enquiryItems.length === 0 ? (
                <div className="flex min-h-[240px] flex-col items-center justify-center text-center">
                  <ClipboardList size={34} className="text-slate-400" />
                  <p className="mt-4 text-[18px] font-semibold text-[#111827]">
                    No products added yet
                  </p>
                  <p className="mt-2 max-w-[420px] text-[14px] text-slate-500">
                    Use Add to Enquiry from product pages, or search for products to start
                    building your request.
                  </p>
                  <Link
                    to="/"
                    className="mt-5 inline-flex h-[46px] items-center gap-2 rounded-[10px] bg-[#111111] px-5 text-[14px] font-semibold text-white transition hover:bg-[#000000]"
                  >
                    <ShoppingBag size={16} />
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {enquiryItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[14px] border border-[#e3e7ec] bg-[#f8f8f8] p-4"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="flex min-w-0 gap-4">
                          <div className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-[10px] bg-white">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.title}
                                className="max-h-[76px] w-auto object-contain"
                              />
                            ) : (
                              <ClipboardList size={24} className="text-slate-400" />
                            )}
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-[17px] font-semibold leading-[1.4] text-[#111827]">
                              {item.title}
                            </h3>
                            <div className="mt-2 space-y-1 text-[13px] text-slate-600">
                              <p>Ref No: {item.code}</p>
                              {item.brandName ? <p>Brand: {item.brandName}</p> : null}
                              {item.price ? <p>Indicative Price: {item.price}</p> : null}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <div className="flex h-[44px] items-center rounded-[10px] border border-[#111111] bg-white px-2">
                            <button
                              type="button"
                              onClick={() => handleQtyChange(item.id, "dec")}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="flex w-[44px] items-center justify-center text-[16px] font-semibold text-[#111827]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQtyChange(item.id, "inc")}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemove(item.id)}
                            className="inline-flex h-[44px] items-center gap-2 rounded-[10px] border border-[#d1d5db] bg-white px-4 text-[14px] font-semibold text-[#374151] transition hover:bg-[#fafafa]"
                          >
                            <Trash2 size={15} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            <div className="rounded-[16px] border border-[#d9dee5] bg-white p-6 shadow-sm">
              <h2 className="text-[20px] font-bold text-[#111827]">
                Enquiry Summary
              </h2>

              <div className="mt-5 space-y-4 rounded-[14px] border border-[#e5e7eb] bg-[#fafafa] p-4">
                <div className="flex items-center justify-between text-[15px] text-[#111827]">
                  <span>Total Items</span>
                  <span className="font-semibold">{totalItems}</span>
                </div>
                <div className="flex items-center justify-between text-[15px] text-[#111827]">
                  <span>Total Quantity</span>
                  <span className="font-semibold">{totalQuantity}</span>
                </div>
                <div className="flex items-center justify-between text-[15px] text-[#111827]">
                  <span>Estimated Total</span>
                  <span className="font-semibold">
                    {estimatedTotal > 0 ? formatPrice(estimatedTotal) : "Price on request"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="mt-6 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#000000]"
              >
                <Plus size={18} />
                Submit Enquiry
              </button>
            </div>

            <div className="rounded-[16px] border border-[#d9dee5] bg-white p-6 shadow-sm">
              <h2 className="text-[18px] font-bold text-[#111827]">Quick Tips</h2>
              <div className="mt-4 space-y-3 text-[14px] text-slate-600">
                <p>Use a clear enquiry title so your team can identify the request quickly.</p>
                <p>Add exact quantities to help estimate pricing and dispatch timelines.</p>
                <p>For recurring requirements, use the rate contract option after reviewing the item list.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
