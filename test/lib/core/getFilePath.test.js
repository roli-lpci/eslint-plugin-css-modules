/* eslint-env mocha */

import path from 'path';
import { expect } from 'chai';

import { getFilePath } from '../../../lib/core';

const filename = path.resolve('src', 'app.js');
const expected = path.resolve('src', 'app.css');

describe('getFilePath()', function () {
  it('resolves relative imports with only the ESLint 10 filename property', function () {
    const context = { settings: {}, filename };
    expect(getFilePath(context, './app.css')).to.equal(expected);
  });

  it('falls back to getFilename on older ESLint versions', function () {
    const context = { settings: {}, getFilename: () => filename };
    expect(getFilePath(context, './app.css')).to.equal(expected);
  });
});
