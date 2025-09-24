let userProfiles={
    userName:String,
    lastname:String,
    isAdmin:Boolean,
    password:String,
    email:String,
    timeStamp:Date,
    badges:[Mongodb],
    incorrectQues:[MongoId]
}
let question={
    ques:String,
    ans:String,//(case insensitive Chk)
    category:String,
    genre:String,
    incorrctResponse:[String],
    correctAnswer:String,
    difficulty:String,
    timeStamp:Date,
    points:Number,//?
    IsActive:Boolean//?
}

let game={    
    _id:String,
    user:MongoId,
    category:String,
    score:Number,   
    completed:Boolean,
    createdAt:Date 
}

let playerMode={
    mode:[Single,multi],

}
