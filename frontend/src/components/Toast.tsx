import { useRouter } from "next/router"
import { ComponentProps, useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { ToastData } from "../types"

type ToastProps = ComponentProps<"div"> & {
  toast: ToastData
  onToastEnd: () => void
}


const Toast: React.FC<ToastProps> = ({toast, onToastEnd}) => {
    useEffect(() => {
        const timer = setTimeout(() => {
          onToastEnd?.()
        }, 5000);
        return () => clearTimeout(timer);
    })

  return (
    <div>
      { toast.show && 
        (<div className='z-50 fixed bg-white rounded-md top-8 right-8 px-5 py-3 ring-gray-300 ring-1 min-w-[240px]'>
          <div className='flex flex-col justify-start grow'>
            <h2>
              { toast.title }
            </h2>
            <hr className='bg-gray-300 h-1px my-2' />
            <p>{ toast.message }</p>
          </div>

      </div>)}
    </div>
  )
}

export default Toast