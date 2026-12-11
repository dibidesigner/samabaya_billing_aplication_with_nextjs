export type productDetailType = {
  productName: string;
  _id?: string;
  productCategory?: string;
  price?: number;
  quantity?: number;
};

export type productType = {
  product: productDetailType;
  productPrice: number;
  quantity: number;
  totalPrice?: number;
  _id?: string;
};

export type itemType = {
  createdAt?: string;
  _id?: string;
  orderid?: string;
  totalPrice?: number;
  product?: productType[];
  customername?: string;
  cutomermobileno?: string;
  billingProcessby?: string;
};

export type InstallPrintProps = {
  orderid: string;
};

