const  curvegrade = function(score){
    return score + 5;
}
const passfail = function(score){
    return score>= 60 ? "pass" : "fail";
};

function processStudent(score, logicfunction){
    let result = logicfunction(score);
    console.log("Processing Result: " + result);
}
processStudent(58, passfail);
processStudent(58, curvegrade);