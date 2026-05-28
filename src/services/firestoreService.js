export const getUserData = async (uid) => {
  // Placeholder for firestore service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: 'User', role: 'Student' });
    }, 500);
  });
};

export const saveUserData = async (uid, data) => {
  // Placeholder for firestore service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
};
