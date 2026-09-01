function krishna(){
    const p = new Promise(function(resolve){
        setTimeout(function(){
            resolve("Hi There");
        }, 3000)
    }); 
    return p;
}

async function main(){
    const val = await krishna();
    console.log(val);
    console.log("test");
}

main();