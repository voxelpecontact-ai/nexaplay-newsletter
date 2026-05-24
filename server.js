const express = require("express");
const cors = require("cors");
const session = require("express-session");
const fs = require("fs");
const app = express();
const automation=
require("./automation");

automation.run();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "nexaplay-secret",
  resave: false,
  saveUninitialized: false
}));

const DB_FILE = "./db.json";

/* 🧠 DB */
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({
      subscribers: [],
      thankYouUrl: "",
      messages: []
    }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* 🔐 AUTH */
function requireAuth(req, res, next) {
  if (!req.session.auth) return res.status(403).send("NO ACCESS 💀");
  next();
}

/* 🏠 LOGIN */
app.get("/", (req, res) => {
  if (req.session.auth) return res.redirect("/dashboard");
  res.sendFile(__dirname + "/login.html");
});

app.post("/login", (req, res) => {
  if (req.body.password === "nexa123") {
    req.session.auth = true;
    return res.redirect("/dashboard");
  }
  res.status(403).send("NOPE 💀");
});

/* 🏠 DASHBOARD */
app.get("/dashboard", requireAuth, (req, res) => {
  res.sendFile(__dirname + "/dashboard.html");
});

/* 📊 STATS API */
app.get("/api/stats", requireAuth, (req, res) => {
  const db = readDB();
  res.json({
    subscribers: db.subscribers
  });
});

/* 💌 SUBSCRIBE + THANK YOU FIX */
app.post("/subscribe", (req, res) => {
  const db = readDB();

  const newUser = {
    id: Date.now(),
    email: req.body.email,
    date: new Date().toISOString(),
    type: "new"
  };

  db.subscribers.push(newUser);
  writeDB(db);

  res.json({
    success: true,
    redirect: db.thankYouUrl || "/thanks.html"
  });
});

/* 🌐 THANK YOU PAGE SET */
app.post("/set-thankyou", requireAuth, (req, res) => {
  const db = readDB();
  db.thankYouUrl = req.body.url;
  writeDB(db);

  res.json({ ok: true });
});

/* 📨 CREATE MESSAGE */
app.post("/message/create", requireAuth, (req, res) => {
  const db = readDB();

  db.messages.push({
    id: Date.now(),
    subject: req.body.subject,
    content: req.body.content,
    segment: req.body.segment || "all",
    created: new Date().toISOString()
  });

  writeDB(db);

  res.json({ ok: true });
});

/* 📬 SEND MESSAGE (SEGMENTS) */
app.post("/message/send", requireAuth, (req, res) => {
  const db = readDB();

  let recipients = db.subscribers;

  if (req.body.segment === "new") {
    recipients = db.subscribers.filter(u => u.type === "new");
  }

  if (req.body.emailList) {
    recipients = db.subscribers.filter(u =>
      req.body.emailList.includes(u.email)
    );
  }

  console.log("📨 Sending to:", recipients.length);

  recipients.forEach(u => {
    console.log("➡️", u.email);
  });

  res.json({
    sent: recipients.length
  });
});

/* 🚪 LOGOUT */
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

/* 🤖 AUTO SEND SIMPLE */
setInterval(() => {
  const db = readDB();

  if (db.subscribers.length > 0) {
    console.log("🤖 AUTO MODE: sending to latest subscriber...");
    const last = db.subscribers[db.subscribers.length - 1];
    console.log("➡️ Auto email to:", last.email);
  }
}, 60000); // 1 min

/* 🚀 START */
app.listen(3000, () => {
  console.log("🔥 NexaPlay PRO SaaS running");
});
