import { ApolloServer } from "@apollo/server";
import { typeDefs } from "./schema/index.js";
import { resolvers } from "./resolvers/index.js";
import { connectDB } from "./config/db.js";
import { startStandaloneServer } from "@apollo/server/standalone";






const server = new ApolloServer({
    typeDefs,
    resolvers
});

const startServer = async () => {

    await connectDB();

    const { url } = await startStandaloneServer(server,{
        listen: {port: 4000}
    });

    console.log(`Servidor furulando en ${url}`);

}

startServer();