
const express = require('express');   
const dotenv = require('dotenv');     
const app = express();

dotenv.config();


app.use(express.json());


const adminRoutes = require('./car-backend/routes/admin.j.routes');
app.use('/admin', adminRoutes);


app.get('/', (req, res) => {
  res.send('Asosiy route ishladi');
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishladi`);
});
