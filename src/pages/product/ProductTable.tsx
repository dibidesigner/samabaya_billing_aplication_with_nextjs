import React from 'react';

const ProductTable = () => {
  const products = [
    {
      id: 1,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1632788574000',
      name: 'Apple MacBook Pro 17"',
      color: 'Silver',
      category: 'Laptop',
      accessories: 'Yes',
      available: 'Yes',
      price: '$2999',
    },
    {
      id: 2,
      image: 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE4OXzi?ver=3a58',
      name: 'Microsoft Surface Pro',
      color: 'White',
      category: 'Laptop PC',
      accessories: 'No',
      available: 'Yes',
      price: '$1999',
    },
    {
      id: 3,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MMMQ3?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1645715066261',
      name: 'Magic Mouse 2',
      color: 'Black',
      category: 'Accessories',
      accessories: 'Yes',
      available: 'No',
      price: '$99',
    },
    {
      id: 4,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MKUQ3_VW_34FR+watch-45-alum-midnight-nc-7s_VW_34FR_WF_CO?wid=1400&hei=1400&trim=1,0&fmt=p-jpg&qlt=95&.v=1632171038000,1631661680000',
      name: 'Apple Watch',
      color: 'Black',
      category: 'Watches',
      accessories: 'Yes',
      available: 'No',
      price: '$199',
    },
    {
      id: 5,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-blue-selection-hero-202104?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1617492405000',
      name: 'Apple iMac',
      color: 'Silver',
      category: 'PC',
      accessories: 'Yes',
      available: 'Yes',
      price: '$2999',
    },
    {
      id: 6,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MME73?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1632861342000',
      name: 'Apple AirPods',
      color: 'White',
      category: 'Accessories',
      accessories: 'No',
      available: 'Yes',
      price: '$399',
    },
    {
      id: 7,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-finish-select-202212-12-9inch-space-gray-wifi_FMT_WHH?wid=1280&hei=720&fmt=jpeg&qlt=90&.v=1670866209137',
      name: 'iPad Pro',
      color: 'Gold',
      category: 'Tablet',
      accessories: 'No',
      available: 'Yes',
      price: '$699',
    },
    {
      id: 8,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MK2C3?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1628010471000',
      name: 'Magic Keyboard',
      color: 'Black',
      category: 'Accessories',
      accessories: 'Yes',
      available: 'Yes',
      price: '$99',
    },
    {
      id: 9,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/apple-tv-4k-hero-select-202210_FMT_WHH?wid=640&hei=600&fmt=jpeg&qlt=90&.v=1664896361164',
      name: 'Apple TV 4K',
      color: 'Black',
      category: 'TV',
      accessories: 'Yes',
      available: 'No',
      price: '$179',
    },
    {
      id: 10,
      image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airtag-double-select-202104?wid=445&hei=370&fmt=jpeg&qlt=95&.v=1617761672000',
      name: 'AirTag',
      color: 'Silver',
      category: 'Accessories',
      accessories: 'Yes',
      available: 'No',
      price: '$29',
    },
  ];

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="p-4">
              SL. No.
            </th>
            <th scope="col" className="px-6 py-3">
              Image
            </th>
            <th scope="col" className="px-6 py-3">
              Product name
            </th>
            <th scope="col" className="px-6 py-3">
              Color
            </th>
            <th scope="col" className="px-6 py-3">
              Category
            </th>
            <th scope="col" className="px-6 py-3">
              Accessories
            </th>
            <th scope="col" className="px-6 py-3">
              Available
            </th>
            <th scope="col" className="px-6 py-3">
              Price
            </th>
            <th scope="col" className="px-6 py-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product,index) => (
            <tr
              key={product.id}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <td className="w-4 p-4">
                {index+1}
              </td>
              <td className="px-6 py-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-10 h-10 rounded-sm object-cover"
                />
              </td>
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                {product.name}
              </th>
              <td className="px-6 py-4">{product.color}</td>
              <td className="px-6 py-4">{product.category}</td>
              <td className="px-6 py-4">{product.accessories}</td>
              <td className="px-6 py-4">{product.available}</td>
              <td className="px-6 py-4">{product.price}</td>
              <td className="flex items-center px-6 py-4">
                <a
                  href="#"
                  className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                >
                  Edit
                </a>
                <a
                  href="#"
                  className="font-medium text-red-600 dark:text-red-500 hover:underline ms-3"
                >
                  Remove
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;