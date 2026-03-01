export const mockBcryptHash = jest.fn();
export const mockBcrypCompare = jest.fn();

jest.mock('bcrypt', () => ({
  hash: mockBcryptHash,
  compare: mockBcrypCompare,
}));

export const mockJwtService: any = {
  sign: jest.fn(),
  verify: jest.fn(),
  // Add other methods as needed
};
