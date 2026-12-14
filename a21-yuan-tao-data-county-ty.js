/* County subset of a21-yuan-tao-data.js; same native models and sources. */
globalThis.A21LocalPhotoDataReady=(async()=>{
 const r=await fetch('./data/county/a21-yuan-tao-data-ty.bin?v=county-layer1');if(!r.ok)throw Error('County scene '+r.status);
 const record=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 globalThis.A21TaocityPhotoData=record.taocity;
})().catch(e=>console.warn('A21 county scene data:',e));
