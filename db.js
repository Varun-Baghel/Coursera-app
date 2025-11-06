 const mongoose= require("mongoose");
 //const { createRef } = require("react");
 const Schema = mongoose.Schema;
 const ObjectId = mongoose.Types.ObjectId;


 //mongoose.connect();

 const userSchema = new Schema({
    email: {type: String, unique: true},
    firstname: String,
    lastname: String,
    password: String,
 })


 const adminSchema = new Schema({
    email: {type: String, unique: true},
    password: String,
    firsname: String,
    lastname: String,
 })

 const courseSchema = new Schema({
     tittle: String,
     discription: String,
     createrid: ObjectId,
     price: String,
     image: String
 })
 

const purchaseSchema = new Schema({
    userid: ObjectId,
    courseid : ObjectId
})

const userModel = mongoose.model("user", userSchema);
const adminModel = mongoose.model("admin", adminSchema);
const courseModel  = mongoose.model("course", courseSchema);
const purchaseModel = mongoose.model("purchase", purchaseschema);

module.exports = {
  userModel,
  adminModel,
  courseModel,
  purchaseModel
};
  



  