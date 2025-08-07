import axios from '../../configs/axios';
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'
import Checkbox from '../../components/inputs/Checkbox'
import Input from '../../components/inputs/Input'
import { updateForm } from '../../utilities/useHelpers'
import { ErrorResult, RegisterForm } from '../../types';

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { setToast } from '../../store/appSlice';

const Register: NextPage = () => {
  const dispatch = useDispatch()

  const [cookies, setCookie, __] = useCookies(['access_token'])
  const router = useRouter()

  const [errors, setErrors] = useState<ErrorResult>({})
  const [form, setForm] = useState<RegisterForm>({
    name: '',
    email: '',
    password: '',
    passwordConfirmation: '',
    isSupplier: false,
    supplier: {
      name: '',
      address: '',
      description: ''
    }
  })


  useEffect(() => {
    if(cookies.access_token){
      router.push('/')
    }
  })


  const update = (key: string, value: any) => {
    updateForm(setForm, form, key, value)
  }

  const submitForm = () => {
    axios.post('/api/register', form).then(() => {
      dispatch(setToast({show: true, title: 'Success', message: 'Succesful registration'}))
      router.push('/login')
    }).catch((e) => {
      dispatch(setToast({show: true, title: 'Unsuccessful', message: 'Unsuccesful registration'}))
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
      <h1 className='text-center text-3xl mt-4'>Registration</h1>
      <div className='grid grid-cols-2 gap-2 mt-4'>
        <Input placeholder="Name" className='w-full' inputChange={e => update('name', e)} error={errors['name'] ?? ''}/>
        <Input placeholder="Email" className='w-full' inputChange={e => update('email', e)} error={errors['email'] ?? ''}/>
        <Input placeholder="Password" className='w-full' type="password" inputChange={e => update('password', e)} error={errors['password'] ?? ''}/>
        <Input placeholder="Password confirmation" type="password" className='w-full' inputChange={e => update('passwordConfirmation', e)} error={errors['passwordConfirmation'] ?? ''}/>
        <Checkbox className="col-span-2" inputChange={e => update('isSupplier', e)} error={errors['isSupplier'] ?? ''}>Are you a supplier?</Checkbox>
      </div>
      { form.isSupplier && (
        <div className='grid grid-cols-2 gap-2 mt-4'>
          <Input placeholder="Supplier name" className='w-full' inputChange={e => update('supplier.name', e)} error={errors['supplier.name'] ?? ''}/>
          <Input placeholder="Supplier address" className='w-full' inputChange={e => update('supplier.address', e)} error={errors['supplier.address'] ?? ''}/>
          <Input placeholder="Supplier description" className='w-full' inputChange={e => update('supplier.description', e)} error={errors['supplier.address'] ?? ''}/>
        </div>
      )}

      <button className='btn mx-auto mt-4' onClick={submitForm}>Register</button>

    </div>
  )
}

export default Register