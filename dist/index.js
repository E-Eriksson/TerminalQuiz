"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function ask(rl, prompt, help) {
    return new Promise((resolve) => rl.question(prompt + " " + help + " ", resolve));
}
let q1 = {
    text: "Svara ja",
    correctAnswer: "ja",
    help: "string",
};
let q2 = {
    text: "Svara nej",
    correctAnswer: "nej",
    help: "string",
};
let q3 = {
    text: "Skriv 0",
    correctAnswer: 0,
    help: "number",
};
let q4 = {
    text: "Skriv true",
    correctAnswer: true,
    help: "boolean",
};
let questionArray = [q1, q2, q3, q4];
let points = 0;
async function main() {
    for (const q of questionArray) {
        let answer = await ask(rl, q.text, q.help);
        if (q.help === "number") {
            answer = Number(answer);
        }
        if (q.help === "boolean") {
            answer = Boolean(answer);
        }
        if (answer === q.correctAnswer) {
            points++;
            console.log("Rätt svar bra jobbat dina poäng är nu: " + points.toString());
        }
        else {
            console.log("Fel svar dina poäng är nu: " + points.toString());
        }
    }
    rl.close();
}
main();
