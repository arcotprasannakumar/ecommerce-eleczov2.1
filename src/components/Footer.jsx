import { Link } from "react-router-dom";
import {
  footerColumns,
  footerConnectLinks,
  footerPaymentMethods,
} from "../data/storeData";

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#0f172a] text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-[18px] font-semibold text-white">
                {col.title}
              </h3>

              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="inline-block text-[13px] text-white/60 transition duration-300 hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-3 text-[18px] font-semibold text-white">
              Connect
            </h3>

            <ul className="space-y-2">
              {footerConnectLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="inline-block text-[13px] text-white/60 transition duration-300 hover:translate-x-1 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[18px] font-semibold text-white">
              Address
            </h3>

            <div className="space-y-1 text-[12.5px] leading-5 text-white/60">
              <p className="font-semibold text-white">
                ARCOT INDIA PRIVATE LIMITED
              </p>
              <p>Bengaluru - 560022</p>
              <p>Email: sales@eleczo.com</p>
              <p>+91 9090903837</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-white/10" />

      <div className="w-full bg-[#000000]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-4 text-[12px] text-white/60 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <Link
              to="/sitemap"
              className="transition duration-300 hover:text-white"
            >
              Sitemap
            </Link>
            <Link
              to="/privacy"
              className="transition duration-300 hover:text-white"
            >
              Privacy
            </Link>
          </div>

          <p className="text-center md:text-left">
            © 2026 Arcot. All rights reserved.
          </p>

          <div className="flex gap-2">
            {footerPaymentMethods.map((item) => (
              <span
                key={item}
                className="rounded bg-white px-2 py-1 text-[10px] font-semibold text-black"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
