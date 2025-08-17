import React from 'react'
import ProductTable from './product/ProductTable'
import { Link } from 'react-router-dom'

function Products() {
  return (
    <>
    <div className='w-full flex flex-row justify-between items-center py-2 px-10'>
        <div className='text-lg font-semibold'>Products</div>
        <div className='flex flex-row justify-center items-center gap-5'>
         <Link to="/dashboard/categorylist" className='px-7 py-2 bg-orange-700 text-white rounded-sm cursor-pointer'>Product Category & Weight Unit</Link>
         <Link to="/dashboard/addproduct" className='px-7 py-2 bg-blue-700 text-white rounded-sm cursor-pointer'>Add Product</Link>
        </div>
        
    </div>
    <ProductTable />
    </>
  )
}

export default Products