
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const User = new Schema({
    email: {
       type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    } 
,
    name:{
        type: String,
        required: true
    }

},{
    timestamps: true
});
 

const Todo = new Schema({

    title:{
        type: String,
        required: true
    },

    done:{
        type: Boolean,
        default: false
    },

    userId:{
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true  
    }
});


const UserModel = mongoose.model('user', User);
const TodoModel = mongoose.model('todos', Todo);


module.exports = {
    UserModel,
    TodoModel,
}