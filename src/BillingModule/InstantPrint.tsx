import React, { forwardRef, useEffect, useState } from "react";
import imageObj from "../imageObj";
import axiosInstance from "../redux/api/apiUrl";
import Apilist from "../redux/api/Apilist";
import { itemType,productType,InstallPrintProps } from "./BillType";
import { toast } from "react-toastify";


const InstallPrint = forwardRef<HTMLDivElement, InstallPrintProps>(({ orderid }, ref) => {
 
  const [items, setItems] = useState<itemType | null>(null);

  useEffect(() => {

    const apiCall = async () => {
      try {
        const response = await axiosInstance.post(
          Apilist.billprint,
          orderid   
        );

        setItems(response?.data?.data);

      } catch (error) {
        toast.error("Something went wrong")
      }
    };

    if (orderid) {
      apiCall();
    }

  }, [orderid]);

  if (!items) return null;

  return (
    <div ref={ref} className="w-[300px] mx-auto bg-white p-4 font-mono text-xs">

      <div className="flex w-full justify-center">
        <img src={imageObj.dummylogo} className="w-16"/>
      </div>

      <h2 className="text-center font-bold">
        Samabaya Smart Bazar
      </h2>
      <h3 className="text-center font-bold">
        Sisupalgarh Cooperative Society
      </h3>


      <hr className="my-2"/>

      <div className="flex justify-between">
        <span>Date</span>
        <span>{items?.createdAt && new Date(items.createdAt).toLocaleString()}</span>
      </div>

      <div className="flex justify-between">
        <span>Invoice</span>
        <span>{items?._id}</span>
      </div>

      <hr className="my-2"/>

      <table className="w-full text-xs">

        <thead>
          <tr>
            <th className="text-left w-[45%]">Item</th>
            <th className="text-right w-[20%]">Price</th>
            <th className="text-center w-[15%]">Qty</th>
            <th className="text-right w-[20%]">Total</th>
          </tr>
        </thead>

        <tbody>
          {items?.product?.map((newitem:productType, index:number) => (
            <tr key={index}>
              <td className="text-left">{newitem.product.productName}</td>
              <td className="text-right">₹{newitem.productPrice}</td>
              <td className="text-center">{newitem.quantity}</td>
              <td className="text-right">
                ₹{newitem.productPrice * newitem.quantity}
              </td>
            </tr>
          ))}
        </tbody>
     </table>

      <hr className="my-2"/>

      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span>₹{items?.totalPrice}</span>
      </div>

      <hr className="my-2"/>

      <p className="text-center">
        Thank You Visit Again
      </p>

      <p className="text-center">
        Bill By: Samabaya Smart Bazar
      </p>

    </div>
  );
});

export default InstallPrint;