const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`
  type Query {
    secureData: String!
  }
`;

const resolvers = {
  Query: {
    secureData: (parent, args, context) => {
      // Access the user from Context
      if (!context.user) {
        throw new Error("Authentication Failed! You must be logged in.");
      }
      return `Welcome, ${context.user.name}. Here is the secret data!`;
    }
  }
};

// The Context function runs before resolvers. It checks the token.
const context = () => {
  const token = "Bearer wrong-token";
  
  if (token === "Bearer secret-token") {
    return { user: { id: 99, name: "AdminUser" } }; // Logged in
  }
  return { user: null }; // Not logged in
};

const server = new ApolloServer({ typeDefs, resolvers, context });

// Simulate an incoming HTTP Request
const mockRequest = {
  headers: { authorization: "Bearer wrong-token" } // <-- Change this!
};

server.executeOperation({ 
  query: `query { secureData }`,
}).then(res => {
  if (res.errors) console.error("GraphQL Error:", res.errors[0].message);
  else console.log("Success:", res.data);
});