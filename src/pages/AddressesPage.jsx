// import { useState } from "react";
// import {
//   User,
//   Phone,
//   Mail,
//   ChevronDown,
//   MapPin,
//   Pencil,
//   Trash2,
//   Plus,
//   Save,
// } from "lucide-react";

// const emptyForm = {
//   id: null,
//   fullName: "",
//   phone: "",
//   email: "",
//   alternatePhone: "",
//   type: "",
//   addressLine1: "",
//   addressLine2: "",
//   pincode: "",
//   country: "India",
//   state: "",
//   city: "",
//   area: "",
// };

// const initialAddresses = [
//   {
//     id: 1,
//     fullName: "rohith",
//     phone: "6304871056",
//     email: "rohith12@gmail.com",
//     alternatePhone: "",
//     type: "Home",
//     addressLine1: "12-45 Main Road",
//     addressLine2: "",
//     pincode: "521228",
//     country: "India",
//     state: "Andhra Pradesh",
//     city: "Vijayawada",
//     area: "Benz Circle",
//   },
// ];

// const inputClass =
//   "h-[48px] w-full rounded-[10px] border border-slate-200 bg-white px-4 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400";

// const iconInputClass = `${inputClass} pl-11`;

// function Label({ children, required = false }) {
//   return (
//     <label className="mb-2 block text-[14px] font-semibold text-slate-700">
//       {children} {required && <span className="text-red-500">*</span>}
//     </label>
//   );
// }

// function InputWithIcon({ icon: Icon, children }) {
//   return (
//     <div className="relative">
//       <Icon
//         size={18}
//         className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//       />
//       {children}
//     </div>
//   );
// }

// export default function AddressesPage() {
//   const [addresses, setAddresses] = useState(initialAddresses);
//   const [showForm, setShowForm] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [formData, setFormData] = useState(emptyForm);
//   const [errors, setErrors] = useState({});

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [field]: "",
//     }));
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     const phoneRegex = /^[6-9]\d{9}$/;
//     const pincodeRegex = /^\d{6}$/;
//     const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

//     if (!formData.fullName.trim()) {
//       newErrors.fullName = "Full name is required";
//     }

//     if (!formData.phone.trim()) {
//       newErrors.phone = "Phone number is required";
//     } else if (!phoneRegex.test(formData.phone)) {
//       newErrors.phone =
//         "Phone number must be 10 digits and start with 6, 7, 8, or 9";
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!emailRegex.test(formData.email)) {
//       newErrors.email = "Email must be a valid @gmail.com address";
//     }

//     if (formData.alternatePhone.trim()) {
//       if (!phoneRegex.test(formData.alternatePhone)) {
//         newErrors.alternatePhone =
//           "Alternate mobile must be 10 digits and start with 6, 7, 8, or 9";
//       }
//     }

//     if (!formData.type.trim()) {
//       newErrors.type = "Address type is required";
//     }

//     if (!formData.addressLine1.trim()) {
//       newErrors.addressLine1 = "Street address is required";
//     }

//     if (!formData.pincode.trim()) {
//       newErrors.pincode = "Postal code is required";
//     } else if (!pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Postal code must be exactly 6 digits";
//     }

//     if (!formData.country.trim()) {
//       newErrors.country = "Country is required";
//     }

//     if (!formData.state.trim()) {
//       newErrors.state = "State/Province is required";
//     }

//     if (!formData.city.trim()) {
//       newErrors.city = "City is required";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const openAddForm = () => {
//     setEditingId(null);
//     setFormData(emptyForm);
//     setErrors({});
//     setShowForm(true);
//   };

//   const openEditForm = (address) => {
//     setEditingId(address.id);
//     setFormData(address);
//     setErrors({});
//     setShowForm(true);
//   };

//   const handleSave = () => {
//     if (!validateForm()) return;

//     if (editingId) {
//       setAddresses((prev) =>
//         prev.map((item) =>
//           item.id === editingId ? { ...formData, id: editingId } : item
//         )
//       );
//     } else {
//       setAddresses((prev) => [...prev, { ...formData, id: Date.now() }]);
//     }

//     setShowForm(false);
//     setEditingId(null);
//     setFormData(emptyForm);
//     setErrors({});
//   };

//   const handleDelete = (id) => {
//     setAddresses((prev) => prev.filter((item) => item.id !== id));
//   };

//   const handleCancel = () => {
//     setShowForm(false);
//     setEditingId(null);
//     setFormData(emptyForm);
//     setErrors({});
//   };

//   return (
//     <section className="min-h-screen bg-[#f5f6f8] px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1080px]">
//         <div className="mb-6 flex flex-col gap-4 rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <p className="text-[13px] font-medium text-slate-500">My Account</p>
//             <h1 className="mt-1 text-[28px] font-bold text-slate-900">
//               Addresses
//             </h1>
//             <p className="mt-2 text-[14px] text-slate-600">
//               Manage your saved address details
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={openAddForm}
//             className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#2563eb] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8]"
//           >
//             <Plus size={18} />
//             Add New Address
//           </button>
//         </div>

//         {!showForm && (
//           <div className="grid gap-5 md:grid-cols-2">
//             {addresses.length > 0 ? (
//               addresses.map((item) => (
//                 <div
//                   key={item.id}
//                   className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm"
//                 >
//                   <div className="flex items-center justify-between gap-3">
//                     <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-700">
//                       {item.type}
//                     </span>
//                   </div>

//                   <div className="mt-4 space-y-3 text-[14px] text-slate-700">
//                     <div className="flex items-center gap-2">
//                       <User size={16} className="text-slate-400" />
//                       <span className="font-semibold">{item.fullName}</span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <Phone size={16} className="text-slate-400" />
//                       <span>{item.phone}</span>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <Mail size={16} className="text-slate-400" />
//                       <span>{item.email}</span>
//                     </div>

//                     <div className="flex items-start gap-2">
//                       <MapPin size={16} className="mt-0.5 text-slate-400" />
//                       <span>
//                         {item.addressLine1}
//                         {item.addressLine2 ? `, ${item.addressLine2}` : ""}
//                         {item.area ? `, ${item.area}` : ""}, {item.city},{" "}
//                         {item.state}, {item.country} - {item.pincode}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="mt-5 flex flex-wrap gap-3">
//                     <button
//                       type="button"
//                       onClick={() => openEditForm(item)}
//                       className="inline-flex items-center gap-2 rounded-[10px] border border-slate-300 px-4 py-2 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50"
//                     >
//                       <Pencil size={16} />
//                       Edit
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => handleDelete(item.id)}
//                       className="inline-flex items-center gap-2 rounded-[10px] border border-red-200 px-4 py-2 text-[14px] font-semibold text-red-600 transition hover:bg-red-50"
//                     >
//                       <Trash2 size={16} />
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-span-full rounded-[14px] border border-dashed border-slate-300 bg-white p-10 text-center">
//                 <h3 className="text-[18px] font-semibold text-slate-900">
//                   No addresses added
//                 </h3>
//                 <p className="mt-2 text-[14px] text-slate-500">
//                   Add a new address to manage delivery details.
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {showForm && (
//           <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
//             <h2 className="text-[20px] font-bold text-slate-900">
//               {editingId ? "Edit Address" : "Add New Address"}
//             </h2>

//             <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
//               <div>
//                 <Label required>Full Name</Label>
//                 <InputWithIcon icon={User}>
//                   <input
//                     type="text"
//                     value={formData.fullName}
//                     onChange={(e) => handleChange("fullName", e.target.value)}
//                     placeholder="Enter full name"
//                     className={iconInputClass}
//                   />
//                 </InputWithIcon>
//                 {errors.fullName && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.fullName}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>Phone Number</Label>
//                 <InputWithIcon icon={Phone}>
//                   <input
//                     type="text"
//                     value={formData.phone}
//                     onChange={(e) => {
//                       const value = e.target.value.replace(/\D/g, "");
//                       if (value.length <= 10) {
//                         handleChange("phone", value);
//                       }
//                     }}
//                     placeholder="Enter phone number"
//                     className={iconInputClass}
//                   />
//                 </InputWithIcon>
//                 {errors.phone && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.phone}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>Email</Label>
//                 <InputWithIcon icon={Mail}>
//                   <input
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => handleChange("email", e.target.value)}
//                     placeholder="Enter email"
//                     className={iconInputClass}
//                   />
//                 </InputWithIcon>
//                 {errors.email && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.email}</p>
//                 )}
//               </div>

//               <div>
//                 <Label>Alternate Mobile Number</Label>
//                 <InputWithIcon icon={Phone}>
//                   <input
//                     type="text"
//                     value={formData.alternatePhone}
//                     onChange={(e) => {
//                       const value = e.target.value.replace(/\D/g, "");
//                       if (value.length <= 10) {
//                         handleChange("alternatePhone", value);
//                       }
//                     }}
//                     placeholder="Enter alternate mobile number"
//                     className={iconInputClass}
//                   />
//                 </InputWithIcon>
//                 {errors.alternatePhone && (
//                   <p className="mt-1 text-[12px] text-red-500">
//                     {errors.alternatePhone}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <Label required>Address Type</Label>
//                 <div className="relative">
//                   <select
//                     value={formData.type}
//                     onChange={(e) => handleChange("type", e.target.value)}
//                     className={`${inputClass} appearance-none pr-10`}
//                   >
//                     <option value="">Select Address Type</option>
//                     <option value="Home">Home</option>
//                     <option value="Office">Office</option>
//                     <option value="Other">Other</option>
//                   </select>
//                   <ChevronDown
//                     size={18}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//                 {errors.type && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.type}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>Street Address</Label>
//                 <input
//                   type="text"
//                   value={formData.addressLine1}
//                   onChange={(e) => handleChange("addressLine1", e.target.value)}
//                   placeholder="Enter address line 1"
//                   className={inputClass}
//                 />
//                 {errors.addressLine1 && (
//                   <p className="mt-1 text-[12px] text-red-500">
//                     {errors.addressLine1}
//                   </p>
//                 )}
//               </div>

//               <div className="md:col-start-2">
//                 <input
//                   type="text"
//                   value={formData.addressLine2}
//                   onChange={(e) => handleChange("addressLine2", e.target.value)}
//                   placeholder="Enter address line 2"
//                   className={inputClass}
//                 />
//               </div>

//               <div>
//                 <Label required>Zip/Postal Code</Label>
//                 <input
//                   type="text"
//                   value={formData.pincode}
//                   onChange={(e) => {
//                     const value = e.target.value.replace(/\D/g, "");
//                     if (value.length <= 6) {
//                       handleChange("pincode", value);
//                     }
//                   }}
//                   placeholder="Enter pincode"
//                   className={inputClass}
//                 />
//                 {errors.pincode && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.pincode}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>Country</Label>
//                 <div className="relative">
//                   <select
//                     value={formData.country}
//                     onChange={(e) => handleChange("country", e.target.value)}
//                     className={`${inputClass} appearance-none pr-10`}
//                   >
//                     <option value="India">India</option>
//                   </select>
//                   <ChevronDown
//                     size={18}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//                 {errors.country && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.country}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>State/Province</Label>
//                 <div className="relative">
//                   <select
//                     value={formData.state}
//                     onChange={(e) => handleChange("state", e.target.value)}
//                     className={`${inputClass} appearance-none pr-10`}
//                   >
//                     <option value="">State/Province</option>
//                     <option value="Andhra Pradesh">Andhra Pradesh</option>
//                     <option value="Telangana">Telangana</option>
//                     <option value="Tamil Nadu">Tamil Nadu</option>
//                     <option value="Karnataka">Karnataka</option>
//                     <option value="Kerala">Kerala</option>
//                   </select>
//                   <ChevronDown
//                     size={18}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//                 {errors.state && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.state}</p>
//                 )}
//               </div>

//               <div>
//                 <Label required>City</Label>
//                 <input
//                   type="text"
//                   value={formData.city}
//                   onChange={(e) => handleChange("city", e.target.value)}
//                   placeholder="Enter city"
//                   className={inputClass}
//                 />
//                 {errors.city && (
//                   <p className="mt-1 text-[12px] text-red-500">{errors.city}</p>
//                 )}
//               </div>

//               <div>
//                 <Label>Area/Town</Label>
//                 <input
//                   type="text"
//                   value={formData.area}
//                   onChange={(e) => handleChange("area", e.target.value)}
//                   placeholder="Enter area or town"
//                   className={inputClass}
//                 />
//               </div>
//             </div>

//             <div className="mt-10 flex items-center justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 className="rounded-[10px] border border-slate-300 px-7 py-3 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={handleSave}
//                 className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1d4ed8]"
//               >
//                 <Save size={17} />
//                 Save Address
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  ChevronDown,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  Save,
} from "lucide-react";

const emptyForm = {
  id: null,
  fullName: "",
  phone: "",
  email: "",
  alternatePhone: "",
  type: "",
  addressLine1: "",
  addressLine2: "",
  pincode: "",
  country: "India",
  state: "",
  city: "",
  area: "",
};

const initialAddresses = [
  {
    id: 1,
    fullName: "rohith",
    phone: "6304871056",
    email: "rohith12@gmail.com",
    alternatePhone: "",
    type: "Home",
    addressLine1: "12-45 Main Road",
    addressLine2: "",
    pincode: "521228",
    country: "India",
    state: "Andhra Pradesh",
    city: "Vijayawada",
    area: "Benz Circle",
  },
];

const inputClass =
  "h-[48px] w-full rounded-[10px] border border-slate-200 bg-white px-4 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-blue-100";

const iconInputClass = `${inputClass} pl-11`;

function Label({ children, required = false }) {
  return (
    <label className="mb-2 block text-[14px] font-semibold text-slate-700">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

function InputWithIcon({ icon: Icon, children }) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
      ) : null}
      {children}
    </div>
  );
}

function ErrorText({ message }) {
  if (!message) return null;

  return <p className="mt-1 text-[12px] text-red-500">{message}</p>;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const phoneRegex = /^[6-9]\d{9}$/;
    const pincodeRegex = /^\d{6}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone =
        "Phone number must be 10 digits and start with 6, 7, 8, or 9";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Email must be a valid @gmail.com address";
    }

    if (formData.alternatePhone.trim()) {
      if (!phoneRegex.test(formData.alternatePhone)) {
        newErrors.alternatePhone =
          "Alternate mobile must be 10 digits and start with 6, 7, 8, or 9";
      }
    }

    if (!formData.type.trim()) {
      newErrors.type = "Address type is required";
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = "Street address is required";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = "Postal code is required";
    } else if (!pincodeRegex.test(formData.pincode)) {
      newErrors.pincode = "Postal code must be exactly 6 digits";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setErrors({});
    setShowForm(true);
  };

  const openEditForm = (address) => {
    setEditingId(address.id);
    setFormData(address);
    setErrors({});
    setShowForm(true);
  };

  const handleSave = () => {
    if (!validateForm()) return;

    if (editingId) {
      setAddresses((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
    } else {
      setAddresses((prev) => [...prev, { ...formData, id: Date.now() }]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setErrors({});
  };

  const handleDelete = (id) => {
    setAddresses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setErrors({});
  };

  return (
    <section className="min-h-screen bg-[#f5f6f8] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-6 flex flex-col gap-4 rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-500">My Account</p>
            <h1 className="mt-1 text-[28px] font-bold text-slate-900">
              Addresses
            </h1>
            <p className="mt-2 text-[14px] text-slate-600">
              Manage your saved address details
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#2563eb] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#1d4ed8]"
          >
            <Plus size={18} />
            Add New Address
          </button>
        </div>

        {!showForm && (
          <div className="grid gap-5 md:grid-cols-2">
            {addresses.length > 0 ? (
              addresses.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-700">
                      {item.type}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-[14px] text-slate-700">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-slate-400" />
                      <span className="font-semibold">{item.fullName}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-slate-400" />
                      <span>{item.phone}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-slate-400" />
                      <span>{item.email}</span>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 text-slate-400" />
                      <span>
                        {item.addressLine1}
                        {item.addressLine2 ? `, ${item.addressLine2}` : ""}
                        {item.area ? `, ${item.area}` : ""}
                        {item.city ? `, ${item.city}` : ""}
                        {item.state ? `, ${item.state}` : ""}
                        {item.country ? `, ${item.country}` : ""} - {item.pincode}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      className="inline-flex items-center gap-2 rounded-[10px] border border-slate-300 px-4 py-2 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-2 rounded-[10px] border border-red-200 px-4 py-2 text-[14px] font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-[14px] border border-dashed border-slate-300 bg-white p-10 text-center">
                <h3 className="text-[18px] font-semibold text-slate-900">
                  No addresses added
                </h3>
                <p className="mt-2 text-[14px] text-slate-500">
                  Add a new address to manage delivery details.
                </p>
              </div>
            )}
          </div>
        )}

        {showForm && (
          <div className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-[20px] font-bold text-slate-900">
              {editingId ? "Edit Address" : "Add New Address"}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
              <div>
                <Label required>Full Name</Label>
                <InputWithIcon icon={User}>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Enter full name"
                    className={iconInputClass}
                  />
                </InputWithIcon>
                <ErrorText message={errors.fullName} />
              </div>

              <div>
                <Label required>Phone Number</Label>
                <InputWithIcon icon={Phone}>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      if (value.length <= 10) {
                        handleChange("phone", value);
                      }
                    }}
                    placeholder="Enter phone number"
                    className={iconInputClass}
                  />
                </InputWithIcon>
                <ErrorText message={errors.phone} />
              </div>

              <div>
                <Label required>Email</Label>
                <InputWithIcon icon={Mail}>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="Enter email"
                    className={iconInputClass}
                  />
                </InputWithIcon>
                <ErrorText message={errors.email} />
              </div>

              <div>
                <Label>Alternate Mobile Number</Label>
                <InputWithIcon icon={Phone}>
                  <input
                    type="text"
                    value={formData.alternatePhone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      if (value.length <= 10) {
                        handleChange("alternatePhone", value);
                      }
                    }}
                    placeholder="Enter alternate mobile number"
                    className={iconInputClass}
                  />
                </InputWithIcon>
                <ErrorText message={errors.alternatePhone} />
              </div>

              <div>
                <Label required>Address Type</Label>
                <div className="relative">
                  <select
                    value={formData.type}
                    onChange={(e) => handleChange("type", e.target.value)}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="">Select Address Type</option>
                    <option value="Home">Home</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
                <ErrorText message={errors.type} />
              </div>

              <div>
                <Label required>Street Address</Label>
                <input
                  type="text"
                  value={formData.addressLine1}
                  onChange={(e) => handleChange("addressLine1", e.target.value)}
                  placeholder="Enter address line 1"
                  className={inputClass}
                />
                <ErrorText message={errors.addressLine1} />
              </div>

              <div className="md:col-start-2">
                <Label>Address Line 2</Label>
                <input
                  type="text"
                  value={formData.addressLine2}
                  onChange={(e) => handleChange("addressLine2", e.target.value)}
                  placeholder="Enter address line 2"
                  className={inputClass}
                />
              </div>

              <div>
                <Label required>Zip/Postal Code</Label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    if (value.length <= 6) {
                      handleChange("pincode", value);
                    }
                  }}
                  placeholder="Enter pincode"
                  className={inputClass}
                />
                <ErrorText message={errors.pincode} />
              </div>

              <div>
                <Label required>Country</Label>
                <div className="relative">
                  <select
                    value={formData.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="India">India</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
                <ErrorText message={errors.country} />
              </div>

              <div>
                <Label required>State</Label>
                <div className="relative">
                  <select
                    value={formData.state}
                    onChange={(e) => handleChange("state", e.target.value)}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="">Select State</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
                <ErrorText message={errors.state} />
              </div>

              <div>
                <Label required>City</Label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  placeholder="Enter city"
                  className={inputClass}
                />
                <ErrorText message={errors.city} />
              </div>

              <div>
                <Label>Area / Town</Label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={(e) => handleChange("area", e.target.value)}
                  placeholder="Enter area or town"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-[10px] border border-slate-300 px-7 py-3 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#2563eb] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                <Save size={17} />
                Save Address
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}