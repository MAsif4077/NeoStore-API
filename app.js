import express from "express";
import { graphqlHTTP } from "express-graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { userTypeDefs } from "./schema/userSchema.js";
import { userResolvers } from "./resolvers/userResolver.js";
import { categoryTypeDefs } from "./schema/categorySchema.js";
import { categoryResolvers } from "./resolvers/categoryResolver.js";

const app = express();
const typeDefs = [userTypeDefs, categoryTypeDefs];
const resolvers = [userResolvers, categoryResolvers];
const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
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
