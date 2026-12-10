import mongoose from 'mongoose'

const linkSchema = new mongoose.Schema({
  url:{
    type: String,
    required: true
  },
  code:{
    type: String,
    unique:true,
    required:true
  }
},
{
  timestamps : true
}
)

const Link =  mongoose.models.Link || mongoose.model("Link", linkSchema)
export default Link;