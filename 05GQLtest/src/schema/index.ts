export const typeDefs = `#graphql

    type Car {
        _id: ID!,
        model: String!,
        brand: String!,
        year: Int!,
        color: String!,
        price: Float!
    }

    input CarInput {
        model: String!,
        brand: String!,
        year: Int!,
        color: String!,
        price: Float!
    }

    input CarChangeInput {
        model: String,
        brand: String,
        year: Int,
        color: String,
        price: Float
    }

    type Dealer {
        _id: ID!,
        name: String!,
        location: String!,
        cars: [Car!]!
    }

    input DealerInput {
        name: String!,
        location: String!
    }

    input DealerChangeInput {
        name: String,
        location: String
    }

    type Query {
        cars: [Car!]!
        car(id: ID!): Car
        dealers: [Dealer!]!
        dealer(id: ID!): Dealer
    }

    type Mutation {
        createCar(input: CarInput!): Car!
        changeCar(id: ID!, input: CarChangeInput!): Car
        createDealer(input: DealerInput!): Dealer!
        changeDealer(id: ID!, input: DealerChangeInput!): Dealer
        addCarToDealer(dealerId: ID!, carId: ID!): Dealer
        deleteCarFromDealer(dealerId: ID!, carId: ID!): Dealer
        deleteDealer(id: ID!): Dealer
    }

`