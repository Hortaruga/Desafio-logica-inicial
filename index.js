let nome = "Cleito"
let xp = 25001
let nivel

if(xp <= 1000){
    nivel = "ferro"
    }else if(xp<=2000){
        nivel = "bronze"
    }else if(xp<=5000){
        nivel = "Prata"
    }else if(xp<=7000){
        nivel = "Ouro"
    }else if(xp<=8000){
        nivel = "Platina"
    }else if(xp<=9000){
        nivel = "Ascendente"
    }else if(xp<=10000){
        nivel = "Imortal"
    }else {
         nivel = "Radiante"
    }

    console.log("O Heroi " + nome + " está no nível de " + nivel + "!!")



    