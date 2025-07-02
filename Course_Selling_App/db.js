const e = require("express");
const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://Ren:Riyan%409822@namastenode.xcitv.mongodb.net/coursera-app");



const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true

    },
    password:{
        type: String,
        required: true

    },
   firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
   
   },{
    timestamps: true
   }
);

const adminSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true

    },
    password:{
        type: String,
        required: true

    },
   firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
   
   },{
    timestamps: true
   }

);


const courseSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    imageUrl:{
        type: String,

    },
    creatorId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        required: true
    },

});

 
const purchaseSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    courseId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    
}); 




const UserModel = mongoose.model("User", userSchema);
const AdminModel = mongoose.model("Admin", adminSchema);
const CourseModel = mongoose.model("Course", courseSchema);
const PurchaseModel = mongoose.model("Purchase", purchaseSchema);


module.exports = {
    UserModel,
    AdminModel,
    CourseModel,
    PurchaseModel
};