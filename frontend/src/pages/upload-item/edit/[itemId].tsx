import axios from '../../../configs/axios';
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'
import Input from '../../../components/inputs/Input'
import Textarea from '../../../components/inputs/Textarea'
import { updateForm } from '../../../utilities/useHelpers'
import { ErrorResult, ItemForm } from '../../../types';

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { setToast } from '../../../store/appSlice';

const EditItem: NextPage = () => {
  const dispatch = useDispatch()

  const [cookies, _, __] = useCookies(['access_token'])
  const router = useRouter()

  const itemId = router.query.itemId as string

  const [errors, setErrors] = useState<ErrorResult>({})
  const [isLoading, setLoading] = useState(false)
  const [form, setForm] = useState<ItemForm>({
    name: '',
    imageUrl: '',
    description: '',
    price: 0,
  })

  useEffect(() => {
    if(itemId){
      if(!cookies.access_token){
        router.push('/')
      }

      setLoading(true)
      axios.get(`/api/items/${itemId}`).then((res) => res.data.data)
      .then((data) => {
        console.log(data)
        setForm(data)
        setLoading(false)
      }).catch((e) => {
        console.log(e)
        setLoading(false)
      })
    }
  }, [itemId])

  const update = (key: string, value: any) => {
    updateForm(setForm, form, key, value)
  }

  const submitForm = () => {
    axios.post(`/api/items/${itemId}`, Object.assign({
      _method: 'PUT'
    }, form)).then(() => {
      dispatch(setToast({show: true, title: 'Success', message: 'Item edited successfully'}))
      router.push('/uploaded-items')
    }).catch((e) => {
      dispatch(setToast({show: true, title: 'Error', message: 'Please check the console for details'}))
      console.log(e?.response)
      console.log(e?.response?.data?.errors ?? [])
      const errorSet: ErrorResult = {}
      Object.keys(e?.response?.data?.errors ?? {}).forEach((key) => {
        errorSet[key] = e.response.data.errors[key][0]
      })
      setErrors(errorSet)
    })
  }

  return (
    <div className='bg-white bg-opacity-20 rounded-md p-3 flex flex-col justify-center'>
      <h1 className='text-center text-3xl mt-4'>{ isLoading ? 'Loading...' : 'Edit item'}</h1>
      {!isLoading && (<div className='grid grid-cols-3 gap-2 mt-4'>
        <Input id="name" value={form.name} placeholder="Name" className='w-full' inputChange={e => update('name', e)} error={errors['name'] ?? ''}/>
        <Input id="price" value={form.price} placeholder="Price in EUR" className='w-full' type='number' inputChange={e => update('price', e)} error={errors['price'] ?? ''}/>
        <Input id="imageUrl" value={form.imageUrl}  placeholder="Image url" className='w-full' inputChange={e => update('imageUrl', e)} error={errors['imageUrl'] ?? ''}/>
        <Textarea id="description" value={form.description} placeholder="Description" className='w-full col-span-3' inputChange={e => update('description', e)} error={errors['description'] ?? ''}/>
      </div>)}

      {!isLoading && (<button className='btn' onClick={submitForm}>Edit item</button>)}

    </div>
  )
}

export default EditItem