import React from "react";

export default function Loader() {
  return (
    <div className="flex justify-center items-center  bg-gray-50">
      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}