 export type productDetailType={
    productName:string,
    _id:string,
    productCategory:string,
    price:number,
    quantity:number
  }
  export type productType={
      product:productDetailType,
      productPrice:number
      quantity:number
      totalPrice:number
      _id:string
  }

  export type itemType={
      createdAt:string,
      _id:string,
      totalPrice:number,
      product:productType[]
  }

  export type InstallPrintProps = {
    orderid: string
  }
  
