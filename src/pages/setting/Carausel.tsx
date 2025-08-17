import { useEffect, useState } from "react";
import axiosInstance from "../../redux/api/apiUrl";

export default function Carausel() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [apiImages, setApiImages] = useState([]);

  



  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile)); // Create temporary preview
    }
  };

  // Fetch images from API
  const fetchImages = async () => {
    try {
      const res = await axiosInstance.get("/website/carausel");
      setApiImages(res.data.data);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };


  // delete image
  const deleteImage=async(itemId:any)=>{
        try {
          const itemid = itemId
          await axiosInstance.delete(`/website/deleteimage/${itemid}`)
          fetchImages();
          alert("Successfully Deleted image")
        } catch (error) {
          console.log(error)
        }
  }

  useEffect(() => {
    fetchImages();
  }, []);

  // Upload image
  const submitImage = async () => {
    if (!file) return alert("Please select an image");

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result;

        await axiosInstance.post("/website/carausel", { image: base64String });
        alert("Image uploaded successfully");

        await fetchImages();
        setFile(null);
        setPreview(null);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };

  return (
    <div className="w-full flex flex-col justify-start items-center">
      {/* Upload */}
      <div className="w-full flex justify-end items-center my-4">
        <input
          type="file"
          className="w-[300px] py-2 border pl-5 border-gray-200 rounded-sm cursor-pointer"
          onChange={handleFileChange}
          accept="image/*"
        />
        <div
          className="px-7 py-2 bg-blue-600 hover:bg-blue-800 duration-500 transition-colors rounded-sm text-white cursor-pointer"
          onClick={submitImage}
        >
          Upload Image
        </div>
      </div>

      {/* Local preview */}
      {preview && (
        <div className="mb-4 border p-2 rounded">
          <img
            src={preview}
            alt="Preview"
            className="max-w-[200px] max-h-[200px] object-contain"
          />
        </div>
      )}

      {/* API images */}
      <div className="w-full grid grid-cols-5 gap-2 mt-5">
  {apiImages.map((item: any, index) => (
    <div
      className="w-[300px] h-[170px] rounded-sm overflow-hidden bg-gray-200 relative group"
      key={index}
    >
      <img
        src={item.carauselImage}
        alt="Carousel"
        className="w-full h-full object-cover group-hover:opacity-50 transition duration-300"
      />
      <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition duration-300">
        <button className="bg-red-600 hover:bg-red-700 duration-300 transition-colors text-white px-4 py-2 rounded-md shadow-md cursor-pointer" onClick={()=>deleteImage(item._id)}>
          Delete
        </button>
      </div>
    </div>
  ))}
</div>
      </div>
    
  );
}
