import axios from '../../configs/axios';
import type { NextPage } from 'next'
import { useEffect, useState } from 'react'
import Input from '../../components/inputs/Input'
import { updateForm } from '../../utilities/useHelpers'
import { ErrorResult, LoginForm } from '../../types';

import { useCookies } from 'react-cookie'
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { setToast } from '../../store/appSlice';


const Login: NextPage = () => {
  const dispatch = useDispatch()

  const [cookies, setCookie, removeCookie] = useCookies(['access_token', 'user'])
  const router = useRouter()

  useEffect(() => {
    if(cookies.access_token){
      router.push('/')
    }
  })
  

  const [form, setForm] = useState<LoginForm>({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState<ErrorResult>({})

  const update = (key: string, value: any) => {
    updateForm(setForm, form, key, value)
  }

  const submitForm = () => {
    axios.post('/api/login', form).then((response) => {
      removeCookie('access_token')
      removeCookie('user')
      setCookie('access_token', response.data.data.access_token, {httpOnly: false})
      setCookie('user', response.data.data.user, {httpOnly: false})
      dispatch(setToast({show: true, title: 'Success', message: 'Succesful login'}))
      router.push('/login')
    }).catch((e) => {
      dispatch(setToast({show: true, title: 'Unsuccessful', message: 'Unsuccesful login, check your credentials'}))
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
        <h1 className='text-center text-3xl mt-4'>Login</h1>
        <div className='flex flex-col gap-2 mt-4 items-center'>
          <Input placeholder="Email" className='w-1/2' inputChange={e => update('email', e)} error={errors['email'] ?? ''}/>
          <Input placeholder="Password" className='w-1/2' type="password" inputChange={e => update('password', e)} error={errors['password'] ?? ''}/>
        </div>

        <button className='btn mx-auto mt-4' onClick={submitForm}>Login</button>

      </div>
  )
}

export default Login