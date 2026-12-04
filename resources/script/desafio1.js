 function age() {
    let age = Number(prompt("Digite sua idade:"))

try {
  
    if(age < 18) {
        throw new Error('Menor de idade');
    }
    
} catch(error){
    console.log("falha", error.message)
}
}
age()