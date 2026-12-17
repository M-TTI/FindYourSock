import 'reflect-metadata';
import express from 'express';
import { User } from '@/entities/User.js';
import { AppDataSource } from '@/infrastructure/typeorm/datasource.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send({ message: 'Hello World!' });
});

app.post('/users', async (req, res) => {
  try {
    const user = new User({username: req.body.username});

    await AppDataSource.getRepository(User).save(user)

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(error);
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});