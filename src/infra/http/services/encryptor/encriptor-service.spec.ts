import { mockBcryptHash, mockBcrypCompare } from '@/test/jest.setup';
import { BcryptEncryptorService } from './encriptor-service';

describe('BcryptEncryptorService', () => {
  it('should hash', async () => {
    mockBcryptHash.mockResolvedValue('1234-hash');
    const bcryptEncryptorService = new BcryptEncryptorService();

    expect(await bcryptEncryptorService.hash('1234')).toBe('1234-hash');
  });

  it('should compare', async () => {
    mockBcrypCompare.mockImplementation(
      (value, hash) => value === '1234' && hash === '1234-hash',
    );
    const bcryptEncryptorService = new BcryptEncryptorService();

    expect(await bcryptEncryptorService.compare('1234', '1234-hash')).toBe(
      true,
    );
  });
});
