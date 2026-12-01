function getMonthName(number){
    let result =""
    const months= {
        1:"January",
        2:"February",
        3:"March",
        4:"April",
        5:"May",
        6:"June",
        7:"July",
        8:"August",
        9:"September",
        10:"October",
        11:"November",
        12:"December",

    }
    if (number<=12 && number>0 ){
        return result= months[number];
    }
    else if (number>12 || number<=0){
        return result ="Invalid Month";
    }
      
    return result;
        
}
console.log(getMonthName(0));
module.exports=getMonthName;
