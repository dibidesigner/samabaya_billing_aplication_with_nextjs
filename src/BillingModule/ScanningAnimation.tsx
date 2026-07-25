import React from "react";

const ScanningAnimation = ({ width = "w-80", height = "h-40" }) => {
  return (
   <div
      className={`relative ${width} ${height} bg-black rounded-lg overflow-hidden border border-gray-800`}
    >
      {/* Barcode Lines */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, white 0px, white 2px, transparent 2px, transparent 6px)",
        }}
      />

      {/* Scanning Line */}
      <div className="absolute left-0 w-full h-1 bg-red-500 shadow-[0_0_12px_red] animate-[scan_2s_linear_infinite]" />

      {/* Inline keyframes using style tag */}
      <style>
        {`
          @keyframes scan {
            0% { top: 0%; }
            100% { top: 100%; }
          }
        `}
      </style>
    </div>
  );
};

export default ScanningAnimation;