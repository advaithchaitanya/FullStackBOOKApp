import express from 'express'
const router=express.Router()
import { Book } from './models/book.model.js'
router.get("/",(req,res)=>{
    
    return res.status(200).send("THis is home url what wrong ppl hey man")
})
router.get("/books",async(req,res)=>{
    try {
        const books=await Book.find({})
        return res.status(200).json({
            count:books.length,
            data:books
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({message:error.message})
        
    }
})
router.get("/books/:id",async(req,res)=>{
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        return res.status(200).json({
            data: book
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({message:error.message})
        
    }
})
router.post('/books',async (req,res)=>{
    if (!req.body.title || !req.body.author || !req.body.publishedYear){
        return res.status(400).send({
            message:"All feilds must be filled",
        })
    }
    const newBook={
        title:req.body.title,
        author:req.body.author,
        publishedYear:req.body.publishedYear
    }
    const book=await Book.create(newBook)
    return res.status(201).send(book)})
router.put('/books/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await Book.findByIdAndUpdate(id, req.body, { new: true });
        if (!result) {
            return res.status(404).json({ message: "Book not Found" });
        }
        return res.status(200).send({ message: "Book updated successfully", book: result });
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message });
    }
});
router.delete('/books/:id',async(req,res)=>{
    const {id}=req.params
    try {
        const result=await Book.findByIdAndDelete(id);
        if (!result){
            return res.status(404).json({message:"no id found"});
        }
        return res.status(200).json({message:"its deleted"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message})
    }
})  
export {router};