
export type Supplier = {
  id?: number
  name: string
  address: string
  description: string
}

export type RegisterForm = {
  name: string
  email: string
  password: string
  passwordConfirmation: string,
  isSupplier: boolean,
  supplier: Supplier
}
  
export type LoginForm = {
  email: string
  password: string
}

export type ItemForm = {
  id?: string
  name: string
  imageUrl: string
  description: string
  price: number
}

export type Item = {
  id: number
  name: string
  imageUrl: string
  description: string
  price: number
  supplierId?: number
  supplier?: Supplier
}

export type User = {
  id: number
  name: string
  email: string
  isSupplier: boolean
  supplier?: Supplier
}

export type Purchase = {
  id: number
  itemId: number
  userId: number
  user: User
  item: Item
  supplier: Supplier
  createdAt: string
  updatedAt: string
}

export type ToastData = {
  show: boolean
  title?: string
  message?: string
}
  
export type ErrorResult = {
  [key: string]: string
}