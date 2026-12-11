import React, { useState } from "react";
import { toast } from "react-toastify";
import { staffListFetch } from "../../redux/stafflist/staffListSlice";
import { useAppDispatch } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import {
  UserPlus,
  User,
  Mail,
  Phone,
  Shield,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Loader2,
  Users,
  ShieldCheck,
  UserCheck
} from "lucide-react";

export default function AddUsersAndStaff() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    fullname: "",
    newemail: "",
    mobile: "",
    userlevel: "",
    gender: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoleSelect = (role: string) => {
    setFormData((prev) => ({
      ...prev,
      userlevel: role
    }));
  };

  const handleGenderSelect = (gender: string) => {
    setFormData((prev) => ({
      ...prev,
      gender: gender
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.userlevel) {
      toast.error("Please select a user designation / role");
      return;
    }

    if (!formData.gender) {
      toast.error("Please select gender");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await axiosInstance.post(Apilist.staffList, formData);

      if (res.status === 201 || res.status === 200) {
        toast.success("Successfully registered new user!");

        setFormData({
          fullname: "",
          newemail: "",
          mobile: "",
          userlevel: "",
          gender: ""
        });

        dispatch(staffListFetch());

        if (formData.userlevel === "staff") {
          navigate(`/dashboard/staffmanagement`);
        } else {
          navigate(`/dashboard/user`);
        }
      } else {
        toast.error("Server Error");
      }
    } catch (error: any) {

      const errMsg =
        error?.response?.data?.message || "Failed to add user/staff member";
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen space-y-6 pb-12 font-sans text-slate-800">


      {/* Main Form Container */}
      <div className="max-w-3xl mx-auto mt-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 space-y-8"
        >
          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-3">
              <User className="w-5 h-5 text-indigo-600" />
              <h2 className="text-base font-bold">Personal Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullname"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.fullname}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all font-medium"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="newemail"
                  required
                  placeholder="name@example.com"
                  value={formData.newemail}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all font-medium"
                />
              </div>

              {/* Mobile Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="mobile"
                  required
                  placeholder="10-digit phone number"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Role & Designation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-3">
              <Shield className="w-5 h-5 text-indigo-600" />
              <h2 className="text-base font-bold">Role & Access Level</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Admin Role Card */}
              <div
                onClick={() => handleRoleSelect("admin")}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${formData.userlevel === "admin"
                  ? "border-indigo-600 bg-indigo-50/40 shadow-sm"
                  : "border-slate-200 hover:border-slate-300 bg-slate-50/30"
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.userlevel === "admin"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-200 text-slate-600"
                    }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Administrator</h3>
                    {formData.userlevel === "admin" && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Full administrative privileges, system settings, user management, and store management.
                  </p>
                </div>
              </div>

              {/* Staff Role Card */}
              <div
                onClick={() => handleRoleSelect("staff")}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3 ${formData.userlevel === "staff"
                  ? "border-emerald-600 bg-emerald-50/40 shadow-sm"
                  : "border-slate-200 hover:border-slate-300 bg-slate-50/30"
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.userlevel === "staff"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200 text-slate-600"
                    }`}
                >
                  <UserCheck className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Store Staff</h3>
                    {formData.userlevel === "staff" && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Access to POS billing module, store sales, product inventory, and customer lookup.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Gender Selection */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              Gender <span className="text-red-500">*</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {[
                { id: "male", label: "Male" },
                { id: "female", label: "Female" },
                { id: "other", label: "Other" }
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleGenderSelect(g.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${formData.gender === g.id
                    ? "bg-slate-900 text-white border-slate-900 shadow-md"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Registering User...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Register Account Now</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}