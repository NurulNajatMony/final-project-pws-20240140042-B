const jwt = require("jsonwebtoken");
const db = require("../models");
const User = db.User;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret_jwt_key_for_final_project';

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Token tidak ditemukan (Unauthorized)' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token tidak valid atau sudah kadaluarsa (Forbidden)' });
    req.user = user;
    next();
  });
};

const authenticateApiKey = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API Key tidak ditemukan. Harap sertakan x-api-key di header.' });
  }

  try {
    const user = await User.findOne({ where: { apiKey } });

    if (!user) {
      return res.status(403).json({ error: 'API Key tidak valid.' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Terjadi kesalahan pada server saat memvalidasi API Key.' });
  }
};

module.exports = {
  authenticateToken,
  authenticateApiKey
};
