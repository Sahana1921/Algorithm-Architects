const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

router.post('/save', auth, async (req,res)=>{
  const uid = req.user.uid;
  const { xp, progress } = req.body; // send small json payload
  const user = await User.findById(uid);
  if(!user) return res.status(404).send('no user');
  if(typeof xp === 'number') user.xp = Math.max(user.xp, xp); // keep highest or merge
  if(progress) user.progress = { ...user.progress, ...progress };
  await user.save();
  res.json({ ok: true, xp: user.xp });
});

router.get('/get/:userId', async (req,res)=>{
  const u = await User.findById(req.params.userId);
  if(!u) return res.status(404).send('not found');
  res.json({ user: { id:u._id, username:u.username, xp:u.xp, progress:u.progress }});
});

module.exports = router;
