import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { saveStoreDetails, getStoreDetails } from "../../redux/websitedataSlice";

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

  const { data } = useSelector((state: any) => state.getStoreDetails);

  // Fetch data on mount
  useEffect(() => {
    dispatch(getStoreDetails());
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
    await dispatch(saveStoreDetails(formData));
    dispatch(getStoreDetails());
  };

  return (
    <div className="w-full p-5 shadow-md rounded-lg bg-white mt-5">
      <h2 className="text-xl font-bold mb-4">Store Information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-12 gap-3">

        {/* Hidden ID */}
        <input {...register("id")} type="hidden" />

        {/* Mobile */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="mobile" className="mb-1 font-medium">Mobile No :</label>
          <input id="mobile" {...register("mobile")} placeholder="Mobile" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Email */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="emailid" className="mb-1 font-medium">Email ID :</label>
          <input id="emailid" {...register("emailid")} placeholder="Email ID" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Store Name */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="storename" className="mb-1 font-medium">Store Name :</label>
          <input id="storename" {...register("storename")} placeholder="Store Name" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Google Map */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="locationMap" className="mb-1 font-medium">Google Map Link :</label>
          <input id="locationMap" {...register("locationMap")} placeholder="Google Map Link" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Facebook */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="facebookLink" className="mb-1 font-medium">Facebook Link :</label>
          <input id="facebookLink" {...register("facebookLink")} placeholder="Facebook Link" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Instagram */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="instatgramLink" className="mb-1 font-medium">Instagram Link :</label>
          <input id="instatgramLink" {...register("instatgramLink")} placeholder="Instagram Link" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Twitter */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="twitterLink" className="mb-1 font-medium">Twitter Link :</label>
          <input id="twitterLink" {...register("twitterLink")} placeholder="Twitter Link" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Full Address */}
        <div className="flex flex-col col-span-12">
          <label htmlFor="fulladdress" className="mb-1 font-medium">Full Address :</label>
          <textarea id="fulladdress" {...register("fulladdress")} placeholder="Full Address" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Copyright */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="copyrightDetails" className="mb-1 font-medium">Copyright Details :</label>
          <input id="copyrightDetails" {...register("copyrightDetails")} placeholder="Copyright Details" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Developer */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="developerInformation" className="mb-1 font-medium">Developer Information :</label>
          <input id="developerInformation" {...register("developerInformation")} placeholder="Developer Information" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Store Logo */}
        <div className="flex flex-col col-span-6">
          <label htmlFor="storelogo" className="mb-1 font-medium">Store Logo URL :</label>
          <input id="storelogo" {...register("storelogo")} placeholder="Store Logo URL" className="border border-gray-200 p-2 rounded" />
        </div>

        {/* Submit */}
        <div className="col-span-12 flex justify-end">
          <button type="submit" className="bg-green-600 text-white py-2 px-6 rounded cursor-pointer">
            Save
          </button>
        </div>

      </form>
    </div>
  );
}
