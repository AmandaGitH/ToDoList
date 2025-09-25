const fs = require("fs");
const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

function load() {
  try {
    const txt = fs.readFileSync("tasks.json", "utf8");
    const data = JSON.parse(txt || "[]");
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}
function save(data) {
  fs.writeFileSync("tasks.json", JSON.stringify(data, null, 2));
}


app.get("/", (req, res) => {
  const tasks = load();
  res.render("index", { tasks });
});


app.post("/add", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.redirect("/");
  const tasks = load();
  tasks.push({ id: uuidv4(), title, completed: false });
  save(tasks);
  res.redirect("/");
});


app.post("/toggle/:id", (req, res) => {
  const tasks = load();
  const t = tasks.find(x => String(x.id) === String(req.params.id));
  if (t) t.completed = !t.completed; // usa a mesma chave que existe no seu tasks.json
  save(tasks);
  res.redirect("/");
});


app.post("/delete/:id", (req, res) => {
  const tasks = load().filter(x => String(x.id) !== String(req.params.id));
  save(tasks);
  res.redirect("/");
});

app.post("/clear-completed", (req, res) => {
  const tasks = load().filter(x => !x.completed);
  save(tasks);
  res.redirect("/");
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`ToDoList rodando em http://localhost:${PORT}`));
