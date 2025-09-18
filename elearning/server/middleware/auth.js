const jwt = require('jsonwebtoken');
module.exports = (req,res,next) => {
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).send('Unauthorized');
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; next();
  } catch(e){ res.status(401).send('Invalid token'); }
};
