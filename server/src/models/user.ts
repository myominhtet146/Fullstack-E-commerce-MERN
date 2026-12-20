import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcrypt'
import crypto from 'crypto'

interface IUser extends Document{
    name : string,
    email : string,
    password : string,
    role : "customer" | "admin",
    avator? : {
        url : string,
        public_alt : string
    },
    resetPasswordToken : string | undefined,
    resetPasswordExpire : Date | undefined,
    matchPassword(enterPassword : string) : Promise<boolean>,
    generatePasswordResetToken() : string,
}
const userSchema = new Schema<IUser>({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ["customer", "admin"],
        default : "customer"
    },
    avator : {
        type : [
            {
                url : String,
                public_alt : String
            }
        ],
    },
    resetPasswordToken : String,
    resetPasswordExpire : Date,
},{
    timestamps : true
}
);

userSchema.pre("save", async function () {
    if(!this.isModified("password")){
        return
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function(enterPassword:string) {
    return await bcrypt.compare(enterPassword, this.password)
};

userSchema.methods.generatePasswordResetToken = function ():string {
    const token = crypto.randomBytes(20).toString("hex");

    this.resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");
    this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

    return token
}

export const User = mongoose.model<IUser>("User", userSchema)