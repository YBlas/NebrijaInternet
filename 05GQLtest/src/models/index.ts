import type { ObjectId } from "mongodb";




export type CarT = {
    _id?: ObjectId,
    model: string,
    brand: string,
    year: number,
    color: string,
    price: number
}


export type CarPatch = {
    model?: string,
    brand?: string,
    year?: number,
    color?: string,
    price?: number
}

export type DealerT = {
    _id?: ObjectId,
    name: string,
    location: string,
    cars: CarT[] | ObjectId[] | string[]
}

export type DealerPatch = {
    name?: string,
    location?: string
}

export type DealerInput = {
    name: string,
    location: string
}