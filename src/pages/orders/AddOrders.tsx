import { use, useEffect, useState } from "react";
import axiosInstance from "../../redux/api/apiUrl";
import { useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { fetchUserList } from "../../redux/auth/userList"
import { resdata } from '../../redux/dashboardslice/productList';

const AddOrders = () => {
  const [rows, setRows] = useState([{ product: "", quantity: 1, price: 0 }]);
  const [customer, setCustomer] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);



  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleAddRow = () => {
    setRows([...rows, { product: "", quantity: 1, price: 0 }]);
  };
  useEffect(()=>{
    dispatch(fetchUserList())
  },[])


  useEffect(() => {
      const fetchdata = async () => {
        try {
          const res = await dispatch(resdata());
          setData(res?.payload?.products);
        } catch (error) {
          console.log(error);
        }
      };
      fetchdata();
    }, []);

  
  

  

  const userlist = useSelector((state) => state.userList?.users?.users ?? []);

  const productList = useSelector((state)=>state.resdata.data?.products)





  

 
  const handleRemoveRow = (index) => {
    if (rows.length > 1) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const handlePlaceOrder = async () => {
    if (!customer || !deliveryAddress || rows.some(r => !r.product)) {
      alert("Please fill all required fields.");
      return;
    }

    const payload = {
      orderBy: customer, // assuming this is the user _id
      deliveryAddress,
      items: rows.map(r => ({
        productName: r.product,
        quantity: Number(r.quantity),
        price: Number(r.price),
      }))
    };

    try {
      setLoading(true);
      const res = await axiosInstance.post("/order/placeorder", payload);
      if (res.status == 200){
        navigate("/dashboard/orders")
      }
      else{
        alert("Failed to place Order")
      }
     
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full grid grid-cols-2">
      {/* LEFT COLUMN */}
      <div className="col-span-1 flex flex-col justify-start items-start p-10">
        <div className="text-3xl font-semibold mb-5">Add an Order</div>

        {/* CUSTOMER NAME */}
        <div className="w-full grid grid-cols-3 gap-5">
          <div className="flex flex-col gap-2">
            <div>Customer Name :</div>
            <select
              className="w-56 h-12 border border-gray-200 rounded-sm px-3"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
            >
              <option value="">Select customer</option>
              {userlist.map((user:any,index:any) => (
                <option key={index} value={user._id}>{user.fullname}</option>
              ))}
            </select>
          </div>
        </div>

        {/* DELIVERY ADDRESS */}
        <div className="w-full mt-4">
          <div>Delivery Address :</div>
          <textarea
            placeholder="Enter Delivery Address"
            className="w-full p-3 border border-gray-300 rounded-sm mt-2"
            rows={4}
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
          />
        </div>

        <div className="w-full border-t border-gray-300 my-4" />

        {/* PRODUCT ROWS */}
        {rows.map((item, index) => (
          <div key={index} className="w-full grid grid-cols-4 gap-4 mb-3">
            <div className="col-span-1 flex flex-col gap-2">
              <div>Product Name :</div>
              <select
                className="w-full h-12 border border-gray-200 rounded-sm px-3"
                value={item.product}
                onChange={(e) => handleRowChange(index, "product", e.target.value)}
              >
                <option value="">Select</option>
               {
                productList.map((item:any,index:any)=>(
                  <option key={index} value={item._id}>{item.productName}</option>
                ))
               }
              </select>
            </div>

            <div className="col-span-1 flex flex-col gap-2">
              <div>Quantity :</div>
              <input
                type="number"
                className="w-full h-12 border border-gray-200 rounded-sm px-3"
                value={item.quantity}
                onChange={(e) => handleRowChange(index, "quantity", e.target.value)}
              />
            </div>

            <div className="col-span-1 flex flex-col gap-2">
              <div>Price :</div>
              <input
                type="number"
                className="w-full h-12 border border-gray-200 rounded-sm px-3"
                value={item.price}
                onChange={(e) => handleRowChange(index, "price", e.target.value)}
              />
            </div>

            <div className="col-span-1 flex flex-row gap-2 pt-8">
              <div
                className="w-1/2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-sm flex justify-center cursor-pointer"
                onClick={handleAddRow}
              >
                +
              </div>
              <div
                className={`w-1/2 py-3 ${
                  rows.length === 1 ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
                } text-white rounded-sm flex justify-center cursor-pointer`}
                onClick={() => handleRemoveRow(index)}
              >
                -
              </div>
            </div>
          </div>
        ))}

        <div className="w-full border-t border-gray-300 my-4 mt-5" />

        {/* TOTAL PRICE */}
        <div className="w-full flex justify-end items-center gap-2">
          <div>Total Price :</div>
          <div className="font-semibold">
            ₹
            {rows.reduce(
              (total, row) => total + Number(row.quantity) * Number(row.price),
              0
            )}
          </div>
        </div>

        {/* PLACE ORDER BUTTON */}
        <div className="w-full py-5 flex justify-center">
          <button
            disabled={loading}
            onClick={handlePlaceOrder}
            className="px-9 py-2 rounded-sm bg-[#3543DD] text-white hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Placing..." : "Place order"}
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="col-span-1"></div>
    </div>
  );
};

export default AddOrders;
