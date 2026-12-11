import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { saveStoreDetails, getStoreDetails } from "../../redux/websitedataSlice";
import { toast } from "react-toastify";
import {
  FiShoppingBag,
  FiPhone,
  FiMail,
  FiMapPin,
  FiGlobe,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiImage,
  FiShield,
  FiCode,
  FiSave,
} from "react-icons/fi";

type StoreFormData = {
  id: string;
  mobile: string;
  emailid: string;
  storename: string;
  locationMap: string;
  facebookLink: string;
  instatgramLink: string;
  twitterLink: string;
  fulladdress: string;
  copyrightDetails: string;
  developerInformation: string;
  storelogo: string;
};

export default function StoreForm() {
  const { register, handleSubmit, reset } = useForm<StoreFormData>();
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data } = useSelector((state: any) => state.getStoreDetails);

  // Fetch data on mount
  useEffect(() => {
    dispatch(getStoreDetails() as any);
  }, [dispatch]);

  // Reset form when data loads
  useEffect(() => {
    if (data) {
      reset({
        id: data._id || "",
        mobile: data.mobile || "",
        emailid: data.emailid || "",
        storename: data.storename || "",
        locationMap: data.locationMap || "",
        facebookLink: data.facebookLink || "",
        instatgramLink: data.instatgramLink || "",
        twitterLink: data.twitterLink || "",
        fulladdress: data.fulladdress || "",
        copyrightDetails: data.copyrightDetails || "",
        developerInformation: data.developerInformation || "",
        storelogo: data.storelogo || "",
      });
    }
  }, [data, reset]);

  const onSubmit = async (formData: StoreFormData) => {
    try {
      setIsSubmitting(true);
      await dispatch(saveStoreDetails(formData) as any);
      dispatch(getStoreDetails() as any);
      toast.success("Store details updated successfully");
    } catch (error) {
      toast.error("Failed to save store information");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-xs p-3 mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 pb-5 border-b border-slate-100 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
          <FiShoppingBag size={20} />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Store Contact & Branding Information
          </h3>
          <p className="text-xs text-slate-500">
            Manage your cooperative store details, social links, location map, and website footer information.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Hidden ID */}
        <input {...register("id")} type="hidden" />

        {/* Section 1: Store Identity & Contact */}
        <div className="bg-slate-50/50 rounded-2xl border border-slate-200 p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <FiShoppingBag className="text-emerald-600" />
            <span>Store Identity & Direct Contact</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Store Name */}
            <div>
              <label htmlFor="storename" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Store Name
              </label>
              <div className="relative">
                <FiShoppingBag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="storename"
                  {...register("storename")}
                  placeholder="e.g. Sisupalgarh Cooperative Store"
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Store Logo URL */}
            <div>
              <label htmlFor="storelogo" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Store Logo Image URL
              </label>
              <div className="relative">
                <FiImage className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="storelogo"
                  {...register("storelogo")}
                  placeholder="https://example.com/logo.png"
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <label htmlFor="mobile" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Primary Helpline Mobile
              </label>
              <div className="relative">
                <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="mobile"
                  {...register("mobile")}
                  placeholder="+91 9876543210"
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="emailid" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Official Support Email
              </label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="emailid"
                  {...register("emailid")}
                  placeholder="support@sisupalgarhstore.com"
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Address & Google Map */}
        <div className="bg-slate-50/50 rounded-2xl border border-slate-200 p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <FiMapPin className="text-emerald-600" />
            <span>Location & Map Coordinates</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Address */}
            <div className="md:col-span-2">
              <label htmlFor="fulladdress" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Physical Address
              </label>
              <textarea
                id="fulladdress"
                rows={2}
                {...register("fulladdress")}
                placeholder="Enter complete store location, street, landmark, and pin code"
                className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all resize-none"
              />
            </div>

            {/* Google Map */}
            <div className="md:col-span-2">
              <label htmlFor="locationMap" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Google Maps Embed / Navigation URL
              </label>
              <div className="relative">
                <FiGlobe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="locationMap"
                  {...register("locationMap")}
                  placeholder="https://maps.google.com/?q=..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Social Profiles */}
        <div className="bg-slate-50/50 rounded-2xl border border-slate-200 p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <FiGlobe className="text-emerald-600" />
            <span>Social Media Handles</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Facebook */}
            <div>
              <label htmlFor="facebookLink" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Facebook Page Link
              </label>
              <div className="relative">
                <FiFacebook className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-600" size={15} />
                <input
                  id="facebookLink"
                  {...register("facebookLink")}
                  placeholder="https://facebook.com/..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Instagram */}
            <div>
              <label htmlFor="instatgramLink" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Instagram Profile Link
              </label>
              <div className="relative">
                <FiInstagram className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-600" size={15} />
                <input
                  id="instatgramLink"
                  {...register("instatgramLink")}
                  placeholder="https://instagram.com/..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Twitter */}
            <div>
              <label htmlFor="twitterLink" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Twitter / X Profile Link
              </label>
              <div className="relative">
                <FiTwitter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500" size={15} />
                <input
                  id="twitterLink"
                  {...register("twitterLink")}
                  placeholder="https://x.com/..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Copyright & Developer Info */}
        <div className="bg-slate-50/50 rounded-2xl border border-slate-200 p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <FiShield className="text-emerald-600" />
            <span>Website Footer & Credits</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Copyright */}
            <div>
              <label htmlFor="copyrightDetails" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Copyright Text
              </label>
              <div className="relative">
                <FiShield className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="copyrightDetails"
                  {...register("copyrightDetails")}
                  placeholder="© 2026 Sisupalgarh Cooperative Store. All rights reserved."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Developer */}
            <div>
              <label htmlFor="developerInformation" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Developer Credit Line
              </label>
              <div className="relative">
                <FiCode className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input
                  id="developerInformation"
                  {...register("developerInformation")}
                  placeholder="Designed & Developed by ..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`py-3 px-8 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer ${isSubmitting
              ? "bg-slate-300 text-slate-500 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:scale-102"
              }`}
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Saving Details...</span>
              </>
            ) : (
              <>
                <FiSave size={16} />
                <span>Save Store Information</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

