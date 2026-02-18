let cardsme = [];//自分の手札
for(i = 0; i < 3; i++){
    cardsme[i] = Math.floor(Math.random()*100);
}

let cardsyou = [];//相手の手札
for(i = 0; i < 3; i++){
    cardsyou[i] = Math.floor(Math.random()*100);
}

let vs = 0;//自分の出すカード

let win = 0;//勝ちの数
let lose = 0;//負けの数
let draw = 0;//引き分けの数

let display = cardsme[0] + ',' + cardsme[1] + ',' + cardsme[2];//表示するプロンプトの定義

//処理
for(i = 0; i < 3; i++){
    vs = parseInt(prompt("あなたの手札は" + display + "です。この中から勝負する数字を入力してください。"));//自分の手札を表示し、入力させる
    if(vs == cardsme[0] || vs == cardsme[1] || vs == cardsme[2]){//本当に自分の手札か確認する。
        if(vs < cardsyou[i]){//勝負して負けた場合
            console.log("負け");
            lose = lose + 1;
        }
        else if(vs > cardsyou[i]){//勝負して勝った場合
            console.log("勝ち");
            win = win + 1;
        }
        else{//勝負して引き分けだった場合
            console.log("引き分け");
            draw = draw + 1;
        }
        for(j = 0; j < 3; j++){//出した手札を消去
            if(vs == cardsme[j]){
                cardsme.splice(j, 1);
            }
        }
        if(i == 0){
            display = cardsme[0] + ',' + cardsme[1];
        }
        if(i == 1){
            display = cardsme[0];
        }
    }
    else{//自分の手札でなかったら処理を終わる。
        console.log("手札の中から数字を入力してください。");
        break;
    }
}
console.log("リザルト");
console.log("勝ち" + win + '回');
console.log("負け" + lose + '回');
console.log("引き分け" + draw + '回');
console.log("相手の手札" + cardsyou);