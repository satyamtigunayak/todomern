import todoschema from "../model/todoschema.js";
import mongoose from "mongoose";

// create todo post api

export const createtodo=async (req,res) => {
    try{
        const{title,description}=req.body;

        //validation

        if(!title || title.trim()===""){
            return res.status(400).json({
                success:false,
                message:"title is required"
            })
        }
        const todo= await todoschema.create({
            title,
            description
        })

        return res.status(201).json({
            success:true,
            message:"todo create successfully",
            todo
        })
    }
    catch(error){
       return res.status(500).json({
        success:false,
        message:"internal server Error",
        error: error.message
       })
    }
}

// Gettodo get api 

export const gettodo=async(req,res)=>{
    try{
           //Query param
        const {search,sort,page=1,limit=10}=req.query;

        //base query
        let query={}

        //search by title
        if(search) {
            query.title={ $regex: search,$options:"i"}
        }

        //sorting
        let sortoption={}
        if(sort==="asc")sortoption.createdAt=1;
        else sortoption.createdAt=-1;  //-1 decsending order default

        //pagination
         const skip=(page-1)*limit;

         const todos= await todoschema.find(query).
         sort(sortoption).
         skip(skip).
         limit(parseInt(limit));

         const totaltodos=await todoschema.countDocuments(query)

         return res.status(200).json({
            success:true,
            message:"todo found successfully",
            total:totaltodos,
            page:Number(page),
            limtit:Number(limit),
            data:todos
         })


    }
    catch(error){

        return res.status(500).json({
            success:false,
            message:"internal server error",
            erorr:error.message
        })

    }

}


export const getbyid=async (req,res) => {
     try{
        const {id}=req.params;

        //validate id based on mongoose 
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(501).json({
                success:false,
                message:"invalid Id"
            })
        }

        const todo= await todoschema.findById(id)

        // if todo not found

        if(!todo){
            return res.status(501).json({
                success:false,
                message:"todo not found"
            })
        }

        // todo find

        if(todo){
               return res.status(501).json({
                success:true,
                message:"todo  found",
                data:todo
            })
        }
     }
     catch(error){
         
    return res.status(500).json({
            success:false,
            message:"internal server error",
            erorr:error.message
        })
     }
}

//put api for todo
export const updateid= async (req,res) => {
    try{

        const{id}=req.params;
        const{title,description}=req.body
         
        //validate the original id
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(501).json({
                success:false,
                message:"invalid Id",
            })
        }

        //validate the title
        if(!title || title.trim()===""){
             return res.status(501).json({
                success:false,
                message:"invalid Title",
            })
        }

        //update   the todo

        const todo= await todoschema.findByIdAndUpdate(id,
            {title,description},{new:true,runValidators:true}
        ) // return the valid document

        return res.status(200).json({
            success:true,
            message:"your id successfully updated",
            data:todo
        })

    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"not updated",
            error:error.message
        })
    }
}

// Patch api for todo

export const patchtodo=async (req,res) => {
     try{
        const {id}=req.params

        // validated the mongoose 
        if(!mongoose.Types.ObjectId.isValid(id)){
           return res.status(404).json({
                success:false,
                message:"id is not available"
            })
        }
        //find todo by id 
        const todo= await todoschema.findByIdAndUpdate(id,
            { $set:req.body},
        {returnDocument:"after"})
        

        //  todo validation
        if(!todo){
           return res.status(404).json({
            success:false,
            message:"Todo not find"
           })
        }

        return res.status(201).json({
            success:true,
            message:"successfully completed",
            data:todo
        })

        
     }
     catch(error){
       res.status(404).json({
        success:false,
        message:"field not edited",
        error:error.message
       })
     }
}