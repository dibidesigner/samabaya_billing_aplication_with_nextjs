


type ImageType = {
  logo: string;
  maleimage: string;
  femaleimage: string;
  loginbgimage: string;
  billingbgImage: string;
  qrcode: string;
  deliverybgimage: string;
  products: string;
  group: string;
  success:string,
  orderlisticon:string,
  dummylogo:string,
  orginallogo:string,
  noimage:string,
  cutlogo:string
};

const imageObj: ImageType = {
  logo: "/Assets/Images/Demologo.png",
  orginallogo:"/Assets/Images/Logo.png",
  cutlogo:"/Assets/Images/cutlogo.png",
  maleimage: "/Assets/Images/maleprofile.jpg",
  femaleimage: "/Assets/Images/femaleprofile.jpg",
  loginbgimage: "/Assets/Images/loginbg.png",
  billingbgImage: "/Assets/Images/billingbgImage.png",
  qrcode: "/Assets/Images/qrocde.svg",
  deliverybgimage: "/Assets/Images/deliverybgimage.webp",
  products: "/Assets/Images/products.png",
  group: "/Assets/Images/group.png",
  success:"../src/assets/images/success.png",
  orderlisticon:"/Assets/Images/orderlist.png",
  dummylogo:"/Assets/Images/dummylogo.webp",
  noimage:"/Assets/Images/noimage.jpg"
};

export default imageObj;
