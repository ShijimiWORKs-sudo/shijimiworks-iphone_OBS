import test from 'node:test';
import assert from 'node:assert/strict';
import {safeSettings,rectangles,contain,endpoint,formatTime} from '../src/core.js';
test('settings reject invalid enums and constrain resource usage',()=>{const s=safeSettings({resolution:'8k',fps:240,bitrate:99999,mic:-10,token:'secret'});assert.equal(s.resolution,'1280x720');assert.equal(s.fps,30);assert.equal(s.bitrate,8000);assert.equal(s.mic,0);assert.equal(s.token,undefined);});
test('letterbox preserves source aspect ratio',()=>{assert.deepEqual(contain(1920,1080,0,0,100,100),[0,21.875,100,56.25]);});
test('all scene rectangles stay on the canvas',()=>{for(const l of ['split','pip','full'])for(const r of Object.values(rectangles(l,1280,720))){if(!r)continue;assert.ok(r[0]>=0&&r[1]>=0&&r[0]+r[2]<=1280&&r[1]+r[3]<=720);}});
test('stream endpoints reject plaintext and embedded credentials',()=>{for(const url of ['rtmp://a','http://a','not-url','https://user:pass@a'])assert.throws(()=>endpoint(url));assert.equal(endpoint('https://example.com/whip'),'https://example.com/whip');});
test('duration format is stable',()=>assert.equal(formatTime(3661),'01:01:01'));
