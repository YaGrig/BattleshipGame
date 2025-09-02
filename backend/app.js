const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const config = require("./config");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const cookieParser = require("cookie-parser");
const logger = require("morgan");

const indexRouter = require("./routes/index");
const usersRouter = require("./routes/users");
const gameRouter = require("./routes/game");
const app = express();

//parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// session
const sessionMiddleware = session({
  secret: "123",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: config.get("mongodb"),
  }),
});
app.use(sessionMiddleware);

const corsOptions = {
  origin: "http://localhost:3001", // Укажите ваш фронтенд URL
  credentials: true, // Позволяет отправлять куки
};

app.use(cors(corsOptions));

//logger
const logStream = fs.createWriteStream(path.join(__dirname, "logs.log"));
app.use(logger(config.get("log_format"), { stream: logStream }));

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//static
app.use(express.static(path.join(__dirname, "public")));

// router
app.use("/", indexRouter);
app.use("/game", gameRouter);
app.use("/users", usersRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404, "Страница не найдена"));
});

// error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  if (err.status == 404) {
    res.render("error404", { title: "error" });
  } else {
    res.render("error", { title: "error" });
  }
});

module.exports = { app, sessionMiddleware };
