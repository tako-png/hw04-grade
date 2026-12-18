//takes scores from 1 to 100 and prints whether student passed or not


let score=-1;
score=47;
score=55.5;
score=64;
score=75;
score=86;
score=98;
score=101;
console.log(`Score: ${score}`);

////scores from 1 to 100
let grade;
if (score<0 || score>100){
    console.log("Something went wrong");
}else if(score >=91){
    grade="A";
}else if(score>=81){
    grade="B";
}else if (score>=71){
    grade="C";
}else if (score>=61){
    grade="D";
}else if (score>=51){
    grade="E";
}else {
    grade="F";
}



let result = score >= 51 ? "Passed" : "Not Passed";

switch(grade) {
    case "A" :
        console.group("Perfect! You got A and passed.");
        grade = grade;
        result=result;
        break;
    case "B" :
        console.log("Excellent! You got B and passed.");
        grade=grade;
        result=result;
        break;
    case "C" : 
        console.log("Good! You got C and passed.")  ;
        grade=grade;
        result=result;
        break;
    case "D" :
        console.log("Not bad! You got D and passed.");
        grade=grade;
        result=result;
        break;
    case "E" :
        console.log("Congrats! You got E and passed.")
        grade=grade;
        result=result;
        break;
    case "F" :
        console.log("Unfortunately, you got F and Failed.");
        grade=grade;
        result=result;
        break;
    default: 
    grade= "No matching grade";
    result="No matching result";
                
}
console.log(`Grade:${grade}`);
console.log(`Result:${result}`)

