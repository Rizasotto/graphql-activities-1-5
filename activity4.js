const jwt = require('jsonwebtoken');

const SECRET_KEY = "my-ultimate-secret";

// 1. User successfully logs in. We generate a token containing their data.
const payload = { 
  userId: 42, 
  name: "riza", 
  role: "superadmin" 
};

// Sign creates the encoded token string
const token = jwt.sign(payload, SECRET_KEY);
console.log("🎟️ Generated Token:\n" + token + "\n");

// 2. Later, the user sends this token in their GraphQL Header
try {
  // We verify the token using the SAME secret key
  const decoded = jwt.verify(token, SECRET_KEY); // <-- Try changing this secret!
  
  console.log("✅ Token Verified successfully!");
  console.log("Extracted Data:", decoded);
  
} catch (err) {
  // If the token is fake, expired, or the secret is wrong, it throws an error.
  console.error("❌ JWT Error:", err.message);
}