import express from 'express'
import 'dotenv/config'
import cors from "cors"


const app = express()
const port = 9999


app.use(cors())
app.use(express.json())

// connect mongodb

import { MongoClient, ObjectId } from 'mongodb';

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




 const mongoClient = await connectToMongoDB()
 const db= mongoClient.db("iqra")
 const bookCollection=db.collection("bookData")
 const borrowCollection=db.collection("borrowed")



// addpage sending backend 
app.post('/add-book' , async (req, res)=>{


  const data=req.body
  const result=await bookCollection.insertOne(data)
  console.log(result)
  res.send(result)
})


// borrowed books sending in backend




app.post('/borrow' , async (req , res)=>{
  const data = req.body
  const result = await borrowCollection.insertOne(data)
  res.send(result)
})


// data getting of borrowed book
app.get('/my-borrow/:email' , async (req, res)=>{
const {email}= req.params
const result = await borrowCollection.find({userEmail:email}).toArray()
res.send(result)
})


// app.get('/my-books/:email' ,async (req , res)=>{

//   const {email} = req.params
//   const result= await bookCollection.find({userEmail:email}).toArray()
//   res.send(result)
  
// })

// allbook data getting 
app.get('/all-books',async (req, res)=>{
  const result =await bookCollection.find().toArray()
  res.send(result)
})




// details page api making 
app.get('/all-books/:id' , async(req , res)=>{
  const {id} = req.params
  const result = await bookCollection.findOne({_id: new ObjectId(id)})
  res.send(result)
})

// get email getting 
app.get('/my-books/:email' ,async (req , res)=>{

  const {email} = req.params
  const result= await bookCollection.find({userEmail:email}).toArray()
  res.send(result)
  
})

// delete button 
app.delete('/my-books/:id' , async (req , res)=>{
  const {id}=req.params
  const result =await bookCollection.deleteOne({_id:new ObjectId(id)})
  res.send(result)
})


app.get('/', (req, res) => {
  res.send('server is running....')
})

app.listen(port, () => {
  console.log(`server is runnig at = ${port}`)
})