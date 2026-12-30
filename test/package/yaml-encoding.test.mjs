import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {decodeYaml} from '../../scripts/yaml-encoding.mjs';

test('YAML 发布检查保留中文，拒绝原始 BOM、损坏 UTF-8 和 UTF-16', () => {
    const content = '# 宿主挂载补丁\n- insert: []\n';
    assert.equal(decodeYaml(Buffer.from(content), 'fixture.yml'), content);
    assert.throws(() => decodeYaml(Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(content)]),
        'cordis.patch.yml'), /cordis\.patch\.yml: UTF-8 BOM is forbidden/);
    assert.throws(() => decodeYaml(Buffer.from([0xc3, 0x28]), 'broken.yml'));
    assert.throws(() => decodeYaml(Buffer.from('name: plugin', 'utf16le'), 'utf16.yml'), /NUL bytes/);
});

test('真实宿主补丁与市场清单使用无 BOM UTF-8', async () => {
    for (const path of ['../../cordis.patch.yml', '../../marketplace/Oak-liuhj__dsh-session-rollover.yml']) {
        const text = decodeYaml(await readFile(new URL(path, import.meta.url)), path);
        assert.ok(text.trim());
    }
});
