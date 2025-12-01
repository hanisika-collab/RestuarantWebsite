const express = require('express');
const router = express.Router();

router.get('/chat', (req, res) => {
  const { query } = req.query;
  let response = "Sorry, I don't understand. Can you please rephrase?";
  
  if (query.includes('menu')) {
    response = "Check our menu at: /menu.html";
  } else if (query.includes('reservation')) {
    response = "You can book a table at: /reservation.html";
  }

  res.json({ response });
});

module.exports = router;
