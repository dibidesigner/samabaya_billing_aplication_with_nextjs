import React from 'react'
import Carausel from './setting/Carausel'
import StoreForm from './setting/ContactInformation'

function Setting() {
  return (
    <div className='w-full flex flex-col justify-start items-center'>
        <Carausel />
        <StoreForm />
    </div>
  )
}

export default Setting