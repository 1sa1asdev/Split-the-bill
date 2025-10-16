const form = document.getElementById("form")
const resultElement= document.getElementById("finish");
const charityElement =document.getElementById("charity")

form.addEventListener("submit",myFunction)

function myFunction(event) {
  event.preventDefault();

  let friends = form["friends"].value;
  let sum = form["sum"].value;
  let tip = form["tip"].value||0;
  
//efter att ha tagit värdet från form


  const parsedfriends = parseInt(friends)
  const parsedsum = parseInt(sum)
  const parsedtip = parseInt(tip)
  const totsum = parsedsum + parsedtip;

  const whatipay = totsum/parsedfriends;
  const rwhatipay = Math.floor(whatipay);

    resultElement.textContent =  rwhatipay + "kr";  
    charityElement.textContent = ((whatipay - rwhatipay)*parsedfriends).toFixed(2) + "kr";
    
    //else{
    //const difference = whatipay - Math.floor(whatipay);
   // const charitytip = difference * parsedfriends;

   // resultElement.textContent = difference;
   // charityElement.textContent = charitytip;

    //}





}