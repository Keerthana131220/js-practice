// LESSON 12 - file 2 of 3: users.mjs
// Test data in its own file (very common in Playwright projects).

// Named export
export const validUser = { username: 'standard_user', password: 'secret_sauce' };
export const lockedUser = { username: 'locked_out_user', password: 'secret_sauce' };

// DEFAULT export: the ONE main thing this file gives. Only one per file.
export default function makeUser(username, password = 'secret_sauce') {
  return { username, password };
}
