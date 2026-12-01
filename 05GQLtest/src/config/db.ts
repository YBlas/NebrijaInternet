import { Collection, MongoClient } from "mongodb";
import type { CarT, DealerT } from "../models/index.js";


const client = new MongoClient("mongodb+srv://kinoton:patata@mongomake.3ta2r.mongodb.net/");


let carsCollection: Collection<CarT>;
let dealersCollection: Collection<DealerT>;

export const connectDB = async () => {
        await client.connect();

        const db = client.db("Vicio");

        carsCollection = db.collection<CarT>("cars");
        dealersCollection = db.collection<DealerT>("dealers");

        console.log("Conectado al Mondongo")
};

export const getCarsCollection = () => {
    return carsCollection
}

export const getDealersCollection = () => {
    return dealersCollection
}