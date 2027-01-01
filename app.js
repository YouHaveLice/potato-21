const output = document.querySelector("#terminal-output");
const form = document.querySelector("#command-form");
const input = document.querySelector("#command-input");
const chaosCount = document.querySelector("#chaos-count");
let chaos = 67;

const replies = {
  potato: ["POTATO: I AM THE ADMIN NOW.", "SYSTEM: potato privileges granted.", "POTATO: INSTALL MORE POTATO."],
  "21": ["POTATO: TWENTY ONE.", "DIAGNOSTIC: 21 detected. Everything is normal-ish.", "HUMMUS: WHY IS IT ALWAYS 21?"],
  "67": ["POTATO: SIXTY SEVEN.", "SYSTEM: chaos level approved.", "COMPUTER: 67 tabs opened. Just kidding. Please don't."],
  hummus: ["HUMMUS: WHY AM I IN THIS REPOSITORY?", "HUMMUS: I DEMAND A README.", "HUMMUS: this is not a food processor."],
  george: ["GEORGE: DINOSAUR.", "PALEONTOLOGY MODULE: bird.exe has entered the chat."],
  "bad apple": ["VIDEO SYSTEM: Bad Apple is waiting in the video vault.", "UNIVERSE: switching to monochrome imagination mode."],
  timmi: ["TIMMI: YAAAAAY! YOUPIIIIII!", "TIMMI: NORMAL TALK DLC INSTALLED."],
  timmo: ["TIMMO: 👌", "TIMMO: everything is okay. probably."],
  compooptuh: ["COMPOOPTUH: VIDEO LOADED. FANS AT 9000 RPM.", "COMPOOPTUH: I HAVE OPENED 67 TABS."],
  glados: ["GLaDOS: This website is a triumph. A deeply confusing triumph.", "GLaDOS: Please proceed to the video vault."],
  wheatley: ["WHEATLEY: I HAVE A PLAN. I THINK.", "WHEATLEY: WAIT, WHAT DOES THIS BUTTON DO?"],
  homer: ["HOMER: Mmmm... deployment.", "HOMER: Woohoo! The website is still online!"],
  cave: ["CAVE JOHNSON: We are legally obligated to call this a feature.", "CAVE JOHNSON: Put a potato in the testing chamber."],
  bedrock: ["BEDROCK: ...", "BEDROCK: [rock noises]"],
  vsauce: ["VERSAUCE: Hey, Michael here. But what IS a potato?", "VS AUCE: Your browser history is closer than you think."]
};

function line(label, message) {
  const p = document.createElement("p");
  const b = document.createElement("b");
  b.textContent = label + ": ";
  p.append(b, document.createTextNode(message));
  output.append(p);
  output.scrollTop = output.scrollHeight;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const command = input.value.trim().toLowerCase();
  if (!command) return;
  line("$", command);
  const options = replies[command];
  if (options) line(command === "hummus" ? "HUMMUS" : "SYSTEM", options[Math.floor(Math.random() * options.length)]);
  else if (command === "help") line("HELP", "Commands: potato, 21, 67, hummus, george, bad apple, timmi, timmo, compooptuh, glados, wheatley, homer, cave, bedrock, vsauce, help.");
  else line("SYSTEM", "Unknown command. Potato has been notified.");
  input.value = "";
});

document.querySelector("#chaos-button").addEventListener("click", () => {
  chaos = Math.min(999, chaos + 21);
  chaosCount.textContent = chaos;
  line("CHAOS", "Level increased to " + chaos + ". Hummus is filing a complaint.");
});
