import assert from 'node:assert/strict';

/** 宿主补丁及市场清单固定使用无 BOM UTF-8；以原始字节检查，避免解码器悄悄剥离 BOM。 */
export function decodeYaml(bytes, file) {
    assert.ok(!Buffer.from(bytes).subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf])),
        `${file}: UTF-8 BOM is forbidden; save as UTF-8 without BOM`);
    const text = new TextDecoder('utf-8', {fatal: true}).decode(bytes);
    assert.ok(!text.includes('\0'), `${file}: NUL bytes are forbidden; expected UTF-8 YAML`);
    return text;
}
