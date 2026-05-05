var quiz = [
  {
    question: "Q1: What is the primary purpose of the const keyword in JavaScript?",
    opt1: "It prevents a variable's value from being re-assigned.",
    opt2: "It always makes a variable global.",
    opt3: "It can only be used for numbers.",
    opt4: "It can be declared without an initial value.",
    answer: "It prevents a variable's value from being re-assigned.",
  },
  {
    question: "Q2: Which array method adds a new element to the end of an array?",
    opt1: "pop()",
    opt2: "push()",
    opt3: "shift()",
    opt4: "unshift()",
    answer: "push()",
  },
  {
    question: "Q3: What is the difference between === and ==?",
    opt1: "They perform exactly the same function.",
    opt2: "=== checks both value and data type (Strict Equality).",
    opt3: "== only checks the data type.",
    opt4: "=== is only used for comparing numbers.",
    answer: "=== checks both value and data type (Strict Equality).",
  },
  {
    question: "Q4. document.getElementById() kya karta hai?",
    opt1: "CSS change karta hai",
    opt2: "HTML element select karta hai",
    opt3: "Server connect karta hai",
    opt4: "Server connect karta hai",
    answer: "HTML element select karta hai",
  },
  {
    question: "Q5: Which symbol is used for Template Literals?",
    opt1: 'Double Quotes ("")',
    opt2: "Single Quotes ('')",
    opt3: "Backticks (`)",
    opt4: "Hashtag (#)",
    answer: "Backticks (`)",
  },
];

var index = 0;
var score = 0;

function render() {


  if (index == quiz.length) {

    let percentage = (score / quiz.length) * 100;

    let resultWindow = window.open("", "_blank");

    resultWindow.document.write(`
      <h1 style="text-align:center;">Result</h1>
      <h2 style="text-align:center;">Score: ${score}/${quiz.length}</h2>
      <h2 style="text-align:center;">Percentage: ${percentage}%</h2>
    `);

    if (percentage >= 50) {
      Swal.fire("🎉 Congratulations!", "You Passed!", "success");
    } else {
      Swal.fire("😔 Sorry!", "Better luck next time!", "error");
    }

    return;
  }

  var quizContainer = document.getElementById("quizzContainer");

  quizContainer.innerHTML = `
    <p class="text-center fw-bold fs-5 text-primary">
      Question ${index + 1} of ${quiz.length}
    </p>

    <p class="fs-2">${quiz[index].question}</p>

    <label><input type="radio" name="option" value="${quiz[index].opt1}"> ${quiz[index].opt1}</label><br>
    <label><input type="radio" name="option" value="${quiz[index].opt2}"> ${quiz[index].opt2}</label><br>
    <label><input type="radio" name="option" value="${quiz[index].opt3}"> ${quiz[index].opt3}</label><br>
    <label><input type="radio" name="option" value="${quiz[index].opt4}"> ${quiz[index].opt4}</label><br>

    <button class="btn btn-success w-25 mt-3 d-block mx-auto" onclick="nextQuestion()">
      ${index == quiz.length - 1 ? "Submit" : "Next"}
    </button>
  `;
}

function nextQuestion() {

  let selected = document.querySelector('input[name="option"]:checked');

  if (!selected) {
    Swal.fire("Select an option first!");
    return;
  }

  if (selected.value === quiz[index].answer) {
    score++;
  }

  index++;
  render();
}

// start
render();