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

    it('allows the planned peer while locking a published version for tests', function () {
        assert.equal(manifest.peerDependencies['simple-oracledb'], '^2 || ^3 || ^4');
        assert.equal(manifest.engines.node, '>=20');
        assert.equal(lockfile.packages['node_modules/simple-oracledb'].version, '3.0.0');
    });

    it('publishes only runtime files and has no postpublish hook', function () {
        assert.deepEqual(manifest.files, ['index.js', 'lib/']);
        assert.notProperty(manifest.scripts, 'postpublish');
        assert.equal(manifest.scripts.prepublishOnly, 'npm test');
    });
});
