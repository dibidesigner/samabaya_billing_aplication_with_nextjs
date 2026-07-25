import React from 'react'
import Carausel from './WebsiteManage/Carausel'
import StoreForm from './WebsiteManage/ContactInformation'
import MobileCarausel from './WebsiteManage/MobileCarausel'

function WebsiteManage() {
  return (
    <div className='w-full flex flex-col justify-start items-center'>
        <Carausel />
        <div className='w-full border-b border-gray-300 py-4'>

        </div>
        <MobileCarausel />
        <StoreForm />
    </div>
  )
}

export default WebsiteManage