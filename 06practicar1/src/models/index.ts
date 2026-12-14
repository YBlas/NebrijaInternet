import type { ObjectId } from "mongodb";




export type ClothingT = {
    _id?: ObjectId;
    name: string;
    size: string;
    color: string;
    price: number;
}


export type StoreT = {
    _id?: ObjectId;
    name: string;
    location: string;
    clothing: ClothingT[] | ObjectId[] | string[];
}

export type ClothingPatchT = {
    name?: string;
    size?: string;
    color?: string;
    price?: number;
}

export type StorePatchT = {
    name?: string;
    location?: string;
}

export type StoreInput = {
    name: string;
    location: string;
}