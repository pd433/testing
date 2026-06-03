function showLevel(level){

    document.getElementById("dashboard").classList.add("hidden");

    document.getElementById("level1").classList.add("hidden");
    document.getElementById("level2").classList.add("hidden");

    document.getElementById(level).classList.remove("hidden");
}

function goHome(){

    document.getElementById("dashboard").classList.remove("hidden");

    document.getElementById("level1").classList.add("hidden");
    document.getElementById("level2").classList.add("hidden");
}

/* Coding Answers */

const codingAnswers = {
    q1:"A",
    q2:"B",
    q3:"B",
    q4:"B",
    q5:"A",
    q6:"B",
    q7:"C",
    q8:"A"
};

function submitCodingQuiz(){

    let score=0;

    for(let key in codingAnswers){

        const selected =
        document.querySelector(`input[name="${key}"]:checked`);

        if(selected){

            if(selected.value===codingAnswers[key]){
                score++;
            }
        }
    }

    document.getElementById("codingScore")
    .innerHTML=`Score : ${score}/8`;
}

/* Cinema Answers */

const cinemaAnswers = {
    c1:"A",
    c2:"C",
    c3:"B",
    c4:"C"
};

function submitCinemaQuiz(){

    let score=0;

    for(let key in cinemaAnswers){

        const selected =
        document.querySelector(`input[name="${key}"]:checked`);

        if(selected){

            if(selected.value===cinemaAnswers[key]){
                score++;
            }
        }
    }

    document.getElementById("cinemaScore")
    .innerHTML=`Score : ${score}/4`;
}