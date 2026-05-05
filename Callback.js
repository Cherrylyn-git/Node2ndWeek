const runlogic = function() {
    console.log("Business logic is running...");
}
function executor(callback) {
    console.log("Preparing to execute");
    callback();
}

executor(runlogic);