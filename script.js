function adicionar(valor){
     document.getElementById("resultado").value +=valor;
}
function limpar(){
    document.getElementById("resultado").value="";
}
function calcular(){
     let conta=document.getElementById("resultado").value;
     try {
        document.getElementById("resultado").value=eval(conta);
     } catch{
        document.getElementById("resultado").value="erro";
     }
}