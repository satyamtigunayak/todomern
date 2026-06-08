import todoschema from "../model/todoschema.js";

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