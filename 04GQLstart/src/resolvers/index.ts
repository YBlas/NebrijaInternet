import { getPeliculasCollection } from "../config/db";
import { ObjectId, type Collection } from "mongodb";
import type { FilmPatchT, FilmT } from "../models/types";

export const resolvers = {
    Query:{
        peliculas: async () => {
            const collection = getPeliculasCollection();

            return await collection.find().toArray();
        },
        pelicula: (_: unknown, args: { id: string}) => {
            const id = new ObjectId(args.id);
            const collection = getPeliculasCollection();
            return collection.findOne({ _id: id });
        },
        peliculasPorDirector: (_:unknown, args: { director: string}) => {
            const { director } = args;
            const collection = getPeliculasCollection();
            return collection.find({ director }).toArray();
        }
    },
    Mutation:{
        crearPelicula: async (_:unknown, args: { input : FilmT }) => {
            const collection = getPeliculasCollection();

            const nuevaPeli:FilmT = args.input;

            const insertada = await collection.insertOne(nuevaPeli);

            const nuevaPeliConId = await collection.findOne({
                _id: insertada.insertedId
            });

            return nuevaPeliConId;
        },
        actualizarPelicula: (_:unknown, args: { id: string, input: FilmT}) => {
            const collection = getPeliculasCollection();
            const id = new ObjectId(args.id);
            return collection.findOneAndReplace({ _id: id }, args.input);
        },
        cambiarPelicula: (_:unknown, args: { id: string, input: FilmPatchT}) => {
            const collection = getPeliculasCollection();
            const id = new ObjectId(args.id);
            return collection.findOneAndUpdate(
                { _id: id },
                { $set: args.input },
                { returnDocument: "after" }
            );
        },
        eliminarPelicula: (_:unknown, args: {id: string}) => {
            const collection = getPeliculasCollection();
            const id = new ObjectId(args.id);
            return collection.findOneAndDelete({ _id: id });
        }
    }
};