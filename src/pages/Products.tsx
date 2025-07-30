import React from 'react'
import ProductTable from './product/ProductTable'
import { Link } from 'react-router-dom'

function Products() {
  return (
    <>
    <div className='w-full flex flex-row justify-between items-center py-5 px-10'>
        <div className='text-lg font-semibold'>Products</div>
        <Link to="/addproduct" className='px-7 py-2 bg-blue-700 text-white rounded-sm cursor-pointer'>Add Product</Link>
    </div>
    <ProductTable />
    </>
  )
}

export default Products