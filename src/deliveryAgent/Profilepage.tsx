import {
  User,
  Phone,
  MapPin,
  Truck,
  Star,
  Package,
  Wallet,
  LogOut,
  Edit,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Profilepage() {
  return (
    <div className="min-h-screen bg-slate-100 p-2">
      <div className="max-w-md mx-auto">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 p-6 text-white">
            <div className="flex flex-col items-center">
              <img
                src="https://i.pravatar.cc/200"
                alt="delivery-man"
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />

              <h2 className="mt-3 text-xl font-bold">
                Rajesh Kumar
              </h2>

              <p className="text-green-100 text-sm">
                Delivery Executive
              </p>

              <div className="mt-3 px-4 py-1 bg-white/20 rounded-full text-sm">
                ID: DEL-10245
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 space-y-2">

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-green-600" />
              <span className="text-gray-700">
                +91 98765 43210
              </span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-green-600" />
              <span className="text-gray-700">
                Bhubaneswar, Odisha
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Truck size={18} className="text-green-600" />
              <span className="text-gray-700">
                Bike Delivery Partner
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="bg-white rounded-2xl p-4 shadow">
            <div className="flex items-center gap-2 text-green-600">
              <Package size={18} />
              <span className="text-sm">Orders</span>
            </div>
            <h3 className="text-2xl font-bold mt-2">245</h3>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <div className="flex items-center gap-2 text-yellow-500">
              <Star size={18} />
              <span className="text-sm">Rating</span>
            </div>
            <h3 className="text-2xl font-bold mt-2">4.8</h3>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <div className="flex items-center gap-2 text-blue-600">
              <Wallet size={18} />
              <span className="text-sm">Today's Earning</span>
            </div>
            <h3 className="text-xl font-bold mt-2">₹1,250</h3>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <div className="flex items-center gap-2 text-purple-600">
              <Truck size={18} />
              <span className="text-sm">Delivered</span>
            </div>
            <h3 className="text-2xl font-bold mt-2">228</h3>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-2xl shadow mt-2 overflow-hidden">
          
          <button className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 border-b">
            <User size={20} />
            Dashbboard
          </button>

          <Link to="/editprofile" className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 border-b">
            <Edit size={20} />
            Edit Profile
          </Link>

          <button className="w-full flex items-center gap-3 px-5 py-4 text-red-600 hover:bg-red-50">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}