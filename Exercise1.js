const simplelog = function(message){
    console.log("success: " + message);
};

const errorlog = function(message){
    console.log("error: " + message + "error");
};

function statusupdate(message, Formatfunc){
    Formatfunc(message);
}

statusupdate("Server started successfully",simplelog);
statusupdate("Connection Timeout ", errorlog);