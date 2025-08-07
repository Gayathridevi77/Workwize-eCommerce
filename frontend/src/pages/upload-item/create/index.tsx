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

const CreateItem: NextPage = () => {
  const dispatch = useDispatch()
  const [cookies, _, __] = useCookies(['access_token'])
  const router = useRouter()

  useEffect(() => {
    if(!cookies.access_token){
      router.push('/')
    }
  })

  const [errors, setErrors] = useState<ErrorResult>({})
  const [form, setForm] = useState<ItemForm>({
    name: '',
    imageUrl: '',
    description: '',
    price: 0,
  })


  const update = (key: string, value: any) => {
    updateForm(setForm, form, key, value)
  }

  const submitForm = () => {
    axios.post('/api/items', form).then(() => {
      dispatch(setToast({show: true, title: 'Success', message: 'Item created successfully'}))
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
      <h1 className='text-center text-3xl mt-4'>Create new item</h1>
      <div className='grid grid-cols-3 gap-2 mt-4'>
        <Input id="name" placeholder="Name" className='w-full' value={form.name} inputChange={e => update('name', e)} error={errors['name'] ?? ''}/>
        <Input id="price" placeholder="Price in EUR" className='w-full' type='number' value={form.price} inputChange={e => update('price', e)} error={errors['price'] ?? ''}/>
        <Input id="imageUrl" placeholder="Image url" className='w-full' value={form.imageUrl} inputChange={e => update('imageUrl', e)} error={errors['imageUrl'] ?? ''}/>
        <Textarea id="description" placeholder="Description" className='w-full col-span-3' value={form.description} inputChange={e => update('description', e)} error={errors['description'] ?? ''}/>
      </div>

      <button className='btn' onClick={submitForm}>Upload item</button>

    </div>
  )
}

export default CreateItem