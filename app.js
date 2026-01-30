var questions = [
  {
    q: "HTML ka full form kya hai?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "None"
    ],
    answer: 0
  },
  {
    q: "CSS ka use kis liye hota hai?",
    options: [
      "Logic ke liye",
      "Design ke liye",
      "Database ke liye",
      "Server ke liye"
    ],
    answer: 1
  },
  {
    q: "JavaScript kis kaam aati hai?",
    options: [
      "Styling",
      "Structure",
      "Interactivity",
      "Hosting"
    ],
    answer: 2
  },
  {
    q: "<br> tag ka kya kaam hai?",
    options: [
      "Line break",
      "Image",
      "Button",
      "Heading"
    ],
    answer: 0
  },
  {
  q: "HTML mein paragraph ka tag konsa hai?",
  options: [
    "<p>", 
    "<h1>", 
    "<div>", 
    "<br>"
  ],
  answer: 0
},
{
  q: "CSS file ka extension kya hota hai?",
  options: [
    ".html", 
    ".js", 
    ".css", 
    ".txt"],
  answer: 2
},
{
  q: "JavaScript ko kaun sa tag use karke likhte hain?",
  options: [
    
    
    "<js>", 
    "<javascript>", 
    "<script>", 
    "<style>"
  ],
  answer: 2
},
{
  q: "Background color set karne ke liye CSS property?",
  options: ["color", "bgcolor", "background-color", "font-color"],
  answer: 2
},
{
  q: "Button banane ke liye kaunsa tag use hota hai?",
  options: ["<input>", "<btn>", "<button>", "<click>"],
  answer: 2
},
{
  q: "JavaScript browser mein run hoti hai?",
  options: ["True", "False", "Kabhi kabhi", "Nahi pata"],
  answer: 0
},
{
  q: "CSS ka full form kya hai?",
  options: [
    "Creative Style Sheet",
    "Colorful Style Sheet",
    "Cascading Style Sheets",
    "Computer Style Sheet"
  ],
  answer: 2
},
{
  q: "Alert box dikhane ke liye JS ka function?",
  options: ["prompt()", "confirm()", "alert()", "msg()"],
  answer: 2
}
];

var index = 0;
var score = 0;

var question = document.getElementById("question");
var options = document.getElementsByName("option");
var nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  question.innerText = questions[index].q;
  for (var i = 0; i < options.length; i++) {
    document.getElementById("opt" + i).innerText = questions[index].options[i];
    options[i].checked = false;
  }
  nextBtn.disabled = true;
}

loadQuestion();

for (var i = 0; i < options.length; i++) {
  options[i].onclick = function () {
    nextBtn.disabled = false;
  };
}

nextBtn.onclick = function () {
  for (var i = 0; i < options.length; i++) {
    if (options[i].checked) {
      if (i === questions[index].answer) {
        score++;
      }
    }
  }

  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    alert("Quiz Finished!\nYour Score: " + score + "/" + questions.length);
  }
};
