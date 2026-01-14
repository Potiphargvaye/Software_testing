describe('Environment setup', () => {
  test('Nodejs is working', () => {
    expect(typeof process.version).toBe('string');
  });

  test('Basic math operations', () => {
    expect(2 + 2).toBe(4);
  });

  test('ES Modules are working', () => {
    const testFunction = () => 'ES Modules';
    expect(testFunction()).toBe('ES Modules');
  })
});