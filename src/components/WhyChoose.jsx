import {
  ShieldCheck,
  Truck,
  CreditCard,
  UserRound,
  FileBadge2,
  Headset,
} from "lucide-react";
import { whyChooseFeatures } from "../data/storeData";

const iconMap = {
  ShieldCheck,
  Truck,
  CreditCard,
  UserRound,
  FileBadge2,
  Headset,
};

export default function WhyChoose() {
  return (
    <section className="w-full py-14 sm:py-16">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-[22px] font-semibold text-gray-800 sm:text-[26px]">
            Why Choose <span className="font-bold text-[#111111]">ARCOT</span>?
          </h2>

          <p className="mt-2 text-[13px] text-gray-500">
            Trusted. Scalable. Reliable.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {whyChooseFeatures.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <div
                key={index}
                className="group rounded-[10px] border border-gray-200 bg-white px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#f3f4f6] to-[#e5e7eb] shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                  {Icon ? (
                    <Icon
                      size={24}
                      strokeWidth={1.8}
                      className="text-[#111111] transition-all duration-300 group-hover:scale-110 group-hover:text-[#000000]"
                    />
                  ) : null}
                </div>

                <h3 className="text-[14px] leading-tight font-semibold text-gray-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-[12px] leading-relaxed text-gray-500">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
