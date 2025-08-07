// import Navbar from './navbar'
// import Footer from './footer'

import { useCookies } from 'react-cookie'

import Link from "next/link"
import { ComponentProps, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Toast from '../Toast'

import { setToast, selectToastState } from '../../store/appSlice'
import { useDispatch, useSelector } from 'react-redux'


const AppLayout: React.FC<ComponentProps<"div">> = ({ children }): JSX.Element  => {
  const router = useRouter()
  const [cookies, _, removeCookie] = useCookies(['access_token', 'user'])

  const [loggedInState, setLoggedInState] = useState(false)
  const [isSupplier, setIsSupplier] = useState(false)

  const toastState = useSelector(selectToastState)
  const dispatch = useDispatch();

  useEffect(() => {
    setIsSupplier(cookies.user?.isSupplier)
    if(cookies.access_token){
      setLoggedInState(true)
    } else {
      setLoggedInState(false)
    }
  }, [cookies])

  const logout = () => {
    removeCookie('access_token')
    removeCookie('user')
    router.push('/')
    dispatch(setToast({show: true, title: 'Success', message: 'Succesful logout'}))
  }

  return (
    <div>
      <Toast toast={toastState} onToastEnd={() => dispatch(setToast({ show: false }))}></Toast>
      <div className='fixed -z-10 bg-fixed bg-cover bg-center bg-shop h-screen w-screen'></div>
      <div className="navbar fixed top-0 left-0 w-full h-16 shadow-md border-b border-gray-400 bg-white">
        <div className="flex justify-around items-center h-full">
          { loggedInState && (<h3 className="w-1/3">
            Hello { cookies.user?.name }
          </h3>)}
          { !loggedInState && (<h3 className="w-1/3">
            Welcome to MiniProject Store!
          </h3>)}
          <Link href="/">Browse products</Link>
          { loggedInState && !isSupplier && (<Link href="/my-purchases">My purchases</Link>) }
          { loggedInState && !isSupplier && (<Link href="/checkout-cart">Checkout cart</Link>) }
          { loggedInState && isSupplier && ( <Link href="/items-sold">Items sold</Link>) }
          { loggedInState && isSupplier && ( <Link href="/upload-item/create">Upload item</Link>) }
          { loggedInState && isSupplier && ( <Link href="/uploaded-items">Uploaded items</Link>) }
          { !loggedInState && (<Link href="/register">Register</Link>) }
          { !loggedInState && (<Link href="/login">Login</Link>) }
          { loggedInState && (<a href='#' onClick={logout}>Logout</a>) }
        </div>
      </div>
      <div className="mx-auto max-w-5xl pt-20 mb-20 z-10">
        <main className="w-full">{children}</main>
      </div>
      <footer className='fixed bottom-0 left-0 py-4 w-full flex border-t border-gray-400 bg-white justify-center items-center'>
        <a
          href="https://www.linkedin.com/in/gell%C3%A9rt-m%C3%A1rton-guzmics-118435b8/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{' '} Gellért Guzmics
        </a>
      </footer>
    </div>
  )
}

export default AppLayout