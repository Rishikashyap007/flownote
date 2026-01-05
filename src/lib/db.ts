import mongoose from "mongoose";

type connectionObject = {
    isConnected?: number
}

const connection: connectionObject = {}

const dbConnect = async () => {
    if (connection.isConnected) {
        console.log("MongoDb Already connected");
        return
    }

    try {
        const dbConnection = await mongoose.connect(process.env.DB_URL!)
        connection.isConnected = dbConnection.connections[0].readyState
        console.log("Db Connected Successfully");
        
    } catch (error) {
        console.log("Error while connecting DB",error)
       process.exit(1)
    }
}

export default dbConnect;