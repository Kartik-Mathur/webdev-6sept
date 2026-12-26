const dotenv = require("dotenv");
const path = require("path");
const express = require("express");
const app = express();
const PORT = 4444;
const passport = require("passport");
const User = require("./models/User.model");
const { default: mongoose } = require("mongoose");
dotenv.config();
app.use(
  require("express-session")({
    secret: process.env.SESSION_SECRET_KEY,
    resave: true,
    saveUninitialized: true,
  }),
);

let GoogleStrategy = require("passport-google-oauth20").Strategy;

passport.serializeUser(function (user, done) {
  done(null, user._id);
});

passport.deserializeUser(function (id, done) {
  User.findOne({ _id: id }, function (err, user) {
    done(err, user);
  });
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:4444/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, cb) {
      //   console.log(
      //     "Access Token",
      //     accessToken,
      //     "Refresh Token",
      //     refreshToken,
      //     "Profile",
      //     profile,
      //   );

      try {
        let existingUser = User.findOne({
          googleId: profile.id,
        });

        console.log("Existing UseR", existingUser);

        if (existingUser) return cb(false, existingUser);

        let newUser = User.create({
          username: profile.displayName || "Google-Signed-Up",
          googleAccessToken: accessToken,
          photoURL: profile.photos[0].value,
          googleId: profile.id,
        });

        console.log(newUser);

        cb(false, newUser);
      } catch (error) {
        cb(error);
      }
    },
  ),
);

app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname,'')));

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/auth/google", passport.authenticate("google"));

app.get("/profile", (req, res) => {
  res.render("profile");
});

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  function (req, res) {
    res.redirect("/profile");
  },
);

mongoose.connect("mongodb://localhost:27017/users").then(() => {
  app.listen(PORT, () => {
    console.log(`http://localhost:` + PORT);
  });
});
