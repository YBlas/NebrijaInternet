import { Collection, MongoClient } from "mongodb";
import type { FilmT } from "../models/types"
import type { CastT } from "../models/types"


const client = new MongoClient("mongodb+srv://kinoton:patata@mongomake.3ta2r.mongodb.net/");


let peliculasCollection: Collection<FilmT>;
let actoresCollection: Collection<CastT>;

export const connectDB = async () => {
    await client.connect();

    const db = client.db("Vicio");

    peliculasCollection = db.collection<FilmT>("cine");
    
    actoresCollection = db.collection<CastT>("actores");

    console.log("Conectado al Mondongo")
};

export const getPeliculasCollection = () => {
    return peliculasCollection
}

export const getActoresCollection = () => {
    return actoresCollection
}