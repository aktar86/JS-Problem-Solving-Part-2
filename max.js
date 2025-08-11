function maxOfThree(num1, num2, num3){

    // using condition return max value
    if(num1 > num2 && num1 > num3){
        return num1;
    }
    else if(num2 > num1 && num2 > num3){
        return num2;
    }
    else{
        return num3;
    }

    // using max method return max value
    // return Math.max(num1, num2, num3)
}
const num1 = 20;
const num2 = 35;
const num3 = 47;
const getMax = maxOfThree(num1, num2, num3);
console.log(getMax)