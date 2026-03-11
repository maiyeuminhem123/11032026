let mongoose = require('mongoose');
let userSchema = mongoose.Schema(
    {
        username: {
            type: String,
            unique: true,
            required: [true, "username khong duoc rong"]
        },
        password: {
            type: String,
            required: [true, "password khong duoc rong"]
        },
        email: {
            type: String,
            required: [true, "email khong duoc rong"],
            unique: true
        },
        fullName: {
            type: String,
            default: ""
        },
        avatarUrl: {
            type: String,
            default: "https://i.sstatic.net/l6OHf.png"
        },
        status: {
            type: Boolean,
            default: false
        },
        role: {
            type: mongoose.Types.ObjectId,
            ref: 'role'
        },
        loginCount: {
            type: Number,
            default: 0,
            min: 0
        },
        isDeleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

module.exports = new mongoose.model('user', userSchema)
