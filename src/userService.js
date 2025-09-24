import users from '../data/users.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getUsers = async () => {
  await delay(500);
  // Exclude passwords from the returned user list
  return users.map(({ password, ...user }) => user);
};