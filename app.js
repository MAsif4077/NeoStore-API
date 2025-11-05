import express from "express";
import { graphqlHTTP } from "express-graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { userTypeDefs } from "./schema/userSchema.js";
import { userResolvers } from "./resolvers/userResolver.js";

const app = express();

const schema = makeExecutableSchema({
  typeDefs: userTypeDefs,
  resolvers: userResolvers,
});

app.use(express.json());

app.use(
  "/graphql",
  graphqlHTTP((req) => ({
    schema,
    graphiql: true,
    context: { headers: req.headers },
  }))
);

export default app;
