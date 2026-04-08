import { homeAudienceCategories } from "../data/storeData";

export default function CategoryStrip({
  selectedCategory,
  onCategorySelect,
}) {
  return (
    <section className="w-full bg-[#f3f4f6] py-5">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-4 lg:px-4">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-3 md:grid md:grid-cols-3 md:gap-4 xl:grid-cols-6">
            {homeAudienceCategories.map((item, index) => {
              const isActive = selectedCategory === item.title;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => onCategorySelect(item.title)}
                  className={`group flex min-h-[118px] w-[210px] min-w-[210px] flex-col items-center justify-center gap-3 rounded-[12px] px-4 py-4 text-center transition-all duration-200 md:min-h-[124px] md:w-auto md:min-w-0 lg:min-h-[92px] lg:flex-row lg:items-center lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-left ${
                    isActive
                      ? "border-2 border-[#111111] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                      : "border border-[#d9e2ea] bg-white hover:border-[#111111] hover:shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  <div className="flex h-[64px] w-[64px] items-center justify-center rounded-[12px] bg-[#f8fafc] p-2 lg:h-[52px] lg:w-[52px] lg:shrink-0 lg:rounded-[10px] lg:p-1.5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <h3
                    className={`line-clamp-2 min-h-[44px] text-[15px] font-semibold leading-[1.35] lg:min-h-0 lg:text-[14px] lg:leading-[1.25] ${
                      isActive
                        ? "text-[#111111]"
                        : "text-[#3c3c3c] group-hover:text-[#111111]"
                    }`}
                  >
                    {item.title}
                  </h3>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


