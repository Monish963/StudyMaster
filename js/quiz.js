const questions = [

{
question:"भारत का प्रथम राष्ट्रपति कौन था?",

options:[
"महात्मा गांधी",
"जवाहरलाल नेहरू",
"डॉ. राजेंद्र प्रसाद",
"सरदार पटेल"
],

answer:2,

explanation:"डॉ. राजेंद्र प्रसाद भारत के प्रथम राष्ट्रपति थे।"

},


{
question:"भारत की राजधानी क्या है?",

options:[
"मुंबई",
"नई दिल्ली",
"कोलकाता",
"चेन्नई"
],

answer:1,

explanation:"भारत की राजधानी नई दिल्ली है।"

}

];



let currentQuestion = 0;



const question = document.getElementById("question");

const options = document.querySelectorAll(".option");

const result = document.getElementById("result");

const next = document.getElementById("next");



function loadQuestion(){


let q = questions[currentQuestion];


question.innerHTML = q.question;


options.forEach((btn,index)=>{


btn.innerHTML = q.options[index];

btn.classList.remove("correct","wrong");


btn.onclick = ()=>checkAnswer(index);


});


result.innerHTML="";


}



function checkAnswer(selected){


let q = questions[currentQuestion];


if(selected === q.answer){


options[selected].classList.add("correct");

result.innerHTML="✅ Correct Answer";


}

else{


options[selected].classList.add("wrong");

options[q.answer].classList.add("correct");

result.innerHTML="❌ Wrong Answer<br>"+q.explanation;


}


}



next.onclick=()=>{


currentQuestion++;


if(currentQuestion < questions.length){

loadQuestion();

}

else{

question.innerHTML="Test Complete 🎉";

options.forEach(btn=>btn.style.display="none");

next.style.display="none";

}


};



loadQuestion();
