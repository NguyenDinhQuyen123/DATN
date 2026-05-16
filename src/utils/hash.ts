export const fakeHash = (password: string) => {
  return "hashed_" + password;
};

export const fakeCompare = (password: string, hash: string) => {
  return hash === fakeHash(password);
};