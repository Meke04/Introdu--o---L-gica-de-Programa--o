let sorteado = -1;
let tentativas = 10;
function verificar() {
    let texto = "";
    let chute = Number(document.getElementById("chute").value);
    if (chute >= 0 && chute <= 100){
        if (sorteado == -1){
                sorteado = Math.floor(Math.random() * 101);
        }
        if (chute == sorteado){
                texto = "Voce acertou";
        }
        if (chute < sorteado){
                texto = "seu numero e menor que o sorteado";
        }
        if (chute > sorteado){
                texto = "seu numero e maior que o sorteado";
        }
        if (tentativas > 0){
                tentativas = tentativas - 1;
        }
        if (tentativas == 0){
                texto = "Voce perdeu";
        } 
        document.getElementById("resultado").innerText = texto;
        document.getElementById("tentativas").innerText = tentativas + " tentativa(s) restantes";
    }
    else {
        texto = "Esse numero não e valido"
        document.getElementById("resultado").innerText = texto;
    }
}
    
