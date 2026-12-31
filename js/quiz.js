import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";



let questions = [];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionBox = document.getElementById("question");

const options = document.querySelectorAll(".option");

const result = document.getElementById("result");

const next = document.getElementById("next");



// Load Questions From Firebase

async function loadQuestions(){


const querySnapshot = await getDocs(collection(db,"questions"));


querySnapshot.forEach((doc)=>{

questions.push(doc.data());

});


showQuestion();

}




function showQuestion(){

answered = false;
 result.innerHTML = ""; 
let q = questions[currentQuestion];


questionBox.innerHTML = q.question;


options[0].innerHTML = q.optionA;
options[1].innerHTML = q.optionB;
options[2].innerHTML = q.optionC;
options[3].innerHTML = q.optionD;



options.forEach((btn,index)=>{


btn.onclick = ()=>{

if(answered) return;

answered = true;
  
if(index == getAnswer(q.answer.trim())){
score++;
result.innerHTML="✅ Correct Answer";

}
else{

result.innerHTML="❌ Wrong Answer";

}


};


});


}




function getAnswer(answer){

if(answer=="optionA") return 0;
if(answer=="optionB") return 1;
if(answer=="optionC") return 2;
if(answer=="optionD") return 3;

}




next.onclick=()=>{


currentQuestion++;


if(currentQuestion < questions.length){

showQuestion();

}

else{

questionBox.innerHTML =
"🎉 Test Complete <br> Your Score: "
+ score + "/" + questions.length;

document.querySelector(".options").style.display="none";

}


};



loadQuestions();
