import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(
  rl: readline.Interface,
  prompt: string,
  help: string
): Promise<string> {
  return new Promise((resolve) =>
    rl.question(prompt + " " + help + " ", resolve)
  );
}

type Question = {
  text: string;
  correctAnswer: string | number | boolean;
  help: string;
};

let q1: Question = {
  text: "Svara ja",
  correctAnswer: "ja",
  help: "string",
};

let q2: Question = {
  text: "Svara nej",
  correctAnswer: "nej",
  help: "string",
};

let q3: Question = {
  text: "Skriv 0",
  correctAnswer: 0,
  help: "number",
};

let q4: Question = {
  text: "Skriv true",
  correctAnswer: true,
  help: "boolean",
};

let questionArray = [q1, q2, q3, q4];

let points = 0;

async function main() {
  for (const q of questionArray) {
    let answer: string | number | boolean = await ask(rl, q.text, q.help);

    if (q.help === "number") {
      answer = Number(answer);
    }

    if (q.help === "boolean") {
      answer = Boolean(answer);
    }

    if (answer === q.correctAnswer) {
      points++;
      console.log(
        "Rätt svar bra jobbat dina poäng är nu: " + points.toString()
      );
    } else {
      console.log("Fel svar dina poäng är nu: " + points.toString());
    }
  }
  rl.close();
}

main();
