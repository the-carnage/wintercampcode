import "dotenv/config"
import express from "express"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()
const app = express()
app.use(express.json())



app.post("/create", async (req, res) => {
  const { title, content } = req.body
  console.log("request recieved")
  if (
    !title ||
    !content ||
    !title.toString().trim() ||
    !content.toString().trim()
  ) {
    return res.status(400).json({ 'message': "title and content are required" })
  }

  try {
    const created = await prisma.ticket.create({
      data: { title, 
            content },
    })

    return res.status(201).json(created)

  } catch (err) {
    console.log(err)
    return res.status(500).json({ 'message': "failed to create ticket" })
  }
})




app.get("/list", async (req, res) => {
  try {
    const tickets = await prisma.ticket.findMany()

    return res.status(200).json(tickets)

  } catch (err) {
    console.log(err)
    return res.status(500).json({ 'message': "failed to fetch tickets" })
  }
})



app.get("/view/:id", async (req, res) => {
  const id = req.params.id

  if (!id || !Number(id) ){
    return res.status(400).json({"message" : "Invalid id or id not provided"})
  }

  try {
    const ticket = await prisma.ticket.find({
        where :{
            id : id
        }
    })

    return res.status(200).json({"ticket":ticket})


  }catch(err){
    console.log(err)
    return res.status(500).json({'message' : "Failed to fetch ticket"})
  }
    
})


app.get("/delete/:id", async (req, res) => {
  const id = req.params.id;

  if (!id || !Number(id)) {
    return res.status(400).json({ message: "Invalid id or id not provided" });
  }

  try {
    const ticket = await prisma.ticket.delete({
      where: {
        id: id,
      },
    });

    return res.status(200).json({ "message": ticket });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Failed to delete ticket" });
  }
});

app.post('update/:id',async(req,res)=>{
    const id = req.params.id;
    const content = req.body

    if (!id || !Number(id) || !content ) {
      return res.status(400).json({ message: "Invalid id or content" });
    }

    try {
        const update = await prisma.ticket.update({
            where : {
                id : id
            },
            data :{
                content
            }

        })

    }catch(err){

    }
})



app.listen(3000, () =>
  console.log(`Server running on port 3000`)
)

