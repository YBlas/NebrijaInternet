import { ObjectId } from "mongodb";
import { getClothesCollection, getStoresCollection } from "../config/db.js";
import type { ClothingPatchT, ClothingT, StoreInput, StorePatchT, StoreT } from "../models/index.js";



const checkClothingExists = async (clothingId: string) => {
    const clothesCollection = getClothesCollection();
    const clothing = await clothesCollection.findOne({ _id: new ObjectId(clothingId) });
    return clothing !== null;
};

const checkStoreExists = async (storeId: string) => {
    const storesCollection = getStoresCollection();
    const store = await storesCollection.findOne({ _id: new ObjectId(storeId) });
    return store !== null;
}

export const resolvers = {
    Query: {
        getClothes: async () => {
            const clothesCollection = getClothesCollection();
            return await clothesCollection.find().toArray();
        },
        getClothingById: async (_: unknown, { id }: { id: string }) => {
            const clothesCollection = getClothesCollection();
            return await clothesCollection.findOne({ _id: new ObjectId(id) });
        },
        getStores: async () => {
            const storesCollection = getStoresCollection();
            return await storesCollection.find().toArray();
        },
        getStoreById: async (_: unknown, { id }: { id: string }) => {
            const storesCollection = getStoresCollection();
            return await storesCollection.findOne({ _id: new ObjectId(id) });
        }
    },
    Mutation: {
        createClothing: async (_: unknown, { clothingInput }: { clothingInput: ClothingT }) => {
            const clothesCollection = getClothesCollection();
            const result = await clothesCollection.insertOne(clothingInput);
            return { _id: result.insertedId, ...clothingInput };
        },
        updateClothing: async (_: unknown, { id, clothingPatch }: { id: string, clothingPatch: ClothingPatchT }) => {
            const clothesCollection = getClothesCollection();
            return await clothesCollection.findOneAndUpdate({ _id: new ObjectId(id) }, { $set: clothingPatch }, { returnDocument: "after" });
        },
        createStore: async (_: unknown, { storeInput }: { storeInput: StoreInput }) => {
            const storesCollection = getStoresCollection();
            const result = await storesCollection.insertOne({ ...storeInput, clothing: [] });
            return { _id: result.insertedId, ...storeInput, clothing: [] };
        },
        updateStore: async (_: unknown, { id, storePatch }: { id: string, storePatch: StorePatchT }) => {
            const storesCollection = getStoresCollection();
            return await storesCollection.findOneAndUpdate({ _id: new ObjectId(id) }, { $set: storePatch }, { returnDocument: "after" });
        },
        deleteStore: async (_: unknown, { id }: { id: string }) => {
            const storesCollection = getStoresCollection();
            const result = await storesCollection.deleteOne({ _id: new ObjectId(id) });
            return result.deletedCount === 1;
        },
        addClothingToStore: async (_: unknown, { storeId, clothingId }: { storeId: string, clothingId: string }) => {
            if (!await checkClothingExists(clothingId)) {
                throw new Error("Clothing item does not exist");
            }
            if (!await checkStoreExists(storeId)) {
                throw new Error("Store does not exist");
            }
            const storesCollection = getStoresCollection();

            const store = await storesCollection.findOne({ _id: new ObjectId(storeId) });
            if (store && (store.clothing as ObjectId[]).includes(new ObjectId(clothingId))) {
                throw new Error("Clothing item already exists in the store");
            }

            return await storesCollection.findOneAndUpdate(
                { _id: new ObjectId(storeId) },
                { $set: { clothing: [...(store?.clothing as ObjectId[]), new ObjectId(clothingId)] } },
                { returnDocument: "after" }
            )
        },
        removeClothingFromStore: async (_: unknown, { storeId, clothingId }: { storeId: string, clothingId: string }) => {
            if (!await checkClothingExists(clothingId)) {
                throw new Error("Clothing item does not exist");
            }
            if (!await checkStoreExists(storeId)) {
                throw new Error("Store does not exist");
            }
            const storesCollection = getStoresCollection();

            const store = await storesCollection.findOne({ _id: new ObjectId(storeId) });
            if (store && !(store.clothing as ObjectId[]).map(id => id.toString()).includes(clothingId)) {
                throw new Error("Clothing item does not exist in the store");
            }

            return await storesCollection.findOneAndUpdate(
                { _id: new ObjectId(storeId) },
                { $set: { clothing: (store?.clothing as ObjectId[]).filter(id => !id.equals(new ObjectId(clothingId))) } },
                { returnDocument: "after" }
            )
        }
    },
    Store: {
        clothing: async (parent: StoreT) => {
            const clothesCollection = getClothesCollection();
            const clothingIds = parent.clothing as ObjectId[];
            return await clothesCollection.find({ _id: { $in: clothingIds } }).toArray();
        }
    }
}