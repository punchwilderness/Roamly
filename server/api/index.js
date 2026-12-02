const app = require('../app');

app.get('/test', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Vercel Express is working',
  });
});

module.exports = app;
