import axios from '../configs/axios';
import { useRouter } from "next/router"
import { ComponentProps, useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { Item } from "../types"
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart, removeItemFromCart, selectInCartItems } from '../store/appSlice';

type ItemCardProps = ComponentProps<"div"> & {
  item: Item
  onDelete?: (itemId: number) => void
}


const ItemCard: React.FC<ItemCardProps> = ({item, onDelete}) => {
  const dispatch = useDispatch()
  const inCartItems = useSelector(selectInCartItems)

  const router = useRouter()
  const [cookies, _, __] = useCookies(['access_token', 'user'])
  const [isSupplier, setIsSupplier] = useState(cookies?.user?.isSupplier ?? false)
  const [user, ___] = useState(cookies?.user)
  const [inCart, setInCart] = useState(!!inCartItems.find(i => i.id === item.id))

  const deleteItem = (itemId: number)  => {
    axios.delete(`/api/items/${itemId}`).then(() => {
      console.log('success')
      onDelete?.(itemId)
    }).catch((e) => {
      console.log(e)
    })
  }

  useEffect(() => {
    setInCart(!!inCartItems.find(i => i.id === item.id))
  }, [inCartItems])


  return (
    <div className='bg-white w-full h-64 rounded-md'>
      <div className='flex flex-row gap-3 p-4 h-full'>
        <img src={item.imageUrl} className='w-1/4 object-cover object-center rounded-md shrink-0' onError={(e) => { (e.target as HTMLImageElement).src = '/img/fallback.jpg' }}/>
        <div className='flex flex-col justify-start grow'>
          <h2>
            { item.name }
          </h2>
          <p className='grow'>
            { item.description }
          </p>
          <h3>Supplier: <span className='text-blue-500'>{ item.supplier?.name }</span></h3>
        </div>
        <div className='flex flex-col w-1/5 justify-between shrink-0 '>
          {isSupplier && user.supplier.id === item.supplierId && (<div className='flex flex-col justify-end items-end gap-3'>
            <button className='btn min-w-32' onClick={() => router.push(`/upload-item/edit/${item.id}`)}>Edit</button>
            <button className='btn btn-danger min-w-32' onClick={() => deleteItem(item.id)}>Delete</button>
          </div>)}
          {!isSupplier && !inCart && user && (<div className='flex flex-col justify-end items-end gap-3'>
              <button className='btn min-w-32' onClick={() => dispatch(addItemToCart(item))}>Add to cart</button>
            </div>
          )}
          {!isSupplier && inCart && user && (<div className='flex flex-col justify-end items-end gap-3'>
              <button className='btn btn-danger min-w-32' onClick={() => dispatch(removeItemFromCart(item))}>Remove item</button>
            </div>
          )}
          <h2 className='text-right text-3xl font-bold'>
            &euro; { item.price } 
          </h2>
        </div>
      </div>
    </div>
  )
}

export default ItemCard