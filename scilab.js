const $ = (id) => document.getElementById(id);
const editor = $("codeEditor");
const lineNumbers = $("lineNumbers");
const output = $("consoleOutput");
let currentName = "untitled.sce";

const examples = {
  hello: `// Hello Scilab
clc;
disp("Welcome to SRADDHAN CS");

x = 10;
y = 25;
total = x + y;
disp(total);`,
  matrix: `// Matrix operations
A = [1 2; 3 4];
B = [5 6; 7 8];

C = A + B;
D = A * B;

disp("A + B =");
disp(C);
disp("A * B =");
disp(D);`,
  root: `// Bisection method: x^3 - x - 2 = 0
deff("y=f(x)", "y=x^3-x-2");

a = 1;
b = 2;
tol = 1e-6;

for k = 1:30
    c = (a+b)/2;
    if f(a)*f(c) < 0 then
        b = c;
    else
        a = c;
    end
end

disp("Approximate root:");
disp((a+b)/2);`,
  plot: `// Plot y = sin(x)
x = 0:0.1:2*%pi;
y = sin(x);

plot(x, y);
xtitle("Sine function", "x", "sin(x)");
xgrid();`
};

function updateLines() {
  const count = Math.max(1, editor.value.split("\\n").length);
  lineNumbers.textContent = Array.from({length: count}, (_, i) => i + 1).join("\\n");
  $("lineCount").textContent = `${count} ${count === 1 ? "line" : "lines"}`;
}
function logMessage(message, cls = "") {
  const p = document.createElement("p");
  if (cls) p.className = cls;
  p.textContent = message;
  output.appendChild(p);
}
function loadExample(key) {
  if (!examples[key]) return;
  editor.value = examples[key];
  currentName = `${key}.sce`;
  $("fileNameTab").textContent = currentName;
  updateLines();
  logMessage(`Loaded starter file: ${currentName}`, "muted");
}
editor.addEventListener("input", updateLines);
editor.addEventListener("scroll", () => { lineNumbers.scrollTop = editor.scrollTop; });
document.querySelectorAll("[data-example]").forEach(btn => btn.addEventListener("click", () => loadExample(btn.dataset.example)));
$("openBtn").addEventListener("click", () => $("fileInput").click());
$("fileInput").addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  editor.value = await file.text();
  currentName = file.name;
  $("fileNameTab").textContent = currentName;
  updateLines();
  logMessage(`Opened ${file.name}`, "muted");
  event.target.value = "";
});
$("saveBtn").addEventListener("click", () => {
  const key = `sraddhancs-scilab:${currentName}`;
  localStorage.setItem(key, editor.value);
  const saved = JSON.parse(localStorage.getItem("sraddhancs-scilab-files") || "[]");
  if (!saved.includes(currentName)) {
    saved.push(currentName);
    localStorage.setItem("sraddhancs-scilab-files", JSON.stringify(saved));
  }
  logMessage(`Saved ${currentName} in this browser.`, "prompt");
});
$("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([editor.value], {type: "text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = currentName.endsWith(".sce") ? currentName : `${currentName}.sce`;
  a.click(); URL.revokeObjectURL(url);
  logMessage(`Downloaded ${a.download}.`, "prompt");
});
$("newBtn").addEventListener("click", () => {
  editor.value = "// New Scilab program\\n\\n";
  currentName = "untitled.sce";
  $("fileNameTab").textContent = currentName;
  updateLines();
});
function clearConsole() { output.replaceChildren(); logMessage("Console cleared.", "muted"); logMessage("scilab >", "prompt"); }
$("clearBtn").addEventListener("click", clearConsole);
$("consoleClear").addEventListener("click", clearConsole);
$("runBtn").addEventListener("click", () => {
  logMessage("Scilab execution is not available in Stage 1. No code was executed.", "warning");
});
document.querySelectorAll(".side-item").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".side-item").forEach(item => item.classList.remove("active"));
  btn.classList.add("active");
  const view = btn.dataset.view;
  if (view === "examples") logMessage("Choose a starter program from the left panel.", "muted");
  if (view === "guide") logMessage("Scilab basics: // comments, %pi, %i, matrices with [ ], and end to close blocks.", "muted");
  if (view === "editor") editor.focus();
}));
updateLines();
