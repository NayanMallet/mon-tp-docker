import express, { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api', (req: Request, res: Response) => {
    res.json({ message: 'Hello depuis le backend !' });
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});