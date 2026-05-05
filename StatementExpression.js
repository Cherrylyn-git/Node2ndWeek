//Function statement = declaration
tellHi();
function tellHi(){
    console.log("Hi");
//Pwede rin dito ilagay yung tellHi()
}


//Function expression-may laman na 
function callFunction(Func){
    Func();
}
var Goodbye = function(){
    console.log("Bye");
}
callFunction(Goodbye);