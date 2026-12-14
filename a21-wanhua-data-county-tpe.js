/* County subset of a21-wanhua-data.js; same native models and sources. */
globalThis.A21WanhuaPhotoDataReady=(async()=>{
 const r=await fetch('./data/county/a21-wanhua-data-tpe.bin?v=county-layer1');if(!r.ok)throw Error('County scene '+r.status);
 const record=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 globalThis.A21WanhuaPhotoData=record.wanhua;globalThis.A21ZsPhotoData=record.zsphoto;globalThis.A21MiramarPhotoData=record.miramar;
})().catch(e=>console.warn('A21 county scene data:',e));
