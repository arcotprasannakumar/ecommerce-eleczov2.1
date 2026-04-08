import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/AI LOGO (2).png";
import { registerUser } from "../data/appCore";

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo =
    location.state?.redirectTo && location.state.redirectTo !== "/register"
      ? location.state.redirectTo
      : "/account-settings";

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    password: "",
    newsletterOptIn: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState(() =>
    typeof location.state?.infoMessage === "string" ? location.state.infoMessage : ""
  );

  const handleChange = (key, value) => {
    setFormData((current) => ({
      ...current,
      [key]: value,
    }));
    setError("");
    setInfoMessage("");
  };

  const handleCreateAccount = () => {
    const { fullName, mobile, email, password } = formData;

    if (!fullName.trim() || !mobile.trim() || !email.trim() || !password.trim()) {
      setError("Fill in all required fields to continue.");
      return;
    }

    if (!/^\d{10}$/.test(mobile.trim())) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");

    const registeredUser = registerUser({
      name: fullName,
      mobile,
      email,
      password,
    });

    navigate("/login", {
      state: {
        redirectTo,
        identifier: registeredUser.email,
        infoMessage: "Account created successfully. Sign in to continue.",
      },
    });
  };

  return (
    <main className="min-h-[calc(100vh-180px)] bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[430px]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <section className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          <div className="border-b border-slate-100 px-7 py-6 text-center">
            <img src={logo} alt="Arcot" className="mx-auto h-16 w-auto object-contain" />
          </div>

          <div className="px-7 py-7 sm:px-8">
            <div className="space-y-5">
              <div>
                <h1 className="text-[28px] font-semibold text-slate-900">Create Account</h1>
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(event) => handleChange("fullName", event.target.value)}
                  placeholder="Enter your full name"
                  className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Mobile No
                </label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(event) => handleChange("mobile", event.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="Enter mobile number"
                  className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="Enter your email"
                  className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[13px] font-medium text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(event) => handleChange("password", event.target.value)}
                    placeholder="Enter password"
                    className="h-12 w-full rounded-[12px] border border-slate-300 px-4 pr-12 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-slate-500 transition hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-3 text-[13px] text-slate-700">
                <input
                  type="checkbox"
                  checked={formData.newsletterOptIn}
                  onChange={(event) => handleChange("newsletterOptIn", event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#111111] focus:ring-[#111111]"
                />
                Sign Up for Newsletter
              </label>

              {error ? (
                <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                  {error}
                </p>
              ) : null}

              {infoMessage ? (
                <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                  {infoMessage}
                </p>
              ) : null}

              <button
                type="button"
                onClick={handleCreateAccount}
                className="h-11 w-full rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white transition hover:bg-[#000000]"
              >
                Create Account
              </button>

              <div className="flex items-center gap-3 text-[12px] text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                OR
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <Link
                to="/login"
                state={{ redirectTo }}
                className="flex h-11 w-full items-center justify-center rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Login
              </Link>

              <Link
                to="/security"
                className="block text-center text-[13px] font-medium text-[#111111] transition hover:text-[#000000]"
              >
                Forgot Password?
              </Link>

              <p className="text-center text-[13px] text-slate-500">Buying for work?</p>

              <Link
                to="/convert-to-b2b"
                className="flex h-11 w-full items-center justify-center rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Create a free business account
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
