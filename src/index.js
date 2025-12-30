
import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;

/*app.get('/', (req, res) => {
  res.send('Olá, o seu sistema de faturação está a funcionar!');
});*/

app.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`)
});