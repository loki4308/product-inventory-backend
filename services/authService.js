import db from "../models/index.js";

export const findUserByCredentials = async (username, password) => {
  const user = await db.models.User.findOne({
    where: {
      username,
      password 
    }
  });

  return user;
};
