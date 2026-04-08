import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Landmark,
  Smartphone,
  Wallet,
  Plus,
  Pencil,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

const inputClass =
  "h-[48px] w-full rounded-[10px] border border-slate-200 bg-white px-4 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400";

const localCardsKey = "payment_cards";
const localPrefsKey = "payment_preferences";

const emptyCardForm = {
  id: null,
  cardHolder: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  type: "Visa",
};

function Label({ children, required = false }) {
  return (
    <label className="mb-2 block text-[14px] font-semibold text-slate-700">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

function buildAuthHeaders() {
  const token =
    localStorage.getItem("accessToken") ||
    localStorage.getItem("token") ||
    "";

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

function maskCardNumber(number = "") {
  const last4 = number.slice(-4);
  return `**** **** **** ${last4}`;
}

function getStoredCards() {
  try {
    return JSON.parse(localStorage.getItem(localCardsKey)) || [];
  } catch {
    return [];
  }
}

function getStoredPreferences() {
  try {
    return (
      JSON.parse(localStorage.getItem(localPrefsKey)) || {
        preferred_method: "card",
        preferred_upi_id: "",
        preferred_wallet: "Paytm",
      }
    );
  } catch {
    return {
      preferred_method: "card",
      preferred_upi_id: "",
      preferred_wallet: "Paytm",
    };
  }
}

export default function PaymentMethodsPage() {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [cards, setCards] = useState([]);
  const [preferences, setPreferences] = useState({
    preferred_method: "card",
    preferred_upi_id: "",
    preferred_wallet: "Paytm",
  });

  const [loadingCards, setLoadingCards] = useState(true);
  const [loadingPreferences, setLoadingPreferences] = useState(true);
  const [savingPreference, setSavingPreference] = useState(false);
  const [settingDefaultId, setSettingDefaultId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [apiAvailable, setApiAvailable] = useState(true);

  const [showCardForm, setShowCardForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyCardForm);
  const [formErrors, setFormErrors] = useState({});

  const defaultCard = useMemo(
    () => cards.find((item) => item.is_default),
    [cards]
  );

  const showMessage = (text) => {
    setMessage(text);
    setError("");
  };

  const showError = (text) => {
    setError(text);
    setMessage("");
  };

  const clearAlerts = () => {
    setMessage("");
    setError("");
  };

  const saveCardsToLocal = (data) => {
    localStorage.setItem(localCardsKey, JSON.stringify(data));
  };

  const savePrefsToLocal = (data) => {
    localStorage.setItem(localPrefsKey, JSON.stringify(data));
  };

  const loadCards = useCallback(async () => {
    try {
      setLoadingCards(true);

      const res = await fetch(`${API_BASE_URL}/api/payment-methods/`, {
        method: "GET",
        headers: buildAuthHeaders(),
      });

      if (!res.ok) {
        throw new Error("Unable to load payment methods");
      }

      const data = await res.json();
      const parsed = Array.isArray(data) ? data : data.results || [];
      setCards(parsed);
      saveCardsToLocal(parsed);
      setApiAvailable(true);
    } catch {
      const fallbackCards = getStoredCards();
      setCards(fallbackCards);
      setApiAvailable(false);
    } finally {
      setLoadingCards(false);
    }
  }, []);

  const loadPreferences = useCallback(async () => {
    try {
      setLoadingPreferences(true);

      const res = await fetch(`${API_BASE_URL}/api/payment-preferences/`, {
        method: "GET",
        headers: buildAuthHeaders(),
      });

      if (!res.ok) {
        throw new Error("Unable to load payment preferences");
      }

      const data = await res.json();
      const parsed = {
        preferred_method: data.preferred_method || "card",
        preferred_upi_id: data.preferred_upi_id || "",
        preferred_wallet: data.preferred_wallet || "Paytm",
      };

      setPreferences(parsed);
      savePrefsToLocal(parsed);
      setApiAvailable(true);
    } catch {
      const fallbackPrefs = getStoredPreferences();
      setPreferences(fallbackPrefs);
      setApiAvailable(false);
    } finally {
      setLoadingPreferences(false);
    }
  }, []);

  const loadAllData = useCallback(async () => {
    clearAlerts();
    setRefreshing(true);
    await Promise.all([loadCards(), loadPreferences()]);
    setRefreshing(false);
  }, [loadCards, loadPreferences]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  useEffect(() => {
    if (preferences?.preferred_method) {
      setSelectedMethod(preferences.preferred_method);
    }
  }, [preferences]);

  const handleSetDefaultCard = async (id) => {
    try {
      clearAlerts();
      setSettingDefaultId(id);

      if (apiAvailable) {
        const res = await fetch(`${API_BASE_URL}/api/payment-methods/default/`, {
          method: "POST",
          headers: buildAuthHeaders(),
          body: JSON.stringify({
            payment_method_id: id,
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to set default payment method");
        }
      }

      const updated = cards.map((item) => ({
        ...item,
        is_default: item.id === id,
      }));

      setCards(updated);
      saveCardsToLocal(updated);
      showMessage("Default card updated successfully");
    } catch (err) {
      showError(err.message || "Could not update default card");
    } finally {
      setSettingDefaultId(null);
    }
  };

  const handleDeleteCard = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this saved card?"
    );
    if (!confirmed) return;

    try {
      clearAlerts();
      setDeletingId(id);

      if (apiAvailable) {
        const res = await fetch(`${API_BASE_URL}/api/payment-methods/${id}/`, {
          method: "DELETE",
          headers: buildAuthHeaders(),
        });

        if (!res.ok) {
          throw new Error("Failed to remove saved card");
        }
      }

      const updated = cards.filter((item) => item.id !== id);
      setCards(updated);
      saveCardsToLocal(updated);
      showMessage("Saved card removed successfully");
    } catch (err) {
      showError(err.message || "Could not remove saved card");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSavePreferences = async () => {
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;

    if (selectedMethod === "upi" && preferences.preferred_upi_id.trim()) {
      if (!upiRegex.test(preferences.preferred_upi_id.trim())) {
        showError("Enter a valid UPI ID");
        return;
      }
    }

    try {
      clearAlerts();
      setSavingPreference(true);

      const payload = {
        preferred_method: selectedMethod,
        preferred_upi_id:
          selectedMethod === "upi"
            ? preferences.preferred_upi_id.trim()
            : preferences.preferred_upi_id,
        preferred_wallet: preferences.preferred_wallet,
      };

      if (apiAvailable) {
        const res = await fetch(`${API_BASE_URL}/api/payment-preferences/`, {
          method: "POST",
          headers: buildAuthHeaders(),
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error("Failed to save payment preference");
        }

        const data = await res.json();
        const updated = {
          preferred_method: data.preferred_method || selectedMethod,
          preferred_upi_id: data.preferred_upi_id || "",
          preferred_wallet: data.preferred_wallet || "Paytm",
        };

        setPreferences(updated);
        savePrefsToLocal(updated);
      } else {
        setPreferences(payload);
        savePrefsToLocal(payload);
      }

      showMessage("Payment preference saved successfully");
    } catch (err) {
      showError(err.message || "Could not save payment preference");
    } finally {
      setSavingPreference(false);
    }
  };

  const validateCardForm = () => {
    const newErrors = {};
    const cardNumberRegex = /^\d{16}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    const cvvRegex = /^\d{3}$/;

    if (!formData.cardHolder.trim()) {
      newErrors.cardHolder = "Card holder name is required";
    }

    if (!cardNumberRegex.test(formData.cardNumber)) {
      newErrors.cardNumber = "Card number must be exactly 16 digits";
    }

    if (!expiryRegex.test(formData.expiry)) {
      newErrors.expiry = "Expiry must be in MM/YY format";
    }

    if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = "CVV must be exactly 3 digits";
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddNewCard = () => {
    clearAlerts();
    setEditingId(null);
    setFormData(emptyCardForm);
    setFormErrors({});
    setShowCardForm(true);
  };

  const handleEditCard = (card) => {
    clearAlerts();
    setEditingId(card.id);
    setFormData({
      id: card.id,
      cardHolder: card.card_holder || card.cardHolder || "",
      cardNumber: card.full_number || card.cardNumber || "",
      expiry:
        card.expiry || 
        (card.expiry_month && card.expiry_year
          ? `${String(card.expiry_month).padStart(2, "0")}/${String(
              card.expiry_year
            ).slice(-2)}`
          : ""),
      cvv: "",
      type: card.brand || card.type || "Visa",
    });
    setFormErrors({});
    setShowCardForm(true);
  };

  const handleSaveCard = async () => {
    if (!validateCardForm()) return;

    try {
      clearAlerts();

      const last4 = formData.cardNumber.slice(-4);
      const [month, year] = formData.expiry.split("/");

      if (apiAvailable) {
        showError(
          "Backend gateway setup is not connected yet. For now, this card can be saved locally only after backend integration is added."
        );
        return;
      }

      let updatedCards = [];

      if (editingId) {
        updatedCards = cards.map((item) =>
          item.id === editingId
            ? {
                ...item,
                brand: formData.type,
                type: formData.type,
                card_holder: formData.cardHolder,
                last4,
                expiry_month: month,
                expiry_year: `20${year}`,
                cardNumber: formData.cardNumber,
                expiry: formData.expiry,
              }
            : item
        );
      } else {
        updatedCards = [
          ...cards,
          {
            id: Date.now(),
            brand: formData.type,
            type: formData.type,
            card_holder: formData.cardHolder,
            last4,
            expiry_month: month,
            expiry_year: `20${year}`,
            is_default: cards.length === 0,
            cardNumber: formData.cardNumber,
            expiry: formData.expiry,
          },
        ];
      }

      setCards(updatedCards);
      saveCardsToLocal(updatedCards);
      setShowCardForm(false);
      setEditingId(null);
      setFormData(emptyCardForm);
      setFormErrors({});
      showMessage("Card saved locally successfully");
    } catch (err) {
      showError(err.message || "Failed to save card");
    }
  };

  const handleCancelForm = () => {
    setShowCardForm(false);
    setEditingId(null);
    setFormData(emptyCardForm);
    setFormErrors({});
  };

  return (
    <section className="min-h-screen bg-[#f5f6f8] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-6 rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[13px] font-medium text-slate-500">
                My Account
              </p>
              <h1 className="mt-1 text-[28px] font-bold text-slate-900">
                Payment Methods
              </h1>
              <p className="mt-2 text-[14px] text-slate-600">
                Manage your saved cards and preferred payment options.
              </p>
            </div>

            <button
              type="button"
              onClick={loadAllData}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-slate-300 px-4 py-3 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {refreshing ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              Refresh
            </button>
          </div>

          {!apiAvailable && (
            <div className="mt-4 rounded-[10px] border border-amber-200 bg-amber-50 px-4 py-3 text-[14px] text-amber-700">
              Backend payment APIs are not connected right now. This page is using local saved data temporarily.
            </div>
          )}

          {message ? (
            <div className="mt-4 rounded-[10px] border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
              {message}
            </div>
          ) : null}

          {error ? (
            <div className="mt-4 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
              {error}
            </div>
          ) : null}
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="rounded-[14px] border border-slate-200 bg-white p-4 shadow-sm">
            <p className="mb-4 text-[14px] font-bold text-slate-900">
              Payment Options
            </p>

            <div className="space-y-3">
              {[
                { key: "card", label: "Cards", sub: "Saved debit & credit cards", icon: CreditCard },
                { key: "upi", label: "UPI", sub: "Preferred UPI option", icon: Smartphone },
                { key: "netbanking", label: "Net Banking", sub: "Bank payment preference", icon: Landmark },
                { key: "wallet", label: "Wallet", sub: "Preferred wallet option", icon: Wallet },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedMethod(item.key)}
                    className={`flex w-full items-center gap-3 rounded-[12px] border px-4 py-3 text-left transition ${
                      selectedMethod === item.key
                        ? "border-[#2563eb] bg-[#eff6ff]"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={
                        selectedMethod === item.key
                          ? "text-[#2563eb]"
                          : "text-slate-500"
                      }
                    />
                    <div>
                      <p className="text-[14px] font-semibold text-slate-900">
                        {item.label}
                      </p>
                      <p className="text-[12px] text-slate-500">{item.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            {selectedMethod === "card" && (
              <>
                <div className="flex flex-col gap-4 rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-[22px] font-bold text-slate-900">
                      Saved Cards
                    </h2>
                    <p className="mt-1 text-[14px] text-slate-600">
                      Add and manage your cards here.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddNewCard}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#2563eb] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8]"
                  >
                    <Plus size={18} />
                    Add New Card
                  </button>
                </div>

                {showCardForm && (
                  <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-[20px] font-bold text-slate-900">
                        {editingId ? "Edit Card" : "Add New Card"}
                      </h3>

                      <button
                        type="button"
                        onClick={handleCancelForm}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <div>
                        <Label required>Card Holder Name</Label>
                        <input
                          type="text"
                          value={formData.cardHolder}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              cardHolder: e.target.value,
                            }))
                          }
                          placeholder="Enter card holder name"
                          className={inputClass}
                        />
                        {formErrors.cardHolder && (
                          <p className="mt-1 text-[12px] text-red-500">
                            {formErrors.cardHolder}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label required>Card Type</Label>
                        <select
                          value={formData.type}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              type: e.target.value,
                            }))
                          }
                          className={inputClass}
                        >
                          <option value="Visa">Visa</option>
                          <option value="MasterCard">MasterCard</option>
                          <option value="RuPay">RuPay</option>
                        </select>
                      </div>

                      <div>
                        <Label required>Card Number</Label>
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            if (value.length <= 16) {
                              setFormData((prev) => ({
                                ...prev,
                                cardNumber: value,
                              }));
                            }
                          }}
                          placeholder="Enter 16-digit card number"
                          className={inputClass}
                        />
                        {formErrors.cardNumber && (
                          <p className="mt-1 text-[12px] text-red-500">
                            {formErrors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label required>Expiry (MM/YY)</Label>
                        <input
                          type="text"
                          value={formData.expiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/[^\d/]/g, "");
                            if (value.length === 2 && !value.includes("/")) {
                              value = `${value}/`;
                            }
                            if (value.length <= 5) {
                              setFormData((prev) => ({
                                ...prev,
                                expiry: value,
                              }));
                            }
                          }}
                          placeholder="MM/YY"
                          className={inputClass}
                        />
                        {formErrors.expiry && (
                          <p className="mt-1 text-[12px] text-red-500">
                            {formErrors.expiry}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label required>CVV</Label>
                        <input
                          type="password"
                          value={formData.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            if (value.length <= 3) {
                              setFormData((prev) => ({
                                ...prev,
                                cvv: value,
                              }));
                            }
                          }}
                          placeholder="Enter CVV"
                          className={inputClass}
                        />
                        {formErrors.cvv && (
                          <p className="mt-1 text-[12px] text-red-500">
                            {formErrors.cvv}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={handleCancelForm}
                        className="rounded-[10px] border border-slate-300 px-7 py-3 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveCard}
                        className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1d4ed8]"
                      >
                        <Plus size={17} />
                        Save Card
                      </button>
                    </div>
                  </div>
                )}

                {loadingCards ? (
                  <div className="rounded-[14px] border border-slate-200 bg-white p-10 text-center shadow-sm">
                    <Loader2 size={24} className="mx-auto animate-spin text-slate-500" />
                    <p className="mt-3 text-[14px] text-slate-600">
                      Loading saved cards...
                    </p>
                  </div>
                ) : cards.length > 0 ? (
                  <div className="grid gap-5 md:grid-cols-2">
                    {cards.map((card) => (
                      <div
                        key={card.id}
                        className="rounded-[16px] border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-700">
                            <CreditCard size={14} />
                            {card.brand || card.type || "Card"}
                          </div>

                          {card.is_default && (
                            <span className="rounded-full bg-green-100 px-3 py-1 text-[12px] font-semibold text-green-700">
                              Default
                            </span>
                          )}
                        </div>

                        <div className="mt-5 rounded-[16px] bg-slate-900 p-5 text-white">
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-medium text-white/80">
                              Saved Card
                            </span>
                            <CreditCard size={18} className="text-white/80" />
                          </div>

                          <p className="mt-6 text-[22px] font-semibold tracking-[0.18em]">
                            {card.last4
                              ? `**** **** **** ${card.last4}`
                              : maskCardNumber(card.cardNumber || "")}
                          </p>

                          <div className="mt-6 flex items-end justify-between gap-4">
                            <div>
                              <p className="text-[11px] uppercase text-white/60">
                                Card Holder
                              </p>
                              <p className="mt-1 text-[14px] font-semibold">
                                {card.card_holder || card.cardHolder || "Saved User"}
                              </p>
                            </div>

                            <div>
                              <p className="text-[11px] uppercase text-white/60">
                                Expiry
                              </p>
                              <p className="mt-1 text-[14px] font-semibold">
                                {card.expiry ||
                                  (card.expiry_month && card.expiry_year
                                    ? `${String(card.expiry_month).padStart(2, "0")}/${String(
                                        card.expiry_year
                                      ).slice(-2)}`
                                    : "--/--")}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => handleEditCard(card)}
                            className="inline-flex items-center gap-2 rounded-[10px] border border-slate-300 px-4 py-2 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            <Pencil size={15} />
                            Edit
                          </button>

                          {!card.is_default && (
                            <button
                              type="button"
                              onClick={() => handleSetDefaultCard(card.id)}
                              disabled={settingDefaultId === card.id}
                              className="inline-flex items-center gap-2 rounded-[10px] bg-slate-900 px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {settingDefaultId === card.id ? (
                                <Loader2 size={15} className="animate-spin" />
                              ) : (
                                <CheckCircle2 size={15} />
                              )}
                              Set Default
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleDeleteCard(card.id)}
                            disabled={deletingId === card.id}
                            className="inline-flex items-center gap-2 rounded-[10px] border border-red-200 px-4 py-2 text-[14px] font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {deletingId === card.id ? (
                              <Loader2 size={15} className="animate-spin" />
                            ) : (
                              <Trash2 size={15} />
                            )}
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[14px] border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
                    <h3 className="text-[18px] font-semibold text-slate-900">
                      No saved cards found
                    </h3>
                    <p className="mt-2 text-[14px] text-slate-500">
                      Click Add New Card to save one.
                    </p>
                  </div>
                )}

                {defaultCard ? (
                  <div className="rounded-[14px] border border-green-200 bg-green-50 p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 text-green-600" />
                      <div>
                        <p className="text-[14px] font-semibold text-slate-900">
                          Default card selected
                        </p>
                        <p className="mt-1 text-[13px] text-slate-600">
                          {(defaultCard.brand || defaultCard.type || "Card")} ending in{" "}
                          {defaultCard.last4 || (defaultCard.cardNumber || "").slice(-4)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </>
            )}

            {selectedMethod === "upi" && (
              <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-[22px] font-bold text-slate-900">UPI</h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  Save your preferred UPI ID for faster checkout selection.
                </p>

                {loadingPreferences ? (
                  <div className="mt-6 flex items-center gap-2 text-[14px] text-slate-600">
                    <Loader2 size={16} className="animate-spin" />
                    Loading preference...
                  </div>
                ) : (
                  <>
                    <div className="mt-6 max-w-[520px]">
                      <Label>UPI ID</Label>
                      <input
                        type="text"
                        value={preferences.preferred_upi_id}
                        onChange={(e) =>
                          setPreferences((prev) => ({
                            ...prev,
                            preferred_upi_id: e.target.value,
                          }))
                        }
                        placeholder="example@okaxis"
                        className={inputClass}
                      />
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleSavePreferences}
                        disabled={savingPreference}
                        className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {savingPreference ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={16} />
                        )}
                        Save Preference
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {selectedMethod === "netbanking" && (
              <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-[22px] font-bold text-slate-900">
                  Net Banking
                </h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  Choose your preferred bank during checkout.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak", "Canara Bank"].map(
                    (bank) => (
                      <div
                        key={bank}
                        className="rounded-[12px] border border-slate-200 bg-slate-50 px-4 py-4 text-[14px] font-semibold text-slate-700"
                      >
                        {bank}
                      </div>
                    )
                  )}
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    disabled={savingPreference}
                    className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {savingPreference ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={16} />
                    )}
                    Save Preference
                  </button>
                </div>
              </div>
            )}

            {selectedMethod === "wallet" && (
              <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-[22px] font-bold text-slate-900">Wallet</h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  Save your preferred wallet choice.
                </p>

                {loadingPreferences ? (
                  <div className="mt-6 flex items-center gap-2 text-[14px] text-slate-600">
                    <Loader2 size={16} className="animate-spin" />
                    Loading preference...
                  </div>
                ) : (
                  <>
                    <div className="mt-6 max-w-[420px]">
                      <Label required>Wallet Name</Label>
                      <select
                        value={preferences.preferred_wallet}
                        onChange={(e) =>
                          setPreferences((prev) => ({
                            ...prev,
                            preferred_wallet: e.target.value,
                          }))
                        }
                        className={inputClass}
                      >
                        <option value="Paytm">Paytm</option>
                        <option value="PhonePe">PhonePe</option>
                        <option value="Amazon Pay">Amazon Pay</option>
                        <option value="Mobikwik">Mobikwik</option>
                      </select>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleSavePreferences}
                        disabled={savingPreference}
                        className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {savingPreference ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={16} />
                        )}
                        Save Preference
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="mt-0.5 text-green-600" />
                <div>
                  <h3 className="text-[15px] font-semibold text-slate-900">
                    Secure Payments
                  </h3>
                  <p className="mt-1 text-[13px] text-slate-600">
                    For real production, full card number and CVV should be handled only through a payment gateway.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
