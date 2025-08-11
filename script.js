var score = 0;
var answer = Math.floor(Math.random() * 100) + 1;

function btn(){
    score++;
    var guess = Number(document.getElementById("input").value);

    if(guess === answer){
        result.textContent = "正解！"+ score + "回でクリアです！"
            if(score == 1){
                hm.textContent = "1発正解!?すごすぎる..."
            }
    }
    else if(guess > answer){
        result.textContent = guess + "よりも小さいです";
    }
    else{
        result.textContent = guess + "よりも大きいです";
    }

}