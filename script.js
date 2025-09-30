let quoteBtn = document.getElementById("generate-btn");
let quoteContainer = document.querySelector(".container");
let copyBtn = document.getElementById("copy-btn");
// const quotes = [
//     { text: "I'm not arguing, I'm just explaining why I'm right." },
//     {
//         text: "I used to think I was indecisive, but now I'm not so sure."
//     },
//     {
//         text: "I'm on a seafood diet. I see food, and I eat it."
//     },
//     {
//         text: "Why don’t scientists trust atoms? Because they make up everything!"
//     },
//     {
//         text: "I told my computer I needed a break, and now it won’t stop sending me vacation ads."
//     },
//     {
//         text: "Common sense is like deodorant. The people who need it most never use it."
//     },
//     {
//         text: "I’m not lazy, I’m just on energy-saving mode."
//     },
//     {
//         text: "I always arrive late at the office, but I make up for it by leaving early."
//     },
//     {
//         text: "If at first you don’t succeed, then skydiving definitely isn’t for you."
//     },
//     {
//         text: "I'm writing a book. I've got the page numbers done."
//     },
//     {
//         text: "My bed is a magical place where I suddenly remember everything I forgot to do."
//     },
//     {
//         text: "I used to play sports. Then I realized you can buy trophies. Now I’m good at everythintg."
//     },
//     {
//         text: "Life is short. Smile while you still have teeth."
//     },
//     {
//         text: "I am on a 30-day diet. So far, I’ve lost 15 days."
//     },
//     {
//         text: "Insomnia sharpens your math skills because you spend all night calculating how much sleep you’ll get if you’re able to 'fall asleep right now.'"
//     }


// ];
const quotes = [
  {
    text: "I'm not arguing, I'm just explaining why I'm right.",
    author: "Anonymous"
  },
  {
    text: "I used to think I was indecisive, but now I'm not so sure.",
    author: "Anonymous"
  },
  {
    text: "I'm on a seafood diet. I see food, and I eat it.",
    author: "Anonymous"
  },
  {
    text: "Why don’t scientists trust atoms? Because they make up everything!",
    author: "Science Joke Central"
  },
  {
    text: "I told my computer I needed a break, and now it won’t stop sending me vacation ads.",
    author: "Tech Humor"
  },
  {
    text: "Common sense is like deodorant. The people who need it most never use it.",
    author: "Anonymous"
  },
  {
    text: "I’m not lazy, I’m just on energy-saving mode.",
    author: "Funny Status"
  },
  {
    text: "I always arrive late at the office, but I make up for it by leaving early.",
    author: "Anonymous"
  },
  {
    text: "If at first you don’t succeed, then skydiving definitely isn’t for you.",
    author: "Steven Wright"
  },
  {
    text: "I'm writing a book. I've got the page numbers done.",
    author: "Steven Wright"
  },
  {
    text: "My bed is a magical place where I suddenly remember everything I forgot to do.",
    author: "Relatable Quotes"
  },
  {
    text: "I used to play sports. Then I realized you can buy trophies. Now I’m good at everything.",
    author: "Demetri Martin"
  },
  {
    text: "Life is short. Smile while you still have teeth.",
    author: "Funny Quotes Daily"
  },
  {
    text: "I am on a 30-day diet. So far, I’ve lost 15 days.",
    author: "Anonymous"
  },
  {
    text: "Insomnia sharpens your math skills because you spend all night calculating how much sleep you’ll get if you fall asleep right now.",
    author: "Anonymous"
  }
];


let selectedQuote = "";

quoteBtn.addEventListener(("click"), () => {

    const randomIndex = Math.floor(Math.random() * quotes.length);
    selectedQuote = quotes[randomIndex].text;
    const quoteAuthor = quotes[randomIndex].author;
    console.log(selectedQuote);
    quoteContainer.innerHTML = `<p>${selectedQuote} </p><p><strong style="color:black">__ ${quoteAuthor}</strong></p>`;
    quoteContainer.style.background = getRandomColor();
    //   quoteContainer.classList.toggle("tcolor");

});

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}
// copyBtn.addEventListener("keydown",(e)=>{
//   if(e.key === "Enter"){
//     let paraValue = selectedQuote.value ;
//     console.log(paraValue);
//   }

// });
copyBtn.addEventListener("click", () => {

    let paraValue = selectedQuote;


    if (paraValue) {

        let input = document.createElement("input");
        input.value = paraValue;


        document.body.appendChild(input);
        // Select the text
        input.select();

        // Copy the text to clipboard
        document.execCommand("copy");

        // Remove the input
        document.body.removeChild(input);
        alert("Quote Copied!");
        console.log("Copied:", paraValue);

    }



    //     let paraValue = selectedQuote;

    //     let input = document.createElement("input");
    //     input.value = paraValue ;
    //     document.body.appendChild(input);
    //     // console.log(paraValue);

    //   // Select the text
    //   input.select();

    //   // Copy the text to clipboard
    //   document.execCommand("copy");

    //   // Remove the input
    //   document.body.removeChild(input);

    //   console.log("Copied:", paraValue);

});




