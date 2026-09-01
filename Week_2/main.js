var arr = [12, 3, 4, 7, 9, 10];
var ans = [];
for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] % 2 == 0) ans.push(arr[i]);
    arr[i] *= 2;
}
console.log(arr);
console.log(ans);