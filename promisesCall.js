const cart=["shirt","pant","kurta"];
createOrder(cart, function(orderId){
  proceedToPayment();
});       //It will create the order and give us the orderId and call the proceedToPayment 




const promise= createOrder(cart);

promise.then(function(orderId){
     proceedToPayment(orderId);
});


