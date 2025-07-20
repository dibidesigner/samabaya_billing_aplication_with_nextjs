import React, { useState } from 'react';

const dummyUsers = [
  {
    id: 1,
    name: 'Neil Sims',
    email: 'neil.sims@flowbite.com',
    position: 'React Developer',
    status: 'Online',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Bonnie Green',
    email: 'bonnie@flowbite.com',
    position: 'Designer',
    status: 'Online',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    name: 'Jese Leos',
    email: 'jese@flowbite.com',
    position: 'Vue JS Developer',
    status: 'Online',
    image: 'https://randomuser.me/api/portraits/men/36.jpg',
  },
  {
    id: 4,
    name: 'Thomas Lean',
    email: 'thomas@flowbite.com',
    position: 'UI/UX Engineer',
    status: 'Online',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: 5,
    name: 'Leslie Livingston',
    email: 'leslie@flowbite.com',
    position: 'SEO Specialist',
    status: 'Offline',
    image: 'https://randomuser.me/api/portraits/women/47.jpg',
  },
];

function Users() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <div className="flex items-center justify-between flex-column flex-wrap md:flex-row space-y-4 md:space-y-0 pb-4 bg-white dark:bg-gray-900">
        {/* Action Dropdown */}
        

        {/* Search */}
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
            </svg>
          </div>
          <input
            type="text"
            className="block p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
            placeholder="Search for users"
          />
        </div>
      </div>

      {/* User Table */}
      <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Mobile No</th>
            <th className="px-6 py-3">Email Id</th>
            <th className="px-6 py-3">No of Orders</th>
            <th className="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {dummyUsers.map((user) => (
            <tr
              key={user.id}
              className="bg-white border-b"
            >
              
              <th className="flex items-center px-6 py-4 font-medium text-gray-900 whitespace-nowrap ">
                <img className="w-10 h-10 rounded-full" src={user.image} alt={user.name} />
                <div className="ps-3">
                  <div className="text-base font-semibold">{user.name}</div>
                 
                </div>
              </th>
              <td>+91 9348053242</td>
              <td className="px-6 py-4">dibihembram4@gmail.com</td>
              <td className="px-6 py-4">
               <div>1254</div>
              </td>
              <td className="px-6 py-4">
                <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">
                  Block
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
