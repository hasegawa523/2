import {questions} from  "./questions_sourse.js";
// console.log("99")
const question_text=document.querySelector("#question-text")
const question_select=document.querySelector("#select")
const nextBtn=document.querySelector("#next-btn")
const backBtn=document.querySelector("#back-btn")
const params = new URLSearchParams(window.location.search);
// 値を取得
const questionKey = params.get("question");
const ind = params.get("ind");
if(questionKey==null){
  location.href = "./startChoose.html";
}else if(ind==null){
  location.href = location.href+"&ind=0";
}

const question=questions[questionKey]
if(ind==0){
  backBtn.href="./startChoose.html";
  backBtn.innerHTML="診断選択画面に戻る"
}else{
  backBtn.href=location.href.split("&ind=")[0]+`&ind=${Number(ind)-1}`;
}
if(ind==question.length-1){
  nextBtn.href="./result.html";
  nextBtn.innerHTML="結果を見る"
}else{
  nextBtn.href=location.href.split("&ind=")[0]+`&ind=${Number(ind)+1}`;
}

// console.log(questionKey,questions)
// console.log(question)
const ques=question[ind]
// console.log(ques)
question_text.innerHTML=ques.text;
question_select.innerHTML=//選択する要素を追加
  ques.ans.map((a,i)=>
    `<label><input type="radio" name="ans" value="${i}">${a}</label>`
  ).join("")


/* 
for (const [key, value] of params.entries()) {
  console.log(key, value);
} */
nextBtn.addEventListener("click", function(event) {
  event.preventDefault(); // ← まず遷移を止める
  // console.log(nextBtn.href)
  const ansText = params.get("ans");
  const ansList = ansText.split(",").map(Number);
  if(nextBtn.href.endsWith("/result.html")){
    // console.log(this.href+`?ans=${ansText}`)
    window.location.href = this.href+`?ans=${ansText}`;
    console.log(this.href+`?ans=${ansText}`)
    return
  }
  if(ansList[0]==""){
    ansList.shift()
  }
  // console.log(ansText,ansText.split(","),ansList)
  const selected = document.querySelector('input[name="ans"]:checked');//選択されているラジオボタン
  const ansValue = selected ? selected.value : null;//選択されたvalue
  if(ansValue==null){
    alert("選択してください")
    return;
  }else{
    ansList.push(Number(ansValue))
    window.location.href = this.href.split("&ans=")[0]+`&ans=${ansList}`;
  }
});

sessionStorage.setItem("キー名", "保存する値");
JSON.stringify()








/* 
例





nextBtn.addEventListener("click", function(event) {
  event.preventDefault(); // ← まず遷移を止める
  // ここに任意の処理（例: 確認ダイアログ）
  if (confirm("本当に遷移しますか？")) {
    // 処理後に明示的に遷移させる
    window.location.href = this.href;
  }
});
 */