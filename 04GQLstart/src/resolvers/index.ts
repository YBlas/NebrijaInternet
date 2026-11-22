import { getActoresCollection, getPeliculasCollection } from "../config/db";
import { ObjectId } from "mongodb";
import type { CastT, FilmPatchT, FilmT } from "../models/types";


const checkActoresExistentes = async (actoresIds: ObjectId[]) => {
    const collectionActores = getActoresCollection();
    const actoresExistentes = await collectionActores.find({ _id: { $in: actoresIds } }).toArray();
    if (actoresExistentes.length !== actoresIds.length) {
        throw new Error("Algunos actores no existen");
    }
}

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
        },
        actores: async () => {
            const collection = getActoresCollection();
            return await collection.find().toArray();
        },
        actor: (_: unknown, args: { id: string}) => {
            const id = new ObjectId(args.id);
            const collection = getActoresCollection();
            return collection.findOne({ _id: id });
        }
    },
    Mutation:{
        crearPelicula: async (_:unknown, args: { input : FilmT }) => {
            const collection = getPeliculasCollection();

            const nuevaPeli:FilmT = {
                ...args.input,
                cast: args.input.cast.map(idActor => new ObjectId(idActor as string))
            }

            await checkActoresExistentes(nuevaPeli.cast.map(idActor => new ObjectId(idActor as string)));

            const insertada = await collection.insertOne(nuevaPeli);

            const nuevaPeliConId = await collection.findOne({
                _id: insertada.insertedId
            });

            return nuevaPeliConId;
        },
        cambiarPelicula: async (_:unknown, args: { id: string, input: FilmPatchT}) => {
            const collection = getPeliculasCollection();
            const id = new ObjectId(args.id);
            if(args.input.cast) {
                await checkActoresExistentes(args.input.cast.map(idActor => new ObjectId(idActor as string)));
            }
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
        },
        crearActor: async (_:unknown, args: { input: CastT }) => {
            const collection = getActoresCollection();
            const nuevoActor: CastT = args.input;
            const insertado = await collection.insertOne(nuevoActor);
            const actorConId = await collection.findOne({ _id: insertado.insertedId });
            return actorConId;
        },
        actualizarActor: async (_:unknown, args: { id: string, input: CastT }) => {
            const collection = getActoresCollection();
            const id = new ObjectId(args.id);
            return collection.findOneAndUpdate(
                { _id: id },
                { $set: args.input },
                { returnDocument: "after" }
            );
        },
        eliminarActor: async (_:unknown, args: { id: string }) => {
            const collection = getActoresCollection();
            const id = new ObjectId(args.id);
            return collection.findOneAndDelete({ _id: id });
        }
    },
    Pelicula: {
        cast: async (parent: FilmT) => {
            const collectionActores = getActoresCollection();
            const actores = await collectionActores.find({ _id: { $in: parent.cast as ObjectId[] } }).toArray();
            return actores;
        }
    }
};