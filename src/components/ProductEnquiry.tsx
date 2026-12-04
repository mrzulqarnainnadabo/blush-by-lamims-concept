"use client";
import { useMemo,useState } from "react";
import type { Product } from "@/lib/types";
import { formatNGN } from "@/lib/format";
export function ProductEnquiry({product}:{product:Product}){
 const [colour,setColour]=useState(product.colours[0]??"");
 const [plus,setPlus]=useState(false),[veil,setVeil]=useState(false),[cap,setCap]=useState(false);
 const [size,setSize]=useState(""),[name,setName]=useState("");
 const hasPlus=product.plus_size_surcharge_ngn!==null;
 const veilAccessory=product.accessories.find(a=>a.name.toLowerCase().includes("veil"));
 const capAccessory=product.accessories.find(a=>a.name.toLowerCase()==="cap");
 const total=useMemo(()=>product.price_ngn+(plus?(product.plus_size_surcharge_ngn??0):0)+(veil?(veilAccessory?.price_ngn??0):0)+(cap?(capAccessory?.price_ngn??0):0),[product,plus,veil,cap,veilAccessory,capAccessory]);
 const message=["Hello, I would like to enquire about "+product.product_name+".","Colour: "+colour,"Plus-size surcharge: "+(plus?"Please confirm":"Not selected"),"Chiffon veil: "+(veil?"Please confirm / add":"Not selected"),"Cap: "+(cap?"Please confirm / add":"Not selected"),"Size or fit note: "+(size||"To be discussed"),"Name: "+(name||"Not provided"),"Indicative selection total: "+formatNGN(total),"Please confirm current availability, sizing, accessory requirements and final price."].join("\n");
 return <section className="border-t border-border pt-7"><p className="eyebrow">Make an enquiry</p><h2 className="mt-2 font-serif text-3xl">Make it yours.</h2>
  <label className="mt-7 block text-xs uppercase tracking-widest">Colour</label><div className="mt-3 flex flex-wrap gap-2">{product.colours.map(c=><button type="button" key={c} onClick={()=>setColour(c)} className={"border px-4 py-2 text-sm capitalize "+(colour===c?"border-ink bg-ink text-white":"border-border")}>{c}</button>)}</div>
  {hasPlus&&<label className="mt-6 flex items-start gap-3 text-sm"><input type="checkbox" checked={plus} onChange={e=>setPlus(e.target.checked)} className="mt-1 accent-[#765347]"/><span>My size may fall within the stated plus-size surcharge range <span className="block text-xs text-muted">+₦30,000 for sizes 18UK / 16US and above, as stated in the caption</span></span></label>}
  <div className="mt-6 space-y-4 text-sm"><label className="flex items-center justify-between gap-3"><span>Chiffon veil · {formatNGN(veilAccessory?.price_ngn??10000)} <small className="block text-xs text-muted">{product.look_number<=8?"Caption says optional":"Requirement is unconfirmed; ask the brand"}</small></span><input type="checkbox" checked={veil} onChange={e=>setVeil(e.target.checked)} className="accent-[#765347]"/></label>
  {capAccessory&&<label className="flex items-center justify-between"><span>Cap · {formatNGN(capAccessory.price_ngn)} <small className="block text-xs text-muted">Requirement is unconfirmed</small></span><input type="checkbox" checked={cap} onChange={e=>setCap(e.target.checked)} className="accent-[#765347]"/></label>}</div>
  <label className="mt-6 block text-xs uppercase tracking-widest">Size or fit note</label><input value={size} onChange={e=>setSize(e.target.value)} placeholder="Your usual size or fit question" className="mt-2 w-full border border-border bg-white px-4 py-3 text-sm"/>
  <label className="mt-5 block text-xs uppercase tracking-widest">Your name (optional)</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="mt-2 w-full border border-border bg-white px-4 py-3 text-sm"/>
  <div className="mt-7 flex items-end justify-between border-y border-border py-5"><div><p className="text-xs text-muted">Indicative selection total</p><p className="mt-1 font-serif text-2xl">{formatNGN(total)}</p></div><p className="max-w-[145px] text-right text-[10px] leading-relaxed text-muted">Not a quote. Confirm final price and requirements with the brand.</p></div>
  <a href={"https://wa.me/?text="+encodeURIComponent(message)} target="_blank" rel="noreferrer" className="mt-5 block bg-ink px-6 py-4 text-center text-xs uppercase tracking-[.18em] text-white transition-colors hover:bg-[#765347]">Prepare WhatsApp enquiry ↗</a>
 </section>;
}