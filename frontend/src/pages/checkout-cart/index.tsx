import axios from '../../configs/axios';
import type { NextPage } from 'next'

import SmallItemCard from '../../components/SmallItemCard';
import { useDispatch, useSelector } from 'react-redux';
import { selectInCartItems, setToast, emptyCart } from '../../store/appSlice';

const CheckoutCart: NextPage = () => {
  const dispatch = useDispatch()
  const inCartItems = useSelector(selectInCartItems)

  const checkoutCart = () => {
    axios.post('/api/purchases', {
      items: inCartItems
    }).then(() => {
      dispatch(emptyCart())
      dispatch(setToast({show: true, title: 'Success', message: 'Purchase successful'}))
    }).catch(e => {
      console.log(e)
    })
  }

  return (
    <div className='bg-white bg-opacity-20 rounded-md p-3 flex flex-col justify-center'>
      <h1 className='text-center text-3xl mt-4'>Checkout Cart</h1>

      {inCartItems.length > 0 && (
        <div className='flex flex-col gap-3 mt-4'>
          {inCartItems.map((item) => (
            <SmallItemCard key={item.id} item={item} />
            )
          )}
        </div>
      )}
      {inCartItems.length === 0 && (
        <h1 className='text-center text-3xl mt-4'>No items in the cart</h1>
      )}

      <div className='flex flex-row justify-between mt-4'>
        <h2>Total: &euro; {inCartItems.reduce((acc, i) => (acc += i.price), 0)}</h2>
        <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
        onClick={() => checkoutCart()}>
          Checkout
        </button>
      </div>
    </div>
  )
}

export default CheckoutCart