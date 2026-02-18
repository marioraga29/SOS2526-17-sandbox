let express = require('express');
let cool = require('cool-ascii-faces');
const app = express();

app.get('/', (req, res) => {
  res.send(cool());
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
})