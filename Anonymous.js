//Function Statement
function WelcomeUser(name){
    console.log("Welcome " + name);
}
WelcomeUser("Cherry");

//Function Expression
function callFunction(Myfunc){
         Myfunc();
}
 var Ask = function(){
    console.log("Wanna know the size area of your place?"); //eme-eme lang hahaha 
 }
 callFunction(Ask);

 //Anonymous
 const calculateArea =function(width, height){
    return width * height;
 }
 console.log(calculateArea(5,10));