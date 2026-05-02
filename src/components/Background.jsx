import React from 'react'

function Background() {
  return (
    <>
        <div className='fixed z-[2] w-full h-screen '>
            <div className='absolute top-[5%] w-full flex justify-center font-semibold text-xl py-5
             text-zinc-500 '>Documents</div>
            <h1 className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-[13vw] font-semibold leading-none tracking-tighter text-zinc-900 text-shadow-3xl '>Docs</h1>
        </div>
    </>
  )
}

export default Background