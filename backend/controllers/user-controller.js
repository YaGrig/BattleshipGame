const { User } = require("../models/user");

exports.createUser = async (req, res) => {
  try {
    let user;
    const { userName, password } = req.body;
    const userInDb = await User.findOne({ userName: userName });
    if (!userInDb) {
      user = new User({ userName, password });
    } else {
      user = userInDb;
    }
    req.session.user = user;

    await user.save();

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    if (!req.session?.user?._id) {
      return res.status(401).json({ error: "User  not authenticated" });
    }
    const user = await User.findById(req.session.user._id);
    res.json(user);
  } catch (error) {
    console.error(error, "error is here");
    res.status(500).send(error);
  }
};

exports.logout = (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Could not logout" });
      }

      res.clearCookie("connect.sid");
      res.status(200).json({ message: "User logged out" });
    });
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};

exports.logIn = async (req, res) => {
  try {
    const { userName, password } = req.body;
    const user = await User.findOne({ userName, password });
    if (!user) {
      return res.status(500).json({ error: "Failed to login" });
    }
    req.session.user = user;

    req.session.save();
    res.status(200).json({ user });
  } catch (error) {
    console.error(error);
    res.send(error);
  }
};
