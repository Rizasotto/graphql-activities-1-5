const { ApolloServer, gql } = require('apollo-server');

// 1. Define your Schema
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    role: String!
    email: String!
  }

  type Query {
    user(id: ID!): User
    me: User
  }
`;

// 2. Define your Resolvers
const resolvers = {
  Query: {
    user: (parent, args) => {
      // Mock Database
      const users = {
        "1": { id: "1", name: "riza", role: "admin", email: "rizasotto@gmail.com" },
        "2": { id: "2", name: "jing", role: "user", email: "jing@gmail.com" }
      };
      return users[args.id];
    }
  }
};

// 3. Start the Server (Simulated)
const server = new ApolloServer({ typeDefs, resolvers });

// Simulate a client querying our Node.js server
server.executeOperation({ 
  query: `query { user(id: 1) { name role email } }` // Update this to ask for email too!
}).then(res => console.log("GraphQL Output:", res.data));