export const typeDefs = `#graphql

    type Clothing {
        _id: ID!,
        name: String!,
        size: String!,
        color: String!,
        price: Float!
    }

    input ClothingInput {
        name: String!,
        size: String!,
        color: String!,
        price: Float!
    }

    input ClothingPatch {
        name: String,
        size: String,
        color: String,
        price: Float
    }

    type Store {
        _id: ID!,
        name: String!,
        location: String!,
        clothing: [Clothing]!
    }

    input StoreInput {
        name: String!,
        location: String!
    }

    input StorePatch {
        name: String,
        location: String
    }

    type Query {
        getClothes: [Clothing]!
        getClothingById(id: ID!): Clothing
        getStores: [Store]!
        getStoreById(id: ID!): Store
    }

    type Mutation {
        createClothing(clothingInput: ClothingInput!): Clothing!
        updateClothing(id: ID!, clothingPatch: ClothingPatch!): Clothing
        createStore(storeInput: StoreInput!): Store!
        updateStore(id: ID!, storePatch: StorePatch!): Store
        deleteStore(id: ID!): Boolean!
        addClothingToStore(storeId: ID!, clothingId: ID!): Store
        removeClothingFromStore(storeId: ID!, clothingId: ID!): Store
    }


`