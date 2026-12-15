import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, TypeScript and Docker!');
});

console.log("POSTGRES_PASSWORD:", process.env["POSTGRES_PASSWORD"])
console.log("TEST:", process.env["TEST"])
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});