import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../apiinstance/apiUrl";
import Apilist from "../../apiinstance/Apilist";
import {
  FiSmartphone,
  FiUploadCloud,
  FiTrash2,
  FiImage,
  FiPlus,
  FiX,
  FiCheckCircle,
} from "react-icons/fi";

export default function MobileCarausel() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [apiImages, setApiImages] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const clearSelectedFile = () => {
    setFile(null);
    setPreview(null);
  };

  // Fetch images from API
  const fetchImages = async () => {
    try {
      const res = await axiosInstance.get(Apilist.mobilecarausel);
      setApiImages(res.data.data || []);
    } catch (error) {
      toast.error("Failed to load mobile carousel banners");
    }
  };

  // Delete image
  const deleteImage = async (itemId: any) => {
    try {
      await axiosInstance.delete(`${Apilist.deletemobilecarausel}/${itemId}`);
      fetchImages();
      toast.success("Mobile banner image deleted successfully");
    } catch (error) {
      toast.error("Failed to delete mobile banner image");
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // Upload image
  const submitImage = async () => {
    if (!file) return toast.error("Please select an image first");

    try {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result;
        await axiosInstance.post(Apilist.mobilecarausel, { image: base64String });
        toast.success("Mobile carousel banner uploaded successfully");

        await fetchImages();
        setFile(null);
        setPreview(null);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setIsUploading(false);
      toast.error("Failed to upload mobile image");
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-xs p-6 mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-200 shrink-0">
            <FiSmartphone size={20} />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Mobile App & Browser Banners
            </h3>
            <p className="text-xs text-slate-500">
              Manage mobile sliders displayed on smartphone viewports and mobile web applications.
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold px-3 py-1 bg-purple-50 text-purple-700 rounded-full border border-purple-200 self-start sm:self-auto shrink-0 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          {apiImages.length} Active {apiImages.length === 1 ? "Mobile Slide" : "Mobile Slides"}
        </span>
      </div>

      {/* Modern Compact Upload Card */}
      <div className="bg-slate-50/80 rounded-2xl border border-slate-200 p-5 mb-8">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FiPlus className="text-purple-600" />
          <span>Upload New Mobile Banner</span>
        </h4>

        {preview ? (
          /* Selected File Preview Box */
          <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="relative w-full md:w-48 aspect-video rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-900">
              <img
                src={preview}
                alt="Selected Mobile Banner"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 w-full space-y-1">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-purple-600 shrink-0" size={16} />
                <span className="text-xs font-bold text-slate-800 truncate max-w-xs">
                  {file?.name}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Size: {file ? (file.size / (1024 * 1024)).toFixed(2) : 0} MB • Ready for mobile viewport
              </p>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={clearSelectedFile}
                className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                title="Cancel selection"
              >
                <FiX size={16} />
              </button>

              <button
                onClick={submitImage}
                disabled={isUploading}
                className="flex-1 md:flex-initial py-2.5 px-6 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <FiUploadCloud size={16} />
                    <span>Upload Mobile Banner</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Dropzone Target */
          <label className="relative border-2 border-dashed border-slate-300 hover:border-purple-500 bg-white hover:bg-purple-50/20 rounded-xl p-5 flex items-center justify-center gap-4 cursor-pointer transition-all group text-center md:text-left">
            <input
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              onChange={handleFileChange}
              accept="image/*"
            />
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-purple-600 group-hover:bg-purple-50 transition-all shrink-0">
              <FiUploadCloud size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">
                Click or drag an image file to select a mobile banner
              </p>
              <p className="text-[11px] text-slate-400">
                Optimized for smartphone screens. Supports JPG, PNG, WEBP.
              </p>
            </div>
          </label>
        )}
      </div>

      {/* Active Mobile Banners Gallery */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Active Mobile Banners ({apiImages.length})
          </h4>
        </div>

        {apiImages.length === 0 ? (
          <div className="py-12 border border-dashed border-slate-200 rounded-2xl text-center text-slate-400 bg-slate-50/50">
            <FiImage size={36} className="mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-semibold text-slate-600">No Mobile Banners Available</p>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Upload mobile banners above to showcase on your store's mobile web & app homepage.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {apiImages.map((item: any, index: number) => (
              <div
                key={item._id || index}
                className="group relative rounded-2xl border border-slate-200 overflow-hidden bg-slate-900 shadow-xs transition-all hover:shadow-lg hover:border-slate-300"
              >
                {/* Mobile Aspect Ratio Container */}
                <div className="aspect-[16/9] w-full overflow-hidden relative">
                  <img
                    src={item.mobilecarauselImage}
                    alt={`Mobile Banner ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />

                  {/* Top Header Overlay Bar */}
                  <div className="absolute top-0 inset-x-0 p-3 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-transparent flex items-center justify-between">
                    <span className="bg-slate-900/90 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-white/20 backdrop-blur-xs">
                      Mobile #{index + 1}
                    </span>

                    <button
                      onClick={() => deleteImage(item._id)}
                      className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-md transition-all flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
                      title="Delete mobile banner"
                    >
                      <FiTrash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


