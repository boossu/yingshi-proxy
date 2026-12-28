const ORIGIN="https://mysite20261222.sitearchehost.online";
export default{async fetch(req,env,ctx){
 const u=new URL(req.url);
 if(u.pathname==="/")return new Response("ok");
 const target=ORIGIN+u.pathname+u.search;
 const cache=caches.default;
 const isMedia=u.searchParams.get("mode")==="play";
 if(isMedia){const hit=await cache.match(req);if(hit)return hit;}
 const r=await fetch(target,{headers:req.headers,redirect:"follow"});
 const h=new Headers(r.headers);
 if(isMedia&&r.ok){h.set("Cache-Control","public,max-age=21600");const resp=new Response(r.body,{status:r.status,headers:h});ctx.waitUntil(cache.put(req,resp.clone()));return resp;}
 return new Response(r.body,{status:r.status,headers:h});
}}
