import axios from '../../configs/axios';
import type { NextPage } from 'next'

import PurchaseCard from '../../components/PurchaseCard';
import { useEffect, useState } from 'react';
import router from 'next/router';
import { useCookies } from 'react-cookie';
import { Purchase } from '../../types';

const ItemsSold: NextPage = () => {
  const [cookies, _, __] = useCookies(['access_token', 'user'])

  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [isLoading, setLoading] = useState(false)

  useEffect(() => {
    if(!cookies.user || !cookies.user.isSupplier){
      router.push('/')
    }
  })
  
  useEffect(() => {
    setLoading(true)
    axios.get(`/api/purchases?filter[supplier_id]=${cookies.user.supplier.id}`)
      .then((res) => res.data.data)
      .then((data) => {
        console.log(data)
        setPurchases(data)
        setLoading(false)
      }).catch(e => {
        console.log(e)
      })
  }, [])

  return (
    <div className='bg-white bg-opacity-20 rounded-md p-3 flex flex-col justify-center'>
      <h1 className='text-center text-3xl mt-4'>Sold items</h1>

      <div className='flex flex-row justify-between mt-4'>
        <h1 className='text-green-600'>Total sold: &euro; {purchases.reduce((acc, p) => (acc += p.item.price), 0)}</h1>
      </div>

      {!isLoading && purchases.length > 0 && (
        <div className='flex flex-col gap-3 mt-4'>
          {purchases.map((purchase) => (
            <PurchaseCard key={purchase.id} purchase={purchase} />
            )
          )}
        </div>
      )}
      {!isLoading && purchases.length === 0 && (
        <h1 className='text-center text-3xl mt-4'>No purchases yet</h1>
      )} 
      {isLoading && (
        <h1 className='text-center text-3xl mt-4'>Loading...</h1>
      )}
    </div>
  )
}

export default ItemsSold