let questions=[

{
q:"भारत का संविधान कब लागू हुआ?",
options:[
"1947",
"1950",
"1952",
"1960"
],
answer:1
},


{
q:"भारत की राजधानी क्या है?",
options:[
"मुंबई",
"दिल्ली",
"चेन्नई",
"कोलकाता"
],
answer:1
}

];


let index=0;

let score=0;


let time=600;


let timer=setInterval(()=>{

time--;

let min=Math.floor(time/60);

let sec=time%60;


document.getElementById("time").innerHTML=
min+":"+sec;


if(time<=0){

clearInterval(timer);

alert("Time Over");

}

},1000);



let question=document.getElementById("question");

let options=document.querySelectorAll(".option");



function load(){


let q=questions[index];


question.innerHTML=q.q;


options.forEach((btn,i)=>{

btn.innerHTML=q.options[i];


btn.onclick=()=>{

if(i==q.answer){

score++;

}

};


});


}



document.getElementById("next").onclick=()=>{


index++;


if(index<questions.length){

load();

}

};



document.getElementById("submit").onclick=()=>{


alert(
"Your Score : "+score+"/"+questions.length
);


};



load();
