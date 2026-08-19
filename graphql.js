const query = `
  query {
    character(id: 1) {
      name
      status
      species
      gender
      
    }
  }
`;

async function fetchGraphQL() {
  console.log("Sending query to Rick & Morty API...");
  const response = await fetch('https://rickandmortyapi.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: query })
  });
  
  const result = await response.json();
  console.log("Response:", result.data);
}

fetchGraphQL();
