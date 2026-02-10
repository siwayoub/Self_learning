function multiply(...data) {
    let result = 1;
    for (const element of data) {
        if (typeof element === 'number') {
            result*=parseInt(element)
        } else continue
    }
    return result
}


console.log(multiply(10,10.13452,20,'20'))