/* Original Wanhua / Zhongshan / Miramar data partitioned by Taipei streaming zone. */
globalThis.A21WanhuaPhotoDataReady=(async()=>{
 const r=await fetch('./data/county/a21-wanhua-data-tpe-north.bin?v=taipei-zones1');if(!r.ok)throw Error('Taipei scene '+r.status);
 const record=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 globalThis.A21ZsPhotoData=record.zsphoto;globalThis.A21MiramarPhotoData=record.miramar;
})().catch(e=>console.warn('A21 Taipei scene data:',e));
