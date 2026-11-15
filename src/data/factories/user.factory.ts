import { faker } from '@faker-js/faker';

export type FakeUser = { email: string; password: string; fullName: string };

export function createFakeUser(overrides: Partial<FakeUser> = {}): FakeUser {
  return {
    fullName: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    password: faker.internet.password({ length: 12 }),
    ...overrides,
  };
}