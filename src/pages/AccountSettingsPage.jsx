import {
  UserCircle2,
  ExternalLink,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../data/appCore";

export default function AccountSettingsPage() {
  const currentUser = getCurrentUser() || {};
  const displayName = currentUser.name || currentUser.email || currentUser.mobile || "My Account";
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <section className="bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-[28px] font-bold text-black">Account Settings</h1>
            <p className="mt-1 text-[15px] text-slate-600">
              Manage your profile and account preferences
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-[16px] font-semibold text-white">
              {userInitial}
            </div>

            <div>
              <p className="text-[15px] font-semibold text-black">{displayName}</p>
              <span className="inline-block rounded-full bg-[#e5e7eb] px-2 py-[2px] text-[11px] font-medium text-[#374151]">
                B2C Account
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4">
            <div className="flex gap-6 text-[14px] font-medium">
              <button className="border-b-2 border-[#111111] py-3 text-[#111111]">
                Profile Information
              </button>

              <Link
                to="/convert-to-b2b"
                className="flex items-center gap-1 py-3 text-slate-500 hover:text-[#111111]"
              >
                Convert to B2B <ExternalLink size={14} />
              </Link>

              <Link to="/security" className="py-3 text-slate-500 hover:text-[#111111]">
                Security
              </Link>
            </div>
          </div>

          <div className="px-5 py-5">
            <h2 className="text-[18px] font-semibold text-black">Personal Information</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={currentUser.name || ""}
                  readOnly
                  className="h-[48px] w-full rounded-lg border border-slate-300 px-3 text-[14px] outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={currentUser.mobile || ""}
                    readOnly
                    className="h-[48px] w-full rounded-lg border border-slate-300 pl-9 pr-3 text-[14px] outline-none focus:border-[#111111]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-[13px] font-medium text-slate-700">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    value={currentUser.email || ""}
                    readOnly
                    className="h-[48px] w-full rounded-lg border border-slate-300 pl-9 pr-3 text-[14px] outline-none focus:border-[#111111]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-[18px] font-semibold text-black">Your Arcot Team</h2>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white">
                      <UserCircle2 size={18} />
                    </div>

                    <div>
                      <h3 className="text-[15px] font-semibold text-[#111111]">Arcot.Com</h3>
                      <p className="text-[12px] text-[#111111]">Account Support</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-[13px] text-[#374151]">
                    <div className="flex items-center gap-2">
                      <Phone size={14} />
                      <span>+919090903837</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Mail size={14} />
                      <span>sales@eleczo.com</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MessageCircle size={14} />
                      <span>WhatsApp: +919090903837</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-white">
                      <UserCircle2 size={18} />
                    </div>

                    <div>
                      <h3 className="text-[15px] font-semibold text-slate-700">Arcot.Com</h3>
                      <p className="text-[12px] text-slate-600">Business Support</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-[13px] text-slate-700">
                    <div className="flex items-center gap-2">
                      <Phone size={14} />
                      <span>+919090903837</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Mail size={14} />
                      <span>sales@eleczo.com</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MessageCircle size={14} />
                      <span>WhatsApp: +919090903837</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button className="h-[44px] rounded-lg bg-[#111111] px-6 text-[14px] font-semibold text-white hover:bg-[#000000]">
            Save
          </button>
        </div>
      </div>
    </section>
  );
}
