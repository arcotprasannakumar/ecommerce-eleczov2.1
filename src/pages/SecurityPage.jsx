import { Mail, Shield, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { getCurrentUser } from "../data/appCore";

export default function SecurityPage() {
  const [showPwd, setShowPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [message, setMessage] = useState("");
  const currentUser = getCurrentUser() || {};
  const displayEmail = currentUser.email || "your-email@example.com";

  return (
    <>
      <section className="bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px]">

          {/* Title */}
          <h1 className="text-[26px] font-semibold text-black">
            Account Settings
          </h1>
          <p className="text-[14px] text-slate-600">
            Manage your profile and account preferences
          </p>

          {/* Card */}
          <div className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            {message ? (
              <div className="mb-4 rounded-[10px] border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] text-slate-700">
                {message}
              </div>
            ) : null}

            {/* Heading */}
            <h2 className="text-[18px] font-semibold text-black mb-4">
              Change Email and Password
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* Email */}
              <div>
                <label className="text-[13px] font-medium text-slate-700">
                  Email *
                </label>

                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    value={displayEmail}
                    disabled
                    className="h-[44px] w-full rounded-md border border-slate-300 bg-slate-100 pl-9 pr-3 text-[14px]"
                  />
                </div>
              </div>

              {/* Current Password */}
              <div>
                <label className="text-[13px] font-medium text-slate-700">
                  Current Password *
                </label>

                <div className="relative mt-1">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type={showPwd ? "text" : "password"}
                    placeholder="Enter current password"
                    className="h-[44px] w-full rounded-md border border-slate-300 pl-9 pr-10 text-[14px] outline-none focus:border-[#111111]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="text-[13px] font-medium text-slate-700">
                  New Password *
                </label>

                <div className="relative mt-1">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type={showNewPwd ? "text" : "password"}
                    placeholder="Enter new password"
                    className="h-[44px] w-full rounded-md border border-slate-300 pl-9 pr-10 text-[14px] outline-none focus:border-[#111111]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPwd(!showNewPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showNewPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <p className="mt-1 text-[12px] text-slate-500">
                  Password Strength: No Password
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-[13px] font-medium text-slate-700">
                  Confirm New Password *
                </label>

                <div className="relative mt-1">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type={showConfirmPwd ? "text" : "password"}
                    placeholder="Confirm new password"
                    className="h-[44px] w-full rounded-md border border-slate-300 pl-9 pr-10 text-[14px] outline-none focus:border-[#111111]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showConfirmPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

            </div>

            {/* Button */}
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setMessage(
                    "Password update is ready for backend integration. Current frontend flow keeps account data local to this device."
                  )
                }
                className="h-[42px] rounded-md bg-[#111111] px-6 text-[14px] font-semibold text-white hover:bg-[#244fc4]"
              >
                Update Password
              </button>
            </div>

          </div>

          {/* Bottom Save */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() =>
                setMessage("Account security settings were saved in the frontend session.")
              }
              className="h-[42px] rounded-md bg-[#111111] px-6 text-[14px] font-semibold text-white"
            >
              Save
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
