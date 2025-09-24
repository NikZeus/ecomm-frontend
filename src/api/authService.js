import users from '../data/users.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const login = async (email, password) => {
    await delay(1000);
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // In a real app, you'd return a token (JWT)
        // For now, we'll return the user object, excluding the password
        const { password, ...userToReturn } = user;
        return userToReturn;
    } else {
        throw new Error('Invalid email or password');
    }
};

export const logout = async () => {
    await delay(500);
    console.log('User logged out');
};