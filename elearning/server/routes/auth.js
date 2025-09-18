const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req,res)=>{
  const { username, email, password } = req.body;
  const existing = await User.findOne({ email });
  if(existing) return res.status(400).json({ error: 'email exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = new User({ username, email, passwordHash: hash });
  await user.save();
  const token = jwt.sign({ uid: user._id }, process.env.JWT_SECRET);
  res.json({ token, user: { id:user._id, username:user.username, xp:user.xp }});
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(401).json({ error: 'invalid' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'invalid' });
  const token = jwt.sign({ uid: user._id }, process.env.JWT_SECRET);
  res.json({ token, user: { id:user._id, username:user.username, xp:user.xp }});
});

// Guest auth (very lightweight) - returns a temporary token with no saved password
router.post('/guest', async (req,res)=>{
  const { username='Guest' } = req.body;
  const user = new User({ username });
  await user.save();
  const token = jwt.sign({ uid: user._id }, process.env.JWT_SECRET);
  res.json({ token, user: { id:user._id, username:user.username }});
});

module.exports = router;
