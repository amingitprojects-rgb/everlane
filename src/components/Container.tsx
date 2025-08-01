import React from 'react'

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className='mx-4 lg:mx-24'>
        {children}
    </div>
  )
}

export default Container;