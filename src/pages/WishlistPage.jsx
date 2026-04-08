import { useEffect, useState } from "react";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  WISHLIST_CHANGED_EVENT,
  clearWishlistItems,
  getWishlistItems,
  removeWishlistItem,
} from "../data/appCore";

export default function WishlistPage() {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState(getWishlistItems);

  useEffect(() => {
    const syncWishlist = () => setWishlistItems(getWishlistItems());

    window.addEventListener("storage", syncWishlist);
    window.addEventListener(WISHLIST_CHANGED_EVENT, syncWishlist);

    return () => {
      window.removeEventListener("storage", syncWishlist);
      window.removeEventListener(WISHLIST_CHANGED_EVENT, syncWishlist);
    };
  }, []);

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-[30px] font-bold text-slate-900">Wishlist</h1>
            <p className="mt-2 text-[15px] text-slate-600">
              Save products you want to review later.
            </p>
          </div>

          {wishlistItems.length > 0 ? (
            <button
              type="button"
              onClick={() => setWishlistItems(clearWishlistItems())}
              className="inline-flex h-[44px] items-center gap-2 rounded-[10px] border border-[#111111] bg-white px-5 text-[14px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
            >
              <Trash2 size={16} />
              Clear Wishlist
            </button>
          ) : null}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="mt-8 rounded-[18px] border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <Heart size={32} className="mx-auto text-slate-400" />
            <p className="mt-4 text-[22px] font-semibold text-slate-900">
              Your wishlist is empty
            </p>
            <p className="mt-2 text-[14px] text-slate-500">
              Save items from product listing and product detail pages to see them here.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex h-[46px] items-center gap-2 rounded-[12px] bg-[#111111] px-5 text-[14px] font-semibold text-white transition hover:bg-[#000000]"
            >
              <ShoppingBag size={16} />
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="flex h-[110px] w-[110px] shrink-0 items-center justify-center rounded-[12px] bg-[#f8f8f8]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-[88px] w-auto object-contain"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-[18px] font-semibold leading-[1.4] text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[14px] text-slate-600">
                      Ref No: {item.code}
                    </p>
                    {item.brandName ? (
                      <p className="mt-1 text-[14px] text-slate-600">
                        Brand: {item.brandName}
                      </p>
                    ) : null}
                    {item.price ? (
                      <p className="mt-3 text-[18px] font-bold text-[#111111]">
                        {item.price}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        item.relatedSlug
                          ? `/slider-inner/${item.categorySlug}/${item.relatedSlug}`
                          : `/category/${item.categorySlug}/product/${item.itemSlug || item.id}`
                      )
                    }
                    className="inline-flex h-[42px] items-center rounded-[10px] bg-[#111111] px-4 text-[14px] font-semibold text-white transition hover:bg-[#000000]"
                  >
                    View Item
                  </button>

                  <button
                    type="button"
                    onClick={() => setWishlistItems(removeWishlistItem(item.id))}
                    className="inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-slate-300 bg-white px-4 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
