import React, { useState } from 'react';
import axios from 'axios';

const AddProduct = () => {

  

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Add New Product</h2>
      
      <form  className="space-y-4">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         
           

       
          <div>
            <label htmlFor="productName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Product Name*
            </label>
            <input
              type="text"
              id="productName"


              className={`w-full px-3 py-2 border rounded-md  dark:bg-gray-700 dark:text-white`}
              placeholder="Apple MacBook Pro"
            />
          </div>

          {/* Price */}
          <div className='w-full flex flex-row justify-center items-center gap-5'>
                <div className='w-full'>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Price ($)*
                    </label>
                    <input
                    type="number"
                    id="price"
                    name="price"
                    min="0"
                    step="0.01"
                
            
                    className={`w-full px-3 py-2 border rounded-md  dark:bg-gray-700 dark:text-white`}
                    placeholder="2999.99"
                    />
                </div>

                {/* Quantity */}
                <div className='w-full'>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Quantity
                    </label>
                    <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    min="0"
                    className={`w-full px-3 py-2 border rounded-md  dark:bg-gray-700 dark:text-white`}
                    placeholder="10"
                    />

                </div>

          </div>


          


          {/* Benefit */}
          <div className="md:col-span-2">
            <label htmlFor="benifit" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Key Benefits
            </label>
            <textarea
              id="benifit"
              name="benifit"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
              placeholder="Fast performance, Long battery life..."
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
            
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
              placeholder="Detailed product description..."
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            type="submit"
           
            className="px-4 py-2 cursor-pointer bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
           + Add Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;