import mongoose from 'mongoose'

const counterSchema =  new mongoose.Schema({
 currentCount : {
   type: Number,
 },
 name: {
  type: String,
  unique: true,
  required: true
 }
},
{
  timestamps : true
})

const Counter =  mongoose.models.Counter || mongoose.model("Counter", counterSchema)
export default Counter;