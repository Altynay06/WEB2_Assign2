const express = require('express');
const app = express();

app.use(express.static(__dirname));

app.get('/api/user', async (req, res) => {
  try {
    const response = await fetch('https://randomuser.me/api/');
    const data = await response.json();
    const user = data.results[0];
    
    res.json({
      name: `${user.name.first} ${user.name.last}`,
      age: user.dob.age,
      city: user.location.city,
      country: user.location.country,
      picture: user.picture.large
    });
  } catch (error) {
    res.json({ name: 'John Doe', age: 30, city: 'New York', country: 'USA' });
  }
});

const PORT = 2025; 
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));