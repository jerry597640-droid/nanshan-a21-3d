/* County subset of a21-wanhua-data.js; same native models and sources. */
globalThis.A21WanhuaPhotoDataReady=(async()=>{
 const r=await fetch('./data/county/a21-wanhua-data-tc.bin?v=county-layer1');if(!r.ok)throw Error('County scene '+r.status);
 const record=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 globalThis.A21SciPhotoData=record.sci;globalThis.A21TcSevenPhotoData=record.tc7;
})().catch(e=>console.warn('A21 county scene data:',e));
