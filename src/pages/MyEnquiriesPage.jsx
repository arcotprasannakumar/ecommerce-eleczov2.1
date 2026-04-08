import { useEffect, useState } from "react";
import { ClipboardList, Plus, Handshake, Trash2, Search } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  clearEnquiryItems,
  ENQUIRY_CHANGED_EVENT,
  getEnquiryItems,
  removeEnquiryItem,
} from "../data/appCore";

export default function MyEnquiriesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  void location;

  const [enquiryItems, setEnquiryItems] = useState(getEnquiryItems);

  useEffect(() => {
    const syncEnquiries = () => setEnquiryItems(getEnquiryItems());

    window.addEventListener("storage", syncEnquiries);
    window.addEventListener(ENQUIRY_CHANGED_EVENT, syncEnquiries);

    return () => {
      window.removeEventListener("storage", syncEnquiries);
      window.removeEventListener(ENQUIRY_CHANGED_EVENT, syncEnquiries);
    };
  }, []);

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-4 sm:px-4 lg:px-4">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-black">
              My Enquiries
            </h1>
            <p className="mt-2 text-[15px] font-medium text-slate-600">
              Manage your product enquiries, quotations
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/rate-contract"
              className="inline-flex h-[50px] items-center gap-3 rounded-xl bg-[#374151] px-6 text-[16px] font-semibold text-white transition hover:bg-[#111111]"
            >
              <Handshake size={20} strokeWidth={2} />
              <span>New Rate Contract</span>
            </Link>

            <Link
              to="/new-enquiry"
              className="inline-flex h-[50px] items-center gap-3 rounded-xl bg-[#111111] px-6 text-[16px] font-semibold text-white transition hover:bg-[#000000]"
            >
              <Plus size={22} strokeWidth={2.2} />
              <span>New Enquiry</span>
            </Link>
          </div>
        </div>

        {enquiryItems.length === 0 ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <ClipboardList
              size={34}
              strokeWidth={1.8}
              className="text-[#374151]"
            />

            <h2 className="mt-3 text-[24px] font-bold text-black">
              No Enquiries Yet
            </h2>

            <p className="mt-2 text-[14px] font-medium text-slate-600">
              You haven't placed any enquiry yet.
            </p>

            <Link
              to="/"
              className="mt-5 inline-flex h-[44px] items-center justify-center rounded-lg bg-[#374151] px-6 text-[14px] font-semibold text-white transition hover:bg-[#111111]"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#d9dee5] bg-white px-5 py-4 shadow-sm">
              <div>
                <p className="text-[18px] font-bold text-[#111827]">
                  Enquiry Items ({enquiryItems.length})
                </p>
                <p className="mt-1 text-[13px] text-slate-500">
                  Review products before requesting a quote.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEnquiryItems(clearEnquiryItems())}
                className="inline-flex h-[44px] items-center gap-2 rounded-[10px] border border-[#111111] bg-white px-5 text-[15px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
              >
                <Trash2 size={17} />
                Clear Enquiries
              </button>
            </div>

            {enquiryItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[14px] border border-[#d9dee5] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-[112px] w-[112px] shrink-0 items-center justify-center rounded-[10px] bg-[#f8f8f8]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="max-h-[96px] w-auto object-contain"
                        />
                      ) : (
                        <ClipboardList size={28} className="text-slate-400" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-[18px] font-semibold leading-[1.4] text-[#111827]">
                        {item.title}
                      </h2>
                      <div className="mt-2 space-y-1 text-[14px] text-slate-600">
                        <p>Ref No: {item.code}</p>
                        {item.brandName ? <p>Brand: {item.brandName}</p> : null}
                        {item.parentProduct ? <p>Parent Product: {item.parentProduct}</p> : null}
                        <p>Requested Qty: {item.qty}</p>
                        {item.price ? <p>Indicative Price: {item.price}</p> : null}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEnquiryItems(removeEnquiryItem(item.id))}
                    className="inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-[#d1d5db] bg-white px-4 text-[14px] font-semibold text-[#374151] transition hover:bg-[#fafafa]"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex h-[50px] items-center gap-2 rounded-xl bg-[#374151] px-6 text-[15px] font-semibold text-white transition hover:bg-[#111111]"
              >
                <Search size={18} />
                Add More Products
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
