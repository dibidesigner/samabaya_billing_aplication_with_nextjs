import React from "react";

const SuccessAnimation = () => {
  return (
    <div className="flex items-center justify-center ">
      <div className=" rounded-xl w-[420px] text-center">
        
        {/* Circle + Tick */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32 flex items-center justify-center">
            
            {/* Green Circle */}
            <div className="absolute inset-0 bg-green-500 rounded-full animate-scaleIn" />

            {/* Tick */}
            <svg viewBox="0 0 100 100" className="w-20 h-20 z-10">
              <path
                d="M30 52 L45 65 L70 38"
                fill="none"
                stroke="white"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="100"
                strokeDashoffset="100"
                className="animate-drawTick"
              />
            </svg>
          </div>
        </div>

       
      </div>

      {/* Internal CSS (No Tailwind config needed) */}
      <style>
        {`
          @keyframes scaleIn {
            from { transform: scale(0); }
            to { transform: scale(1); }
          }

          @keyframes drawTick {
            to { stroke-dashoffset: 0; }
          }

          .animate-scaleIn {
            animation: scaleIn 0.4s ease-out forwards;
          }

          .animate-drawTick {
            animation: drawTick 0.5s ease-out 0.4s forwards;
          }
        `}
      </style>
    </div>
  );
};

export default SuccessAnimation;