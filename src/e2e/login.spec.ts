import { createFakeUser } from '@data/factories/user.factory';

const user = createFakeUser({ email: `qa.playwright.${Date.now()}@example.com` });                          // tất cả đều random
const admin = createFakeUser({ fullName: 'Test Admin' }); // cố định tên, email và password vẫn random