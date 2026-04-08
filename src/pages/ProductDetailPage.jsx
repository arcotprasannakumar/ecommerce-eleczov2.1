import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { sliderReferenceGallery } from "../data/storeData";
import { addCartItem, addEnquiryItem, addWishlistItem } from "../data/appCore";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Minus,
  Plus,
  PackageCheck,
  Truck,
  BadgeCheck,
  ShieldCheck,
} from "lucide-react";

function formatPrice(value) {
  if (!value) return "";
  const text = String(value).trim();
  return text.startsWith("₹") ? text : `₹${text}`;
}

function extractNumber(value) {
  const num = Number(String(value || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function extractSpec(title = "") {
  const text = String(title);

  const ampMatch = text.match(/(\d+(\.\d+)?\s*A)/i);
  const poleMatch = text.match(/(\d+\s*Pole)/i);
  const kaMatch = text.match(/(\d+(\.\d+)?\s*kA)/i);

  let settingType = "";
  if (/Fixed/i.test(text)) settingType = "Fixed";
  else if (/Adjustable/i.test(text)) settingType = "Adjustable";

  return {
    currentRating: ampMatch ? ampMatch[1] : "100 A",
    noOfPoles: poleMatch ? poleMatch[1] : "4 Pole",
    breakingCapacity: kaMatch ? kaMatch[1] : "10 kA",
    currentSettingType: settingType || "Fixed",
  };
}

function cleanUrl(url = "") {
  return String(url).replace(/&amp;/g, "&").split("?")[0];
}

function toMainImage(url) {
  const base = cleanUrl(url);
  return `${base}?width=600&height=720&store=default&image-type=image`;
}

function toThumbImage(url) {
  const base = cleanUrl(url);
  return `${base}?width=88&height=110&store=default&image-type=thumbnail`;
}

function buildGallery(product) {
  const productImages = [];
  if (product?.image) productImages.push(product.image);
  if (Array.isArray(product?.gallery)) productImages.push(...product.gallery);
  if (Array.isArray(product?.images)) productImages.push(...product.images);

  const merged = [...sliderReferenceGallery, ...productImages].filter(Boolean);
  const unique = [...new Set(merged.map(cleanUrl))];

  return unique.slice(0, 6);
}

function InfoRow({ label, value }) {
  if (!value) return null;

  return (
    <tr className="border-b border-[#e9edf3] last:border-b-0">
      <th className="w-[260px] bg-[#fafafa] px-5 py-4 text-left text-[13px] font-semibold text-[#1f2937]">
        {label}
      </th>
      <td className="px-5 py-4 text-[13px] leading-[1.65] text-[#475569]">
        {value}
      </td>
    </tr>
  );
}

function RelatedCard({ item }) {
  return (
    <div className="rounded-[16px] border border-[#e5e7eb] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative flex h-[180px] items-center justify-center rounded-[12px] bg-[#f8f8f8]">
        {item?.discount ? (
          <div className="absolute left-3 top-3 rounded-full bg-[#374151] px-3 py-1 text-[11px] font-semibold text-white">
            {item.discount}
          </div>
        ) : null}

        {item?.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[145px] w-auto object-contain"
          />
        ) : (
          <div className="text-[13px] text-slate-400">No Image</div>
        )}
      </div>

      <div className="mt-4">
        <h4 className="line-clamp-2 text-[14px] font-semibold leading-[1.35] text-[#111827]">
          {item?.title}
        </h4>

        {item?.price ? (
          <div className="mt-3 text-[18px] font-bold text-[#111827]">
            {formatPrice(item.price)}
          </div>
        ) : null}

        {(item?.oldPrice || item?.save) && (
          <div className="mt-1 text-[12px]">
            {item?.oldPrice ? (
              <span className="text-[#9ca3af] line-through">
                {formatPrice(item.oldPrice)}
              </span>
            ) : null}
            {item?.save ? (
              <span className="ml-2 font-semibold text-[#111111]">
                {item.save}
              </span>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const navigate = useNavigate();
  const { categorySlug, relatedSlug } = useParams();
  const { state } = useLocation();

  const product = useMemo(() => state?.product || {}, [state]);
  const parentProduct = state?.parentProduct || "";
  const brandName = state?.brandName || "Siemens";

  const gallery = useMemo(() => buildGallery(product), [product]);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [showSpecifications, setShowSpecifications] = useState(false);

  const thumbsRef = useRef(null);
  const specsRef = useRef(null);

  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;

    const activeThumb = container.querySelector(
      `[data-thumb-index="${activeImage}"]`
    );

    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeImage]);

  const specs = useMemo(() => extractSpec(product?.title), [product?.title]);

  const title =
    product?.title ||
    "Siemens Sinova 3VJ1 MCCB 100 A, 4 Pole, 10 kA, Fixed Overload & Fixed Short Circuit Settings, Thermal Magnetic Trip Unit (FTFM) - Ics=Icu";

  const code = product?.referenceNo || product?.code || "3VJ1010-0EA42-0AA0";

  const basePriceText = product?.price || "2244.60";
  const price = formatPrice(basePriceText);
  const oldPrice = formatPrice(product?.oldPrice || "6235.00");
  const numericPrice = extractNumber(basePriceText);

  const approxTax = numericPrice
    ? `₹${(numericPrice * 1.18).toFixed(2)}`
    : "₹2,648.63";

  const gstValue = numericPrice
    ? `₹${(numericPrice * 0.18).toFixed(2)}`
    : "₹404.03";

  const discount = product?.discount || "-64.00%";
  const stock = "IN STOCK";
  const dispatchText = "From Yeshwanthpur Warehouse , Bangalore";

  const moreInfo = [
    ["Brand", brandName],
    ["Category", categorySlug?.replace(/-/g, " ") || "Product"],
    ["Parent Product", parentProduct || "—"],
    ["Related Product", relatedSlug?.replace(/-/g, " ") || "—"],
    ["Reference No", code],
    ["Ampere/Current Rating", specs.currentRating],
    ["No. Of Poles", specs.noOfPoles],
    ["Breaking Capacity Icu", specs.breakingCapacity],
    ["Current Setting Type", specs.currentSettingType],
    ["Discount", discount],
    ["Price", price],
    ["Old Price", oldPrice],
    ["Savings", product?.save || "—"],
    ["Badge", product?.badge || "—"],
  ];

  const keyFeatures = [
    `${brandName} product`,
    `${specs.currentRating} current rating`,
    `${specs.noOfPoles} configuration`,
    `${specs.breakingCapacity} breaking capacity`,
    `${specs.currentSettingType} setting type`,
    product?.badge ? `${product.badge} tagged product` : null,
  ].filter(Boolean);

  const relatedProducts = Array.isArray(product?.relatedProducts)
    ? product.relatedProducts
    : [];

  const showPrevImage = () => {
    setActiveImage((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const showNextImage = () => {
    setActiveImage((prev) => (prev + 1) % gallery.length);
  };

  const scrollThumbsLeft = () => {
    thumbsRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const scrollThumbsRight = () => {
    thumbsRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const handleViewAllSpecifications = () => {
    setShowSpecifications(true);
    setActiveTab("details");

    setTimeout(() => {
      specsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const handleAddToCart = () => {
    const payload = {
      product,
      qty,
      brandName,
      parentProduct,
      categorySlug,
    };

    addCartItem(payload);
    navigate("/cart", {
      state: payload,
    });
  };

  const handleAddToEnquiry = () => {
    const payload = {
      product,
      qty,
      brandName,
      parentProduct,
      categorySlug,
      relatedSlug,
    };

    addEnquiryItem(payload);
    navigate("/my-enquiries", {
      state: payload,
    });
  };

  const handleAddToWishlist = () => {
    addWishlistItem({
      product,
      brandName,
      parentProduct,
      categorySlug,
      relatedSlug,
    });
    navigate("/wishlist");
  };

  return (
    <section className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#fafafa_100%)] px-4 py-5 md:px-8">
      <div className="mx-auto max-w-[1720px]">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8">
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-5">
                <div className="rounded-[18px] border border-[#e8edf3] bg-white p-3 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
                  <div className="relative overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-[linear-gradient(180deg,#fafafa_0%,#f8f8f8_100%)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_100%)]" />
                    <div className="relative flex h-[380px] items-center justify-center overflow-hidden rounded-[14px]">
                      <img
                        src={toMainImage(gallery[activeImage])}
                        alt={title}
                        className="max-h-[485px] w-auto max-w-full object-contain transition-all duration-200"
                      />

                      <button
                        type="button"
                        onClick={showPrevImage}
                        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7eb] bg-white/95 text-[#6b7280] shadow-sm transition hover:bg-white"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={showNextImage}
                        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7eb] bg-white/95 text-[#6b7280] shadow-sm transition hover:bg-white"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollThumbsLeft}
                      className="shrink-0 text-[#9ca3af] transition hover:text-[#475569]"
                    >
                      <ChevronLeft size={28} />
                    </button>

                    <div
                      ref={thumbsRef}
                      className="flex flex-1 items-center gap-4 overflow-x-auto scroll-smooth pb-2"
                      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                      {gallery.map((img, index) => (
                        <button
                          key={`${img}-${index}`}
                          data-thumb-index={index}
                          type="button"
                          onClick={() => setActiveImage(index)}
                          onMouseEnter={() => setActiveImage(index)}
                          className={`relative h-[118px] min-w-[90px] shrink-0 overflow-hidden rounded-[14px] border bg-[#f7f7f7] p-1.5 transition-all duration-200 ${
                            activeImage === index
                              ? "border-[#111111] ring-2 ring-[#111111]"
                              : "border-[#ebebeb] hover:border-[#b8c4d6]"
                          }`}
                        >
                          <img
                            src={toThumbImage(img)}
                            alt={`thumb-${index}`}
                            className="h-full w-full rounded-[10px] object-cover"
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={scrollThumbsRight}
                      className="shrink-0 text-[#9ca3af] transition hover:text-[#475569]"
                    >
                      <ChevronRight size={28} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToEnquiry}
                    className="mt-6 h-[56px] w-full rounded-[12px] border border-[#374151] bg-white text-[16px] font-semibold text-[#0f172a] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f8fdff] hover:shadow-md"
                  >
                    Add To Enquiry
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToWishlist}
                    className="mt-3 h-[48px] w-full rounded-[12px] border border-[#d1d5db] bg-[#f8fafc] text-[15px] font-semibold text-[#374151] transition hover:bg-white"
                  >
                    Save To Wishlist
                  </button>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7">
                <div className="rounded-[18px] border border-[#e8edf3] bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f3f4f6] px-3 py-1 text-[12px] font-semibold text-[#111111]">
                      <BadgeCheck size={14} />
                      Genuine Product
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f3f4f6] px-3 py-1 text-[12px] font-semibold text-[#111111]">
                      <ShieldCheck size={14} />
                      Secure Purchase
                    </span>
                  </div>

                  <h1 className="text-[19px] font-semibold leading-[1.22] text-[#111827] md:text-[20px]">
                    {title}
                  </h1>

                  <div className="mt-1 text-[14px] font-semibold text-[#374151]">
                    {code}
                  </div>

                  <div className="mt-4 rounded-[14px] border border-[#dfe5ec] bg-[linear-gradient(180deg,#ffffff_0%,#fbfcfe_100%)] p-4">
                    <div className="space-y-3.5">
                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-[#111827]">
                          Ampere/Current Rating
                        </label>
                        <div className="flex h-[52px] items-center justify-between rounded-[12px] border border-[#d7dde5] bg-white px-4 text-[15px] text-[#111827] shadow-sm">
                          <span>{specs.currentRating}</span>
                          <ChevronDown size={18} className="text-[#64748b]" />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-[#111827]">
                          No. Of Poles
                        </label>
                        <div className="flex h-[52px] items-center justify-between rounded-[12px] border border-[#d7dde5] bg-white px-4 text-[15px] text-[#111827] shadow-sm">
                          <span>{specs.noOfPoles}</span>
                          <ChevronDown size={18} className="text-[#64748b]" />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-[#111827]">
                          Breaking Capacity Icu
                        </label>
                        <div className="flex h-[52px] items-center justify-between rounded-[12px] border border-[#d7dde5] bg-white px-4 text-[15px] text-[#111827] shadow-sm">
                          <span>{specs.breakingCapacity}</span>
                          <ChevronDown size={18} className="text-[#64748b]" />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-[13px] font-semibold text-[#111827]">
                          Current Setting Type
                        </label>
                        <div className="flex h-[52px] items-center justify-between rounded-[12px] border border-[#d7dde5] bg-white px-4 text-[15px] text-[#111827] shadow-sm">
                          <span>{specs.currentSettingType}</span>
                          <ChevronDown size={18} className="text-[#64748b]" />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleViewAllSpecifications}
                      className="mt-4 inline-flex h-[44px] items-center justify-center rounded-[10px] border border-[#d7dde5] px-4 text-[14px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
                    >
                      View All Specifications
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-4">
            <div className="rounded-[18px] border border-[#e8edf3] bg-[linear-gradient(180deg,#fbfbfc_0%,#f4f6f9_100%)] p-5 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
              <div className="text-[16px] font-semibold text-[#6b7280]">
                {approxTax} Incl. of Taxes
              </div>

              <div className="mt-2.5 flex flex-wrap items-end gap-x-2 gap-y-1.5">
                <span className="text-[28px] font-bold leading-none text-[#111111]">
                  {price}
                </span>
                <span className="text-[15px] font-semibold text-[#1f2147]">
                  Each + GST {gstValue}
                </span>
              </div>

              <div className="mt-3.5 flex items-center gap-2 text-[15px]">
                <span className="font-semibold text-[#8b8b8b] line-through">
                  {oldPrice}
                </span>
                <span className="text-[#8b8b8b]">|</span>
                <span className="font-semibold text-[#111111]">
                  {discount} Off
                </span>
              </div>

              <div className="mt-4.5 flex items-center gap-2.5 text-[15px] font-bold text-[#374151]">
                <PackageCheck size={20} />
                <span>{stock}</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[12px] border border-[#374151] bg-white p-3.5 shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <Truck size={18} className="mt-1 text-[#374151]" />
                    <div>
                      <h4 className="text-[14px] font-semibold text-[#111827]">
                        Dispatch by Today
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[1.4] text-[#374151]">
                        {dispatchText}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#d1d5db] bg-white p-3.5 shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <PackageCheck size={18} className="mt-1 text-[#64748b]" />
                    <div>
                      <h4 className="text-[14px] font-semibold text-[#111827]">
                        Delivery
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[1.4] text-[#374151]">
                        Click for Delivery Timeline
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4.5 flex items-center gap-3 text-[15px] font-semibold text-[#111827]">
                <span>Mylavaram, 521228</span>
                <button
                  type="button"
                  className="font-medium text-[#111111] underline"
                >
                  Change
                </button>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-[15px] font-semibold text-[#111111]">
                  Quantity :
                </span>

                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white transition hover:bg-[#183d72]"
                >
                  <Minus size={16} />
                </button>

                <div className="flex h-9 w-[66px] items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white text-[16px] text-[#111827]">
                  {qty}
                </div>

                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white transition hover:bg-[#183d72]"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-5 h-[58px] w-full rounded-[12px] bg-[linear-gradient(135deg,#111111_0%,#183d72_100%)] text-[18px] font-semibold text-white shadow-[0_12px_24px_rgba(31,77,143,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_28px_rgba(31,77,143,0.26)]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {showSpecifications && (
          <div ref={specsRef} className="mt-10">
            <h2 className="text-[22px] font-bold text-[#111827]">
              About this product
            </h2>

            <div className="mt-5 overflow-hidden rounded-[18px] border border-[#e5e7eb] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="border-b border-[#e5e7eb] bg-[#fafafa] px-5 py-4 text-[16px] font-semibold text-[#111827]">
                More Information
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <tbody>
                    {moreInfo.map(([label, value]) => (
                      <InfoRow key={label} label={label} value={value} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-[18px] border border-[#e5e7eb] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="flex border-b border-[#e5e7eb]">
                <button
                  type="button"
                  onClick={() => setActiveTab("details")}
                  className={`border-r border-[#e5e7eb] px-6 py-4 text-[15px] font-medium ${
                    activeTab === "details"
                      ? "bg-white text-[#111827]"
                      : "bg-[#f8f8f8] text-[#64748b]"
                  }`}
                >
                  Product Details
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("features")}
                  className={`px-6 py-4 text-[15px] font-medium ${
                    activeTab === "features"
                      ? "bg-white text-[#111827]"
                      : "bg-[#f8f8f8] text-[#64748b]"
                  }`}
                >
                  Key Features
                </button>
              </div>

              {activeTab === "details" ? (
                <div className="px-6 py-6">
                  <p className="text-[14px] leading-[1.8] text-[#374151]">
                    {brandName} {title} is shown here using the selected product
                    data. Pricing, discount, title, images, and derived
                    specifications are based on the clicked product.
                  </p>
                </div>
              ) : (
                <div className="px-6 py-6">
                  <ul className="list-disc space-y-3 pl-5 text-[14px] text-[#374151]">
                    {keyFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-[24px] font-bold text-[#111827]">
              Regularly Bought Together
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item, index) => (
                <RelatedCard key={`${item?.title}-${index}`} item={item} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-[24px] font-bold text-[#111827]">Product PDF</h2>
          <div className="mt-4 overflow-hidden rounded-[18px] border border-[#e5e7eb] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <iframe
              title="product-pdf"
              src="https://cdn.eleczo.com/media/catalog/product/file/Siemens_3VJ10100EA420AA0_Sinova_MCCB_Technical_Datasheet_PDF.pdf"
              className="h-[500px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}



