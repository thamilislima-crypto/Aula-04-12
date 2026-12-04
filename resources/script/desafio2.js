 
    let num1 = Number(prompt("Digite um número:"));
    let num2 = Number(prompt("Digite um número:"));
     function division(num1,num2) {
        if (num2 === 0){
            throw new Error ("Não é possível dividir por zero!")
        }
        return num1 / num2 
     }
     
     try{
        let resultado = division(num1, num2);
        console.log("Resultado da divisão:", resultado);

     } catch (error){
         console.log("Erro:", error.message);
     }
    

