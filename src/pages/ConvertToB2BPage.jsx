import { useState } from "react";
import { FileText, Star, ReceiptText, Headphones, ClipboardList } from "lucide-react";

export default function ConvertToB2BPage() {
  const [message, setMessage] = useState("");

  return (
    <>
      <section className="bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px]">

          {/* Title */}
          <h1 className="text-[26px] font-semibold text-black">
            Convert to B2B
          </h1>

          {/* Top Info Box */}
          <div className="mt-4 rounded-lg bg-[#f3f4f6] p-5">
            <div className="flex items-start gap-3">
              <FileText className="text-[#374151]" size={22} />

              <div>
                <h2 className="text-[18px] font-semibold text-[#374151]">
                  Upgrade to Business Account
                </h2>

                <p className="mt-1 text-[14px] text-[#374151]">
                  Convert your personal account to a business account and unlock exclusive B2B benefits:
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-[13px]">
                  <div className="flex items-center gap-2 text-[#374151]">
                    <Star size={14} /> GST claim and refund benefits
                  </div>

                  <div className="flex items-center gap-2 text-[#374151]">
                    <ReceiptText size={14} /> GST invoices for all purchases
                  </div>

                  <div className="flex items-center gap-2 text-[#374151]">
                    <Headphones size={14} /> Priority customer support
                  </div>

                  <div className="flex items-center gap-2 text-[#374151]">
                    <ClipboardList size={14} /> Enquiry & quotation system
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-[18px] font-semibold text-black">
              Business Information
            </h3>

            {message ? (
              <div className="mt-4 rounded-[10px] border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] text-slate-700">
                {message}
              </div>
            ) : null}

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* Company Name */}
              <div>
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  Company Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your company name"
                  className="h-[44px] w-full rounded-md border border-slate-300 px-3 text-[14px] outline-none focus:border-[#111111]"
                />
              </div>

              {/* GST */}
              <div>
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  GST No. *
                </label>
                <input
                  type="text"
                  placeholder="Enter GSTIN"
                  className="h-[44px] w-full rounded-md border border-slate-300 px-3 text-[14px] outline-none focus:border-[#111111]"
                />
              </div>

              {/* Industry */}
              <div className="md:col-span-2">
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  Industry *
                </label>
                <select className="h-[44px] w-full rounded-md border border-slate-300 px-3 text-[14px] outline-none focus:border-[#111111]">
                  <option>Select Industry Type</option>
                  <option>Electrical</option>
                  <option>Construction</option>
                  <option>Manufacturing</option>
                </select>
              </div>

            </div>

            {/* Button */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setMessage(
                    "B2B conversion request captured in the frontend flow. Connect your CRM or backend approval flow to complete activation."
                  )
                }
                className="h-[42px] rounded-md bg-[#111111] px-6 text-[14px] font-semibold text-white hover:bg-[#000000]"
              >
                Convert to B2B Account
              </button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
