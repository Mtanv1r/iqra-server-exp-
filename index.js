import express from 'express'
import 'dotenv/config'
import cors from "cors"


const app = express()
const port = 9999


app.use(cors())
app.use(express.json())

// connect mongodb

import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URL);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}




connectToMongoDB()



// addpage sending backend 
app.post('/add-book' , (req, res)=>{


  const data=req.body
  console.log(data)
  res.send({message:"api working..."})
})



app.get('/', (req, res) => {
  res.send('server is running....')
})

app.listen(port, () => {
  console.log(`server is runnig at = ${port}`)
})