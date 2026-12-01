export const money = n => "Rs. " + Number(n || 0).toLocaleString("en-PK");
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function message(el, text, error=false) { if(el){el.textContent=text;el.className="notice "+(error?"bad":"good");} }
export const wa = (number,text="Assalam-o-Alaikum, I would like to enquire about Hajj/Umrah.") => `https://wa.me/${String(number||"").replace(/\D/g,"")}?text=${encodeURIComponent(text)}`;
