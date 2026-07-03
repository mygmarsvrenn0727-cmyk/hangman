const hangmancontainer = document.getElementById("hangman-container");
const randomword = document.getElementById("random-word");
const alphabetContainer = document.getElementById("alphabet");
const failhangmaN = document.getElementById("failhangman");
const hhiright = document.getElementById("hihihi");
const img0 = document.getElementById("img0");

let Failcount = 0;

img0.src = `./assets/0.jpg`;
const button = document.createElement("div");
alphabetContainer.appendChild(button);
const alphabet = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const randomwords = ["computer", "hhe", "exultation", "phone", "eheheh"];

const randomnumber = Math.floor(Math.random() * randomwords.length);
const word = randomwords[randomnumber];

const clickLetter = [];

let display = "";

for (let i = 0; i < word.length; i++) {
  display = display + "_ ";
}

randomword.innerHTML = display;
console.log(word);

for (let i = 0; i < alphabet.length; i++) {
  const alphabetButton = document.createElement("button");
  alphabetButton.innerHTML = alphabet[i];

  alphabetButton.addEventListener("click", function () {
    clickLetter.push(alphabet[i]);
    let displayLetter = "";

    if (word.toUpperCase(i).includes(alphabet[i]) === false && Failcount < 7) {
      Failcount++;
      failhangmaN.innerHTML = `Fail: ${Failcount}`;
      img0.src = `./assets/${Failcount}.jpg`;
    }

    for (let m = 0; m < word.length; m++) {
      if (clickLetter.includes(word[m].toUpperCase())) {
        displayLetter = displayLetter + word[m];
        randomword.innerHTML = displayLetter;
      } else {
        displayLetter = displayLetter + "_ ";
        randomword.innerHTML = displayLetter;
      }
    }
  });
  alphabetContainer.appendChild(alphabetButton);
}
