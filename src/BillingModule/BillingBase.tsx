import HeaderLine from "../pages/HeaderLine"


export default function BillingBase(){
    return(
        <div className="w-full flex flex-col justify-start h-screen items-centers bg-[#F0E4D3]">
          <HeaderLine />
          <div className="w-full py-2 bg-[#273F4F] text-white flex flex-row justify-start px-3 text-sm gap-10">
            <div className="flex flex-row justify-center items-center gap-3">
              <div>Customer Name :</div>
              <div>
                  <input type="text" placeholder="Enter Customer Name"  className="w-56 h-6 focus:outline-none pl-4 placeholder:text-xs bg-white text-black rounded-sm"/>
              </div>
            </div>

            <div className="flex flex-row justify-center items-center gap-2">
             <div>Mobile No :</div>
             <div>
                <input type="text" placeholder="Enter Customer Name"  className="w-56 h-6 focus:outline-none pl-4 placeholder:text-xs bg-white text-black"/>
             </div>
           </div>

           <div className="flex flex-row justify-center items-center gap-2">
             <div>Customer Type :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">Regular</div>
             </div>
           </div>


           <div className="flex flex-row justify-center items-center gap-2">
             <div>Membership :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">Yes</div>
             </div>
           </div>

           <div className="flex flex-row justify-center items-center gap-2">
             <div>Date :</div>
             <div>
                <div className="font-semibold  text-[#D2C1B6]">30 Sep 2025</div>
             </div>
           </div>

          </div>
          <div className="w-full grid grid-cols-12 h-[80%] p-1">
            <div className="col-span-10 h-full border bg-white border-gray-200">

            </div>
            <div className="col-span-2 h-full bg-[#F9F5F0] flex flex-col justify-start items-center">
              <div className="mt-2">Product Details</div>
              <div className="w-[90%] h-[300px] bg-yellow-500">

              </div>
            </div>
          </div>
          

          <div className="w-full grid grid-cols-12 mt-3">
            <div className="col-span-6 flex flex-row justify-end items-center gap-6 text-sm text-white">
              <div className="px-7 py-2 bg-[#064232] rounded-sm cursor-pointer ">Pay Cash</div>
              <div className="px-7 py-2 bg-[#154D71] rounded-sm cursor-pointer">UPI/QR/Payment Request</div>
            </div>
            <div className="col-span-4 flex flex-row justify-end items-center pr-7">Total Amount :<span className="font-semibold text-xl text-green-900">₹5426.00/-</span></div>
            <div className="col-span-2"></div>
          </div>
        </div>
        
        
    )
}