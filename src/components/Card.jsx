import React from 'react'
import { LuFileSearch } from "react-icons/lu";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { motion } from 'framer-motion'

function Card({data, reference}) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale: 1.1}} dragElastic={.1}
      dragTransition={{ bounceStiffness: 400, bounceDamping: 10}}
    className="relative flex-shrink-0 w-60 h-72 rounded-[42px] bg-zinc-500/90 px-4 py-8 text-white overflow-hidden ">
        <LuFileSearch/>
        <div className='w-full h-[1px] bg-zinc-200 my-2'></div>
        <p className='text-sm mt-3 leading-tight'>{data.desc}</p>
        <div className="footer absolute bottom-0 left-0 w-full">
          <div className='flex justify-between items-center px-8 py-3 mb-2'>
            <h5>{data.filesize}</h5>
            <span className="w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center">
              {data.close ? <IoMdClose /> : <MdOutlineFileDownload size="1rem" color='#fff' /> }
            </span>
          </div>

          {data.tag.isOpen && 
            <div className={`tag w-full py-2 ${data.tag.tagColor === "blue" ? "bg-blue-400" : "bg-green-400" } flex items-center justify-center`}>
              <h3 className='text-sm font-semibold'> {data.tag.tagTitle} </h3>
            </div> }
          
        </div>
    </motion.div>
  )
}

export default Card