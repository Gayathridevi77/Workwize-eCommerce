import { ComponentProps, useState } from "react"
import { Purchase } from "../types"
import { DateTime } from 'luxon'
import { useCookies } from "react-cookie"

type PurchaseCardProps = ComponentProps<"div"> & {
  purchase: Purchase
}


const PurchaseCard: React.FC<PurchaseCardProps> = ({purchase}) => {
  const [cookies, _, __]  = useCookies(['access_token', 'user'])
  const [isSupplier, setIsSupplier] = useState(cookies?.user?.isSupplier ?? false)

  return (
    <div className='bg-white w-full h-32 rounded-md'>
      <div className='flex flex-row gap-3 p-4 h-full'>
        <img src={purchase.item.imageUrl} className='w-1/4 object-cover object-center rounded-md shrink-0' onError={(e) => { (e.target as HTMLImageElement).src = '/img/fallback.jpg' }}/>
        <div className='flex flex-col justify-start grow'>
          <h2>
            { purchase.item.name }
          </h2>
          <h3>Purchase time: { DateTime.fromISO(purchase.createdAt).toHTTP() }</h3>
          { isSupplier && (
          <h3>User: { purchase.user.name }</h3>) }
        </div>
        <div className='flex flex-col w-1/5 justify-between shrink-0 '>
          <h2 className='text-right text-3xl font-bold'>
            &euro; { purchase.item.price } 
          </h2>
        </div>
      </div>
    </div>
  )
}

export default PurchaseCard