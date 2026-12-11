import express from 'express';
import cors from 'cors'
const app = express();
import {sequelize} from './db.js'
import typeDefs from './schema.js'
import { ApolloServer } from "@apollo/server";
import resolvers from './resolvers.js'
import { expressMiddleware } from "@as-integrations/express5";

app.use(cors())
const server = new ApolloServer({
    typeDefs,
    resolvers
});


async function startServer() {

    try {

        await sequelize.authenticate();

        console.log("MySQL connected successfully");

        await server.start();

        app.use(
            "/graphql",
            express.json(),
            expressMiddleware(server)
        );

        app.listen(5000, () => {
            console.log("Server running on port 5000");
            console.log("GraphQL: http://localhost:5000/graphql");
        });

    } catch (error) {

        console.error("Server error:", error);

    }

}

startServer();

await sequelize.sync({ alter: true }).then(()=>{
    console.log('Database synced successfully');

}).catch((err)=>{
    console.log('Error syncing database:', err);
})





