const express=require("express");const app=express();app.use(express.json());
const members={};
app.post("/location",(req,res)=>{const{name,lat,lng,speed,battery}=req.body||{};
if(!name||typeof lat!=="number")return res.status(400).json({ok:false});
members[name]={lat,lng,speed:speed||0,battery:battery??null,ts:Date.now()};res.json({ok:true})});
app.get("/members",(req,res)=>res.json(members));
app.get("/",(req,res)=>res.send(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>متابعة العائلة</title><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"><style>body{margin:0}#map{height:100vh}</style></head><body><div id="map"></div><script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script><script>const map=L.map("map").setView([31.2001,29.9187],12);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);let m={};async function r(){const d=await(await fetch("/members")).json();for(const[n,v]of Object.entries(d)){const t=n+(Date.now()-v.ts>120000?" (غير متصل)":" (لايف)");if(m[n])m[n].setLatLng([v.lat,v.lng]).setTooltipContent(t);else m[n]=L.marker([v.lat,v.lng]).addTo(map).bindTooltip(t,{permanent:true})}}r();setInterval(r,5000)<\/script></body></html>`));
app.listen(process.env.PORT||3000);
