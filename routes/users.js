var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');

// GET all users
router.get('/', async function (req, res, next) {
  let result = await userModel.find({ isDeleted: false }).populate({
    path: 'role',
    select: 'name'
  });
  res.send(result);
});

// GET user by id
router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findById(id).populate({
      path: 'role',
      select: 'name'
    });
    if (!result || result.isDeleted) {
      res.status(404).send({ message: "ID NOT FOUND" });
    } else {
      res.send(result);
    }
  } catch (error) {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

// POST create user
router.post('/', async function (req, res, next) {
  try {
    let newUser = new userModel({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      role: req.body.role
    });
    await newUser.save();
    res.send(newUser);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 2) POST /enable - truyền email và username, nếu đúng thì chuyển status về true
router.post('/enable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOne({ email: email, username: username, isDeleted: false });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }
    user.status = true;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 3) POST /disable - truyền email và username, nếu đúng thì chuyển status về false
router.post('/disable', async function (req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOne({ email: email, username: username, isDeleted: false });
    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }
    user.status = false;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// PUT update user
router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findByIdAndUpdate(id, req.body, { new: true });
    res.send(result);
  } catch (error) {
    res.status(404).send(error);
  }
});

// DELETE soft delete user (xoá mềm)
router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findById(id);
    if (!result || result.isDeleted) {
      res.status(404).send({ message: "ID NOT FOUND" });
    } else {
      result.isDeleted = true;
      await result.save();
      res.send(result);
    }
  } catch (error) {
    res.status(404).send({ message: "ID NOT FOUND" });
  }
});

module.exports = router;
