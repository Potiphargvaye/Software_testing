import { add, multiply, divide } from '../../math.js';
 import mathModule from '../../math.js';

import { describe, it } from 'mocha';
 import { expect } from 'chai';

 describe('Math Module Tests with ES Modules', () => {
  it('add function works correctly', () => {
    expect(add(2, 3)).to.equal(5);
    expect(add(-1, 1)).to.equal(0);
  });

  it('Multiply function works correctly', () => {
    expect(multiply(3, 4)).to.equal(12);
    expect(multiply(-2, 3)).to.equal(-6);
  })

  it('Divide function works correctly', () => {
    expect(divide(10, 2)).to.equal(5);
    expect(divide(-6, 3)).to.equal(-2);
  });

  it('Divide function throws error on division by zero', () => {
    expect(() => divide(5, 0)).to.throw('Division by zero');
  });

  it('Default export works correctly', () => {
    expect(mathModule.add(1, 2)).to.equal(3);
    expect(mathModule.multiply(2, 3)).to.equal(6);
    expect(mathModule.divide(8, 4)).to.equal(2);
  });
 })
