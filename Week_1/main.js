function square(a){
    return a*a;
}
function cube(a){
    return a*a*a;
}

function sumOfSomething(a, b, fn){
    return fn(a) + fn(b);
}

const ans1 = sumOfSomething(6, 4, square);
console.log(ans1);
const ans2 = sumOfSomething(6, 4, cube);
console.log(ans2);
