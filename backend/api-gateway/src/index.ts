import express from 'express';
import cors from 'cors';
//Ensures that env variables are loaded before everything else!
import 'dotenv/config';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from './graphql/typeDefs.js'
import { resolvers } from './graphql/resolvers.js'

const app = express();
const PORT = Number(process.env.PORT) || 4000;

//Kind of a middleware to register cors to allow the Next.js frontend to access resources from the API Gateway through the browser.
app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
  }));

  //Kind of a middleware to convert the json string body sent by the client to json object.
  app.use(express.json());


  //Health check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
        service: 'api Gateway',
        status: 'healthy'
    });
  });

  //Create Apollo server using the GraphQL schema and resolvers.
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers
  })

  //Start the apollo server
  await apolloServer.start();

  //Connects Apollo to the Express Server, by registering it as the middleware.
  //Gets requested through the Express server.
  app.use('/graphql', expressMiddleware(apolloServer));

  //start the server
  app.listen(PORT, () => {
    console.log(`API Gateway is listening on the port ${PORT}`);
  })








