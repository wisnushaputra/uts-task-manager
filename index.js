const express = require('express');
const app = express();
const port = 3000;


const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());


app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next();
});


app.get('/', (req, res) => {
    res.send('Selamat datang di API Task Manager. Silakan akses /tasks untuk melihat data.');
});


app.use('/tasks', taskRoutes);


app.listen(port, () => {
    console.log(`Server Task Manager berjalan di http://localhost:${port}`);
});