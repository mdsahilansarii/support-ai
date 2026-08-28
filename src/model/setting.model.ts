import mongoose , { model, Schema } from "mongoose";

interface ISettings{
    ownerId:string
    bussinessName:string
    supportEmail:string
    knowledge:string
}

const settingSchema= new Schema<ISettings>({
    ownerId:{
        type:String,
        required:true,
        unique:true
    },
         bussinessName:{
        type:String,
        // required:true
    },
     supportEmail:{
        type:String,
        // required:true
    },
     knowledge:{
        type:String,
        // required:true
    },


},{timestamps:true})

const Settings=mongoose.models.Settings || model("Settings",settingSchema)
export default Settings 