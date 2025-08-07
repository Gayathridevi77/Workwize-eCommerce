import axios from 'axios';

import Cookies from 'universal-cookie';


const instance = axios.create({ baseURL: process.env.NEXT_PUBLIC_BACKEND_URL });

instance.defaults.headers.common['Accept'] = 'application/json';

export default (() => {
  const cookies = new Cookies();

  if(cookies.get('access_token')) {
    console.log(cookies.get('access_token'))
    instance.defaults.withCredentials = true;
    instance.defaults.headers.common['Authorization'] = `Bearer ${cookies.get('access_token')}`
  }

  return instance;
})();