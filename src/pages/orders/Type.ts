export interface Product {
  _id: string
  productName: string
  stock: number
  price: number
  quantity: number
  productUnit: string
  description: string
  availability: boolean
  imageBase641: string
}

export interface Order {
  _id: string
  orderid?: string
  productId?: Product
  products: Product[]
  address: {
    fullname: string
    mobileno: string
    emailid: string
    address: string
    landmark: string
    city: string
    pincode: string
  }
  createdAt: string
  totalprice: number
  status: string
  deliveryby: string
}

export interface User {
  _id: string
  fullname: string
  email: string
  mobile: string
  gender: string
  profileImage: string
  userRole: string
  active: boolean
}