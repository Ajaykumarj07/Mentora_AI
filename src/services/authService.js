export const login = async (email, password) => {
  // Placeholder for authentication service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ user: { email, uid: '123' } });
    }, 1000);
  });
};

export const register = async (email, password) => {
  // Placeholder for authentication service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ user: { email, uid: '123' } });
    }, 1000);
  });
};

export const logout = async () => {
  // Placeholder for authentication service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};
