function Orderslist() {
  return (
    <>
      <div className="relative w-full overflow-x-auto shadow-md sm:rounded-lg ">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-white uppercase bg-gray-50 dark:bg-[#42864C]">
            <tr>
              <th scope="col" className="p-4">
                <div className="flex items-center">
                 
                  
                </div>
              </th>
              <th className="px-6 py-3">Product name</th>
              <th className="px-6 py-3">Color</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Accessories</th>
              <th className="px-6 py-3">Available</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Weight</th>
              <th className="px-6 py-3 pl-10">Status</th>
            </tr>
          </thead>

          <tbody>
            {[
              {
                id: 1,
                name: 'Apple MacBook Pro 17"',
                color: 'Silver',
                category: 'Laptop',
                accessories: 'Yes',
                available: 'Yes',
                price: '$2999',
                weight: '3.0 lb.',
              },
              {
                id: 2,
                name: 'Microsoft Surface Pro',
                color: 'White',
                category: 'Laptop PC',
                accessories: 'No',
                available: 'Yes',
                price: '$1999',
                weight: '1.0 lb.',
              },
              {
                id: 3,
                name: 'Magic Mouse 2',
                color: 'Black',
                category: 'Accessories',
                accessories: 'Yes',
                available: 'No',
                price: '$99',
                weight: '0.2 lb.',
              },
              {
                id: 4,
                name: 'Apple Watch',
                color: 'Black',
                category: 'Watches',
                accessories: 'Yes',
                available: 'No',
                price: '$199',
                weight: '0.12 lb.',
              },
              {
                id: 5,
                name: 'Apple iMac',
                color: 'Silver',
                category: 'PC',
                accessories: 'Yes',
                available: 'Yes',
                price: '$2999',
                weight: '7.0 lb.',
              },
              {
                id: 6,
                name: 'Apple AirPods',
                color: 'White',
                category: 'Accessories',
                accessories: 'No',
                available: 'Yes',
                price: '$399',
                weight: '38 g',
              },
              {
                id: 7,
                name: 'iPad Pro',
                color: 'Gold',
                category: 'Tablet',
                accessories: 'No',
                available: 'Yes',
                price: '$699',
                weight: '1.3 lb.',
              },
              {
                id: 8,
                name: 'Magic Keyboard',
                color: 'Black',
                category: 'Accessories',
                accessories: 'Yes',
                available: 'Yes',
                price: '$99',
                weight: '453 g',
              },
              {
                id: 9,
                name: 'Apple TV 4K',
                color: 'Black',
                category: 'TV',
                accessories: 'Yes',
                available: 'No',
                price: '$179',
                weight: '1.78 lb.',
              },
              {
                id: 10,
                name: 'AirTag',
                color: 'Silver',
                category: 'Accessories',
                accessories: 'Yes',
                available: 'No',
                price: '$29',
                weight: '53 g',
              },
            ].map((item) => (
              <tr
                key={item.id}
                className="bg-white border-b  hover:bg-gray-50"
              >
                <td className="w-4 p-4">
                  <div className="flex items-center">
                   
                    
                  </div>
                </td>
                <th
                  scope="row"
                  className="px-6 py-4 font-medium  whitespace-nowrap text-black"
                >
                  {item.name}
                </th>
                <td className="px-6 py-4">{item.color}</td>
                <td className="px-6 py-4">{item.category}</td>
                <td className="px-6 py-4">{item.accessories}</td>
                <td className="px-6 py-4">{item.available}</td>
                <td className="px-6 py-4">{item.price}</td>
                <td className="px-6 py-4">{item.weight}</td>
                <td className="flex items-center px-6 py-4">
                 
                  <a
                    href="#"
                    className="font-medium text-red-300  hover:underline ms-3"
                  >
                    Delivery Pending
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Orderslist;
