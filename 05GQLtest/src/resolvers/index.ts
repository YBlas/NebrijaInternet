import { ObjectId } from "mongodb";
import { getCarsCollection, getDealersCollection } from "../config/db.js";
import type { CarPatch, CarT, DealerInput, DealerPatch, DealerT } from "../models/index.js";


const checkCarExists = async (carId: string) => {
    const carsCollection = getCarsCollection();
    const car = await carsCollection.findOne({ _id: new ObjectId(carId) });
    return car !== null;
};

const checkDealerExists = async (dealerId: string) => {
    const dealersCollection = getDealersCollection();
    const dealer = await dealersCollection.findOne({ _id: new ObjectId(dealerId) });
    return dealer !== null;
};


export const resolvers = {
    Query: {
        cars: async () => {
            const carsCollection = getCarsCollection();
            const cars = await carsCollection.find().toArray();
            return cars;
        },
        car: async (_: unknown, { id }: { id: string }) => {
            const carsCollection = getCarsCollection();
            const car = await carsCollection.findOne({ _id: new ObjectId(id) });
            return car;
        },
        dealers: async () => {
            const dealersCollection = getDealersCollection();
            const dealers = await dealersCollection.find().toArray();
            return dealers;
        },
        dealer: async (_: unknown, { id }: { id: string }) => {
            const dealersCollection = getDealersCollection();
            const dealer = await dealersCollection.findOne({ _id: new ObjectId(id) });
            return dealer;
        }
    },
    Mutation: {
        createCar: async (_: unknown, args: { input: CarT}) => {
            const carsCollection = getCarsCollection();
            const result = await carsCollection.insertOne(args.input);
            return { _id: result.insertedId, ...args.input };
        },
        changeCar: async (_: unknown, args: { id: string, input: CarPatch }) => {
            const carsCollection = getCarsCollection();
            const result = await carsCollection.findOneAndUpdate(
                { _id: new ObjectId(args.id) },
                { $set: args.input },
                { returnDocument: "after" }
            );
            return result;
        },
        createDealer: async (_: unknown, args: { input: DealerInput }) => {
            const dealersCollection = getDealersCollection();
            const result = await dealersCollection.insertOne({ ...args.input, cars: [] });
            return { _id: result.insertedId, ...args.input, cars: [] };    
        },
        changeDealer: async (_: unknown, args: { id: string, input: DealerPatch }) => {
            const dealersCollection = getDealersCollection();
            const result = await dealersCollection.findOneAndUpdate(
                { _id: new ObjectId(args.id) },
                { $set: args.input },
                { returnDocument: "after" }
            );
            return result;
        },
        addCarToDealer: async (_: unknown, args: { dealerId: string, carId: string }) => {
            const dealersCollection = getDealersCollection();

            const dealerExists = await checkDealerExists(args.dealerId);
            const carExists = await checkCarExists(args.carId);

            if (!dealerExists || !carExists) {
                throw new Error("Dealer or Car not found");
            }

            const dealer = await dealersCollection.findOne({ _id: new ObjectId(args.dealerId) });
            if (dealer && (dealer.cars as ObjectId[]).includes(new ObjectId(args.carId))) {
                throw new Error("Car already added to this dealer");
            }

            const result = await dealersCollection.findOneAndUpdate(
                { _id: new ObjectId(args.dealerId) },
                { $set: { cars: [...(dealer?.cars as ObjectId[]), new ObjectId(args.carId)] } },
                { returnDocument: "after" }
            );
            return result;
        },
        deleteCarFromDealer: async (_: unknown, args: { dealerId: string, carId: string }) => {
            const dealersCollection = getDealersCollection();

            const dealerExists = await checkDealerExists(args.dealerId);
            const carExists = await checkCarExists(args.carId);
            
            if (!dealerExists || !carExists) {
                throw new Error("Dealer or Car not found");
            }

            const dealer = await dealersCollection.findOne({ _id: new ObjectId(args.dealerId) });
            const findCar = dealer?.cars.find(car => (car as ObjectId).equals(new ObjectId(args.carId)));
            if (!findCar) {
                throw new Error("Car not found in this dealer");
            }

            const filterCars = dealer?.cars.filter(car => !(car as ObjectId).equals(new ObjectId(args.carId)));

            const result = await dealersCollection.findOneAndUpdate(
                { _id: new ObjectId(args.dealerId) },
                { $set: { cars: (filterCars as ObjectId[]) } },
                { returnDocument: "after" }
            );
            return result;
        },
        deleteDealer: async (_: unknown, args: { id: string }) => {
            const dealersCollection = getDealersCollection();
            const result = await dealersCollection.findOneAndDelete({ _id: new ObjectId(args.id) });
            return result;
        }
    },
    Dealer: {
        cars: async (parent: DealerT) => {
            const carsCollection = getCarsCollection();
            const carIds = parent.cars as ObjectId[];
            const cars = await carsCollection.find({ _id: { $in: carIds } }).toArray();
            return cars;
        }
    }
}