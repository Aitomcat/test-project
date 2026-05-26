const greet = require('./hello');
test('greet返回正确问候', () => {
  expect(greet('World')).toBe('Hello, World');
});
