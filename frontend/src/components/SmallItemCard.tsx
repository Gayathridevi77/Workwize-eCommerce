import axios from '../configs/axios';
import { useRouter } from "next/router"
import { ComponentProps, useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { Item } from "../types"
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart, removeItemFromCart, selectInCartItems } from '../store/appSlice';

type SmallItemCardProps = ComponentProps<"div"> & {
  item: Item
}


const SmallItemCard: React.FC<SmallItemCardProps> = ({item}) => {
  const dispatch = useDispatch()
  const inCartItems = useSelector(selectInCartItems)

  const router = useRouter()
  const [cookies, _, __] = useCookies(['access_token', 'user'])
  const [user, ___] = useState(cookies?.user)
  const [inCart, setInCart] = useState(!!inCartItems.find(i => i.id === item.id))

  useEffect(() => {
    if(user.isSupplier) {
      router.push('/')
    }
  })

  // const deleteItem = (itemId: number)  => {
  //   axios.delete(`/api/items/${itemId}`).then(() => {
  //     console.log('success')
  //     onDelete?.(itemId)
  //   }).catch((e) => {
  //     console.log(e)
  //   })
  // }

  useEffect(() => {
    setInCart(!!inCartItems.find(i => i.id === item.id))
  }, [inCartItems])


  return (
    <div className='bg-white w-full h-20 rounded-md'>
      <div className='flex flex-row gap-3 p-4 h-full'>
        <img src={item.imageUrl} className='w-1/6 object-cover object-center rounded-md shrink-0' onError={(e) => { (e.target as HTMLImageElement).src = '/img/fallback.jpg' }}/>
        <div className='flex flex-col justify-around grow'>
          <h2>
            { item.name }
          </h2>
        </div>
        <h2 className='text-right text-3xl font-bold align-middle leading'>
          &euro; { item.price } 
        </h2>
        <button className='btn btn-danger min-w-32' onClick={() => dispatch(removeItemFromCart(item))}>Remove item</button>
      </div>
    </div>
  )
}

export default SmallItemCard