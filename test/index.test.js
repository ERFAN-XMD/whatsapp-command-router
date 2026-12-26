const test=require('node:test');const assert=require('node:assert/strict');const{createRouter}=require('../src');
test('routes aliases and args',async()=>{const r=createRouter();r.register('ping',({text})=>'pong '+text,{aliases:['p'],description:'Check bot'});assert.deepEqual(await r.dispatch('.p hello'),{ok:true,command:'ping',result:'pong hello'});assert.match(r.help(),/Check bot/);});
test('ignores normal text',async()=>{const r=createRouter();assert.equal((await r.dispatch('hello')).ok,false);});
