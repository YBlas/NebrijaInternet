import { Collection, MongoClient } from "mongodb";
import type { ClothingT, StoreT } from "../models/index.js";


const client = new MongoClient("mongodb+srv://kinoton:patata@mongomake.3ta2r.mongodb.net/");


let carsCollection: Collection<ClothingT>;
let dealersCollection: Collection<StoreT>;

export const connectDB = async () => {
        await client.connect();

        const db = client.db("Vicio");

        carsCollection = db.collection<ClothingT>("clothes");
        dealersCollection = db.collection<StoreT>("clothingStores");

        console.log("Conectado al Mondongo")
};

export const getClothesCollection = () => {
    return carsCollection
}

export const getStoresCollection = () => {
    return dealersCollection
}