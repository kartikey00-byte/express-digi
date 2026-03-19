import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

let teaData = [];
let nextId = 1;

app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).json(newTea);
});

app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

app.get("/teas/:id", (req, res) => {
  teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    res.status(404).send({ message: "Tea not found" });
  }
  res.status(200).send(tea);
});

app.put('/teas/:id',(req,res)=>{
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if(!tea){
        res.status(404).send({message: "Tea not found"});
    }
    const {name, price} = req.body;
    tea.name = name
    tea.price = price;
    res.status(200).send(tea);
})

app.delete('/teas/:id',(req,res)=>{
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id));
    if(index === -1){
        res.status(404).send({message: "Tea not found"});
    }
    teaData.splice(index, 1);
    return res.status(404).send({message: "Tea not found"});
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
