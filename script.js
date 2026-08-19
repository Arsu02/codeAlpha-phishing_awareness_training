function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

function checkQuiz(){
  const answers={q1:"b",q2:"a",q3:"b",q4:"b",q5:"b",q6:"c"};
  let score=0;
  let answered=0;

  Object.keys(answers).forEach(q=>{
    const selected=document.querySelector(`input[name="${q}"]:checked`);
    if(selected){
      answered++;
      if(selected.value===answers[q]) score++;
    }
  });

  const result=document.getElementById("result");

  if(answered<6){
    result.textContent=`Please answer all 6 questions. You answered ${answered}/6.`;
    result.style.color="#c0392b";
    return;
  }

  let message="";
  if(score===6) message="Excellent! You have strong phishing awareness.";
  else if(score>=4) message="Good job! Review the missed questions and keep practicing.";
  else message="Keep learning. Review the warning signs and best practices.";

  result.textContent=`Score: ${score}/6 — ${message}`;
  result.style.color=score>=4?"#287a4b":"#c0392b";
}
