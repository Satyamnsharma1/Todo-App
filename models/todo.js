const mongoose = require("mongoose");
const  todoSchema = new mongoose.Schema(
        {
            title:{
                type:String,
                required:true,
                maxlength:50,
            },
            description:{
                type:String,
                required:true,
                maxlenghth:60,
            },
            createdAt:{
                type:Date,
                required:true,
                default:Date.now(),
            },
            updatedAt: {
                type:Date,
                required:true,
                default:Date.now(),
            }
        }
);

module.exports =mongoose.model("todo",todoSchema);
