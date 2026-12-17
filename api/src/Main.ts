import express from "express";
import { AppDataSource } from "@/infrastructure/typeorm/datasource.js";

export class Main {
  public async run() {
    const PORT = process.env.PORT || 3000;
    const entityManager = AppDataSource.manager;
    const app = express();
    app.use(express.json());

    app.get('/', (req, res) => {
      res.send({ message: 'Hello World!' });
    });

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  }
}