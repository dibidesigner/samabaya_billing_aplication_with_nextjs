

const Apilist = {

    //Products
    productList: "/products/productList",
    addproduct: "/products/addProducts",
    updateproduct: "/products/updateProduct",
    deleteproduct: "/products/deleteProduct",
    activetoggle: "/products/activeproduct",


    //dashboard
    dashboarddata: "/admin/dashboard",
    websitesalereport: "/admin/websitesalesreport",
    deliverystatus: "/deliveryagent/delivered",
    agentdetails: "/deliveryagent/deliverymandetails",

    //Auth
    token: "/token",
    registerotp: "/website/regitration/getOTPbyEmail",
    getemailOTP: "/admin/getEmailOtp",
    adminpasswordchange: "/admin/adminpasswordChange",


    //users
    login: "/authentication/login",
    staffList: "/stafflist",
    customerinformation: "/billing/customerinformation",
    deleteuser: "/stafflist",



    //biling
    asigndelivery: "/order/asigndelivery",
    billingsaverecord: "/billing/billingRecordTemp",
    billinglist: "/billing/proccessBillingList",
    offlineorder: "/billing/confirmBilling",
    saveDraft: "/billing/savedraft",
    billprint: "/billing/dataforbillprint",
    deletebill: "/billing/deleteRecord",
    offlinerecordexcel: "/admin/exportexcel/offlineexcel",
    productexcel: "/admin/exportexcel/productexcel",
    singleProduct: "/billing/singleproduct",


    //carausel
    webcarausel: "/website/carausel/webcarausel",
    mobilecarausel: "/website/carausel/mobilecarausel",
    deletewebcarausel: "/website/carausel/deletewebcarausel",
    deletemobilecarausel: "/website/carausel/deletemobilecarausel",





    //deliveryagent
    orderecord: "/deliveryagent/orders",
    duty: "/deliveryagent/duty",

    //hostinger
    serverhealth: "/hostinger/vps"



}
export default Apilist