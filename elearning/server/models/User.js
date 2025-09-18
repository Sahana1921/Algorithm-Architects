const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: String,
  passwordHash: String,
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  avatar: { type: String, default: 'default' },
  progress: { type: mongoose.Schema.Types.Mixed, default: {} }, // topic -> {stars, completed}
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);
