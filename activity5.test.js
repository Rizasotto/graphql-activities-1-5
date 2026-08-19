const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`type Query { getUser(id: ID!): String }`;
const resolvers = {
  Query: {
    getUser: (_, { id }) => {
      const db = { "1": "Alice", "2": "Bob" };
      return db[id];
    }
  }
};

const testServer = new ApolloServer({ typeDefs, resolvers });

// Write your Jest Test
test("Fetches User ID 2 correctly", async () => {
  
  // 1. Run the query against our test server
  const response = await testServer.executeOperation({
    query: `query { getUser(id: 2) }`
  });

  // 2. Make assertions about the data returned
  console.log("Raw Response:", response.data);
  
  // ❌ Fix the bug here: We requested ID 2, so the name should be Bob!
  expect(response.data.getUser).toEqual("Bob"); 
});