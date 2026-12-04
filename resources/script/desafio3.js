let usuario = (prompt("Digite o nome do usuário:"));
let senha = Number(prompt("Digite sua senha:"));
function userdata(usuario, senha){
   if(!usuario || usuario.trim() === ""){
     throw new Error("Usuarío não pode estar vazio!")
   }
   if (typeof senha !== "string" || senha.length < 6){
    throw new Error("A senha precisa ter pelo menos 6 caracteres!")

   }
   return "Login realizado com sucesso!"
}
try{
    let resultado = userdata(usuario, senha)
    console.log(resultado)
} catch(erro){
    console.log("Erro:", erro.message)
} 