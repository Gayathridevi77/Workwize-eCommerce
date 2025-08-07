import axios from '../../configs/axios';
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/router';
import ItemCard from '../../components/ItemCard';
import { Item } from '../../types';
import { setToast } from '../../store/appSlice';
import { useDispatch } from 'react-redux';

const UploadedItems: NextPage = () => {
  const dispatch = useDispatch()

  const [items, setItems] = useState<Item[]>([])
  const [isLoading, setLoading] = useState(false)


  const [cookies, _, __] = useCookies(['access_token', 'user'])

  const router = useRouter()

  useEffect(() => {
    if(!cookies.access_token){
      router.push('/')
    }
  })
  
  useEffect(() => {
    setLoading(true)
    axios.get(`/api/items?filter[supplier_id]=${cookies.user.supplier.id}`)
      .then((res) => res.data.data)
      .then((data) => {
        setItems(data)
        setLoading(false)
      })
  }, [])

  const deleteItem = (itemId: number) => {
    setItems(items.filter((item) => item.id !== itemId))
    dispatch(setToast({show: true, title: 'Success', message: 'Item deleted'}))
  }


  return (
    <div className='bg-white bg-opacity-20 rounded-md p-3 flex flex-col justify-center'>
      <h1 className='text-center text-3xl mt-4'>Uploaded items</h1>

      {!isLoading && items.length > 0 && (
        <div className='flex flex-col gap-3 mt-4'>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onDelete={(itemId) => deleteItem(itemId)} />
            )
          )}
        </div>
      )}
      {!isLoading && items.length === 0 && (
        <h1 className='text-center text-3xl mt-4'>No items uploaded</h1>)}
      {isLoading && (
        <h1 className='text-center text-3xl mt-4'>Loading...</h1>
      )}
    </div>
  )
}

export default UploadedItems