import { FaCamera } from "react-icons/fa";

export default function EditProfile() {
  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-md mx-auto">

        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex flex-col items-center">

            <div className="relative">
              <img
                src="https://i.pravatar.cc/300"
                alt="profile"
                className="w-28 h-28 rounded-full border-4 border-green-500"
              />

              <button className="absolute bottom-1 right-1 bg-green-600 text-white p-2 rounded-full">
                <FaCamera size={14} />
              </button>
            </div>

            <h2 className="mt-4 text-xl font-bold">
              Edit Profile
            </h2>

            <p className="text-sm text-gray-500">
              Update your information
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-lg p-5 mt-5 space-y-4">

          <div>
            <label className="text-sm text-gray-600">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Rajesh Kumar"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Mobile Number
            </label>
            <input
              type="text"
              defaultValue="9876543210"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="rajesh@gmail.com"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Address
            </label>
            <textarea
              rows={3}
              defaultValue="Bhubaneswar, Odisha"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Vehicle Type
            </label>
            <select className="w-full mt-1 p-3 border rounded-xl outline-none">
              <option>Bike</option>
              <option>Scooter</option>
              <option>Cycle</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Vehicle Number
            </label>
            <input
              type="text"
              defaultValue="OD02AB1234"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">
              Emergency Contact
            </label>
            <input
              type="text"
              defaultValue="9123456789"
              className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-green-500"
            />
          </div>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold mt-4">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}