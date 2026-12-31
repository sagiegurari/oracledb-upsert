'use strict';

const manifest = require('../../package.json');
const lockfile = require('../../package-lock.json');
let assert;

describe('package configuration', function () {
    before(async function () {
        ({
            assert
        } = await import('chai'));
    });

    it('allows supported peers while locking version 5 for tests', function () {
        assert.equal(manifest.peerDependencies['simple-oracledb'], '^4.0.0 || ^5.0.0');
        assert.equal(manifest.devDependencies['simple-oracledb'], '^5.0.0');
        assert.equal(manifest.engines.node, '>=22');
        assert.equal(lockfile.packages[''].version, manifest.version);
        assert.deepEqual(lockfile.packages[''].devDependencies, manifest.devDependencies);
        assert.deepEqual(lockfile.packages[''].peerDependencies, manifest.peerDependencies);
        assert.deepEqual(lockfile.packages[''].engines, manifest.engines);
        assert.equal(lockfile.packages['node_modules/simple-oracledb'].version, '5.0.0');
    });

    it('publishes only runtime files and has no postpublish hook', function () {
        assert.deepEqual(manifest.files, ['index.js', 'lib/']);
        assert.notProperty(manifest.scripts, 'postpublish');
        assert.equal(manifest.scripts.prepublishOnly, 'npm test');
    });
});
