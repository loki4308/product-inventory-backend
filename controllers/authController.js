import { findUserByCredentials } from "../services/authService.js";
import { generateToken } from "../utils/jwt.js";

export const login = async (req, res) => {
    
  const { username, password } = req.body;

  const user = await findUserByCredentials(username, password);

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password"
    });
  }

  const tokenPayload = {
    id: user.id,
    username: user.username,
    role: user.role
  };

  const token = generateToken(tokenPayload);

  console.log(token)

  res.status(200).json({
    message: "Login successful",
    token
  });
};
