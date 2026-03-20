import { useState, useRef, useEffect } from "react";

const C = {
  navy:"#002970", blue:"#0057C8", blueMid:"#1A6FE8", blueLight:"#EBF3FF",
  sky:"#00B9F1", skyLight:"#E6F8FD",
  gold:"#E8970A", goldBg:"#FFF8EC", goldBorder:"#FDDFA0",
  green:"#00914A", greenBg:"#EBF8F2", greenBorder:"#9FE0C3",
  amber:"#D97706", amberBg:"#FFFBEB", amberBorder:"#FDE68A",
  purple:"#7C3AED", purpleBg:"#F5F3FF", purpleBorder:"#DDD6FE",
  red:"#DC2626", redBg:"#FEF2F2", redBorder:"#FCA5A5",
  gray50:"#F8FAFB", gray100:"#F0F4F8", gray200:"#E2E8F0",
  gray300:"#CBD5E1", gray400:"#94A3B8", gray500:"#64748B",
  gray700:"#334155", gray900:"#0F172A", white:"#FFFFFF",
};
const F = "'Plus Jakarta Sans','DM Sans',system-ui,sans-serif";

const PAYTM_STATUS = {
  active:   { label:"Active User",   bg:C.greenBg,  border:C.greenBorder,  color:C.green   },
  new:      { label:"New User",      bg:C.blueLight, border:"#BAD4FF",     color:C.blue    },
  inactive: { label:"Inactive User", bg:C.gray100,   border:C.gray300,     color:C.gray500 },
  churned:  { label:"Inactive User", bg:C.gray100,   border:C.gray300,     color:C.gray500 },
};
const TRACK_STATUS = {
  pending:   { label:"Yet to Sign Up", bg:C.gray100,  border:C.gray300,     color:C.gray500 },
  signed_up: { label:"Signed Up",      bg:C.greenBg,  border:C.greenBorder, color:C.green   },
  transacted:{ label:"Transacted",     bg:C.purpleBg, border:C.purpleBorder,color:C.purple  },
};
const OFFER_MAP = {
  active:"₹100 assured cashback",  new:"₹200 assured cashback",
  churned:"₹200 assured cashback", inactive:"₹200 assured cashback",
};
const MERCHANT = { name:"Radha Book Store", owner:"Ramesh Gupta", phone:"98765 43210", paytmStatus:"active" };

function detectStatus(ph) {
  const d = parseInt(ph.replace(/\D/g,"").slice(-1));
  return d<=2?"active": d<=5?"inactive":"new";
}

/* ─── UI ATOMS ───────────────────────────────────────────── */
function PaytmPill({ statusKey }) {
  const s = PAYTM_STATUS[statusKey]||PAYTM_STATUS.new;
  return <span style={{ background:s.bg,border:`1px solid ${s.border}`,color:s.color,fontSize:11,fontWeight:600,padding:"2px 9px",borderRadius:20,whiteSpace:"nowrap",lineHeight:1.4,display:"inline-block" }}>{s.label}</span>;
}
function TrackPill({ status }) {
  const s = TRACK_STATUS[status]||TRACK_STATUS.pending;
  return <span style={{ background:s.bg,border:`1px solid ${s.border}`,color:s.color,fontSize:11,fontWeight:600,padding:"2px 9px",borderRadius:20,whiteSpace:"nowrap",lineHeight:1.4,display:"inline-block" }}>{s.label}</span>;
}

/* Offer badge — right-aligned, slightly exciting */
function OfferBadge({ offer }) {
  return (
    <div style={{ display:"flex",alignItems:"center",gap:5,background:C.goldBg,border:`1px solid ${C.goldBorder}`,borderRadius:20,padding:"3px 10px",flexShrink:0 }}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <polygon points="5,0.5 6.2,3.5 9.5,3.8 7.2,5.8 7.9,9.2 5,7.4 2.1,9.2 2.8,5.8 0.5,3.8 3.8,3.5" fill={C.gold}/>
      </svg>
      <span style={{ fontSize:11.5,fontWeight:700,color:C.gold,whiteSpace:"nowrap" }}>{offer}</span>
    </div>
  );
}

function OfferRowFull({ offer }) {
  return (
    <div style={{ marginTop:9,background:C.gray50,borderRadius:9,border:`1px solid ${C.gray200}`,padding:"8px 12px",display:"flex",alignItems:"center",gap:8 }}>
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5.5" stroke={C.green} strokeWidth="1.2"/><path d="M4.5 6.5l1.5 1.5 2.5-2.5" stroke={C.green} strokeWidth="1.3" strokeLinecap="round"/></svg>
      <span style={{ fontSize:12,fontWeight:600,color:C.gray700 }}>{offer}</span>
    </div>
  );
}

function SectionCard({ children, style={} }) {
  return <div style={{ background:C.white,borderRadius:14,border:`1px solid ${C.gray200}`,overflow:"hidden",...style }}>{children}</div>;
}
function CardHeader({ title, sub, right }) {
  return (
    <div style={{ padding:"12px 16px 11px",borderBottom:`1px solid ${C.gray100}`,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
      <div><div style={{ fontSize:13,fontWeight:700,color:C.gray900 }}>{title}</div>{sub&&<div style={{ fontSize:11.5,color:C.gray400,marginTop:1 }}>{sub}</div>}</div>
      {right}
    </div>
  );
}
function UserAvatar({ size=36,color=C.blue,bg=C.blueLight }) {
  return (
    <div style={{ width:size,height:size,borderRadius:"50%",background:bg,border:`1.5px solid ${color}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
      <svg width={size*0.52} height={size*0.52} viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.2" fill={color} opacity="0.85"/>
        <path d="M3.5 17c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.85"/>
      </svg>
    </div>
  );
}
function InitialsAvatar({ name, size=40 }) {
  const ini = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return <div style={{ width:size,height:size,borderRadius:size*0.28,background:C.blueLight,border:`1.5px solid #BAD4FF`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.32,fontWeight:800,color:C.blue,flexShrink:0 }}>{ini}</div>;
}

/* ─── PULSATING PILL ─────────────────────────────────────── */
function PendingPill() {
  return (
    <>
      <style>{`@keyframes pr{0%{transform:scale(1);opacity:.75}65%{transform:scale(2.4);opacity:0}100%{transform:scale(2.4);opacity:0}}@keyframes pr2{0%{transform:scale(1);opacity:.4}65%{transform:scale(3.6);opacity:0}100%{transform:scale(3.6);opacity:0}}@keyframes pd{0%,100%{opacity:1}50%{opacity:.4}}.pp{display:inline-flex;align-items:center;gap:7px;background:${C.amberBg};border:1.5px solid ${C.amberBorder};color:${C.amber};font-size:12px;font-weight:700;padding:5px 13px 5px 9px;border-radius:20px;white-space:nowrap}.pw{position:relative;display:flex;align-items:center;justify-content:center;width:10px;height:10px;flex-shrink:0}.pr1{position:absolute;width:10px;height:10px;border-radius:50%;background:${C.amber};animation:pr 1.5s cubic-bezier(.215,.61,.355,1) infinite}.pr2{position:absolute;width:10px;height:10px;border-radius:50%;background:${C.amber};animation:pr2 1.5s cubic-bezier(.215,.61,.355,1) .18s infinite}.pd{width:7px;height:7px;border-radius:50%;background:${C.amber};animation:pd 1.5s ease-in-out infinite;position:relative;z-index:1}`}</style>
      <span className="pp"><span className="pw"><span className="pr1"/><span className="pr2"/><span className="pd"/></span>Pending</span>
    </>
  );
}

/* ─── TRACK STRIP ────────────────────────────────────────── */
function TrackInvitesStrip({ onTrack }) {
  return (
    <div onClick={onTrack} style={{ borderRadius:14,background:`linear-gradient(105deg,${C.navy} 0%,#00419E 60%,${C.blue} 100%)`,padding:"13px 16px",marginBottom:12,display:"flex",alignItems:"center",gap:12,cursor:"pointer",position:"relative",overflow:"hidden" }}>
      <svg style={{ position:"absolute",top:0,right:0,pointerEvents:"none" }} width="140" height="64" viewBox="0 0 140 64"><circle cx="130" cy="-10" r="60" fill="rgba(255,255,255,0.04)"/><circle cx="110" cy="60" r="40" fill="rgba(0,185,241,0.06)"/></svg>
      <div style={{ width:36,height:36,borderRadius:10,background:"rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="11" rx="2" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4"/><path d="M5 8h8M5 11h5" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" strokeLinecap="round"/><circle cx="13.5" cy="11" r="2.5" fill={C.green} stroke={C.white} strokeWidth="1"/></svg>
      </div>
      <div style={{ flex:1,position:"relative",zIndex:1 }}>
        <div style={{ fontSize:13,fontWeight:800,color:"#fff" }}>Track Your Invites</div>
        <div style={{ fontSize:11.5,color:"rgba(255,255,255,0.55)",marginTop:1 }}>See who has signed up across all your shops</div>
      </div>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink:0,position:"relative",zIndex:1 }}><path d="M6 4l5 5-5 5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
}

/* ─── REWARDS MODAL ──────────────────────────────────────── */
function RewardsModal({ onClose }) {
  const [tab, setTab] = useState("new"); // "new" | "active"

  const NEW_REWARDS = {
    signup: [
      { label:"Sign-up cashback", value:"₹25" },
      { label:"RU Voucher",       value:"₹50" },
      { label:"Gold Voucher",     value:"₹125" },
    ],
    upi: [
      { txn:"1st UPI",  reward:"₹5 Cashback + ₹50 RU Voucher + ₹125 Gold Voucher (50% off)" },
      { txn:"2nd UPI",  reward:"₹5 Cashback" },
      { txn:"3rd UPI",  reward:"₹5 Cashback" },
      { txn:"4th UPI",  reward:"₹5 Cashback" },
      { txn:"5th UPI",  reward:"₹5 Cashback" },
    ],
    extra: [
      { label:"New to Rupay CC",  value:"₹100 on 2 txns (MOV ₹200)" },
      { label:"Flight Booking",   value:"₹700 (MOV ₹5,000)" },
    ],
  };

  const ACTIVE_REWARDS = {
    low: [
      { label:"Total cashback pool",  value:"₹100 over 25 txns" },
      { label:"1st txn",              value:"₹25 Gold" },
      { label:"5th txn",              value:"₹5" },
      { label:"10th txn",             value:"₹5" },
      { label:"15th txn",             value:"₹10" },
      { label:"20th txn",             value:"₹5" },
      { label:"25th txn",             value:"₹50 Gold" },
    ],
    high: [
      { label:"New to Gold & RU",           value:"₹50 Gold Voucher + ₹50 RU Voucher" },
      { label:"Repeat to Gold & RU",        value:"3 RU Txns → ₹100 Cashback" },
      { label:"Repeat RU + New to Gold",    value:"₹100 Gold Voucher (5% up to ₹100)" },
      { label:"Repeat Gold + New to RU",    value:"₹50 Gold Voucher + ₹50 RU Voucher" },
    ],
    extra: [
      { label:"New to Rupay CC",  value:"₹100 on 2 txns (MOV ₹200)" },
      { label:"Flight Booking",   value:"₹700 (MOV ₹5,000)" },
    ],
  };

  const Chip = ({ label, value, accent=C.blue, accentBg=C.blueLight }) => (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 12px", background:C.gray50, borderRadius:9, border:`1px solid ${C.gray200}`, marginBottom:6 }}>
      <span style={{ fontSize:12.5, color:C.gray700, fontWeight:500 }}>{label}</span>
      <span style={{ fontSize:12.5, fontWeight:800, color:accent }}>{value}</span>
    </div>
  );

  const SectionHead = ({ label }) => (
    <div style={{ fontSize:10.5, fontWeight:700, color:C.gray400, textTransform:"uppercase", letterSpacing:"1px", marginBottom:8, marginTop:14 }}>{label}</div>
  );

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:300,display:"flex",alignItems:"flex-end",justifyContent:"center" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.white,borderRadius:"22px 22px 0 0",width:"100%",maxWidth:440,maxHeight:"82vh",display:"flex",flexDirection:"column" }}>
        {/* Handle */}
        <div style={{ width:36,height:4,background:C.gray200,borderRadius:2,margin:"12px auto 0",flexShrink:0 }}/>

        {/* Header */}
        <div style={{ padding:"14px 20px 0",flexShrink:0 }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
            <div>
              <div style={{ fontSize:16,fontWeight:800,color:C.gray900 }}>Offer Details</div>
              <div style={{ fontSize:12,color:C.gray400,marginTop:2 }}>What your users will earn</div>
            </div>
            <button onClick={onClose} style={{ width:30,height:30,borderRadius:"50%",background:C.gray100,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke={C.gray500} strokeWidth="1.6" strokeLinecap="round"/></svg>
            </button>
          </div>

          {/* Tabs */}
          <div style={{ display:"flex",background:C.gray100,borderRadius:10,padding:3,marginBottom:2 }}>
            {[{k:"new",l:"New / Inactive User"},{k:"active",l:"Active User"}].map(t=>(
              <button key={t.k} onClick={()=>setTab(t.k)} style={{ flex:1,padding:"9px 8px",borderRadius:8,border:"none",background:tab===t.k?C.white:"transparent",fontFamily:F,fontSize:12.5,fontWeight:700,color:tab===t.k?C.navy:C.gray500,cursor:"pointer",boxShadow:tab===t.k?"0 1px 4px rgba(0,0,0,0.1)":"none",transition:"all .15s" }}>{t.l}</button>
            ))}
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ overflowY:"auto",padding:"4px 20px 32px",flex:1 }}>
          {tab==="new" ? (
            <>
              {/* Assured total */}
              <div style={{ background:`linear-gradient(105deg,${C.navy},${C.blue})`,borderRadius:12,padding:"14px 16px",marginTop:14,marginBottom:4,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.55)",textTransform:"uppercase",letterSpacing:"0.8px" }}>Assured Cashback</div>
                  <div style={{ fontSize:28,fontWeight:900,color:"#F5C842",lineHeight:1.1,marginTop:2 }}>₹200</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:11,color:"rgba(255,255,255,0.5)" }}>On signup + UPI</div>
                  <div style={{ fontSize:11,color:"rgba(255,255,255,0.5)" }}>transactions</div>
                </div>
              </div>
              <SectionHead label="On Sign Up" />
              {NEW_REWARDS.signup.map(r=><Chip key={r.label} label={r.label} value={r.value} accent={C.green} />)}
              <SectionHead label="Per UPI Transaction" />
              {NEW_REWARDS.upi.map(r=>(
                <div key={r.txn} style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"9px 12px",background:C.gray50,borderRadius:9,border:`1px solid ${C.gray200}`,marginBottom:6 }}>
                  <span style={{ fontSize:11.5,fontWeight:700,color:C.gray500,flexShrink:0,marginRight:12,minWidth:48 }}>{r.txn}</span>
                  <span style={{ fontSize:12,color:C.gray700,fontWeight:500,textAlign:"right" }}>{r.reward}</span>
                </div>
              ))}
              <SectionHead label="Additional Offers (upto ₹900)" />
              {NEW_REWARDS.extra.map(r=><Chip key={r.label} label={r.label} value={r.value} accent={C.purple} />)}
            </>
          ) : (
            <>
              <div style={{ background:`linear-gradient(105deg,${C.navy},${C.blue})`,borderRadius:12,padding:"14px 16px",marginTop:14,marginBottom:4,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.55)",textTransform:"uppercase",letterSpacing:"0.8px" }}>Assured Cashback</div>
                  <div style={{ fontSize:28,fontWeight:900,color:"#F5C842",lineHeight:1.1,marginTop:2 }}>₹100</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:11,color:"rgba(255,255,255,0.5)" }}>Over 25 UPI</div>
                  <div style={{ fontSize:11,color:"rgba(255,255,255,0.5)" }}>transactions</div>
                </div>
              </div>

              <SectionHead label="Low Engaged (less than 5 txns in 30 days)" />
              {ACTIVE_REWARDS.low.map(r=><Chip key={r.label} label={r.label} value={r.value} accent={C.blue} />)}

              <SectionHead label="High Engaged — Voucher Rewards" />
              {ACTIVE_REWARDS.high.map(r=>(
                <div key={r.label} style={{ padding:"9px 12px",background:C.gray50,borderRadius:9,border:`1px solid ${C.gray200}`,marginBottom:6 }}>
                  <div style={{ fontSize:11.5,fontWeight:700,color:C.gray700,marginBottom:2 }}>{r.label}</div>
                  <div style={{ fontSize:12,color:C.green,fontWeight:600 }}>{r.value}</div>
                </div>
              ))}

              <SectionHead label="Additional Offers (upto ₹900)" />
              {ACTIVE_REWARDS.extra.map(r=><Chip key={r.label} label={r.label} value={r.value} accent={C.purple} />)}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── PAYTM OFFER BANNER ─────────────────────────────────── */
function PaytmOfferBanner({ onViewDetails }) {
  const [secs,setSecs] = useState(59*60+11);
  useEffect(()=>{ const t=setInterval(()=>setSecs(s=>s>0?s-1:0),1000); return()=>clearInterval(t); },[]);
  const mm=String(Math.floor(secs/60)).padStart(2,"0"), ss=String(secs%60).padStart(2,"0");
  return (
    <div style={{ borderRadius:16,overflow:"hidden",marginBottom:12 }}>
      {/* ── MAIN AREA ── */}
      <div style={{ background:"linear-gradient(135deg,#0D2655 0%,#0F3272 45%,#1A4A9A 100%)",padding:"16px 18px 14px",position:"relative",overflow:"hidden" }}>
        <svg style={{ position:"absolute",top:0,right:0,pointerEvents:"none" }} width="200" height="160" viewBox="0 0 200 160"><circle cx="180" cy="-10" r="100" fill="rgba(255,255,255,0.03)"/><circle cx="160" cy="140" r="70" fill="rgba(0,185,241,0.04)"/></svg>

        {/* Top row: Special Offer tag + Paytm card */}
        <div style={{ display:"flex",alignItems:"flex-start",gap:14 }}>
          <div style={{ flex:1,minWidth:0,position:"relative",zIndex:1 }}>
            <div style={{ display:"inline-flex",alignItems:"center",gap:6,border:`1.5px solid ${C.gold}`,borderRadius:6,padding:"4px 10px",marginBottom:10 }}>
              <span style={{ color:C.gold,fontSize:10 }}>✦</span>
              <span style={{ fontFamily:F,fontSize:10,fontWeight:800,color:C.gold,letterSpacing:"0.8px",textTransform:"uppercase" }}>Special Offer</span>
            </div>
            <div style={{ fontFamily:F,fontSize:16,fontWeight:800,color:"#FFF",lineHeight:1.25,marginBottom:6 }}>Only for {MERCHANT.name}</div>
            <div style={{ fontSize:12,color:"rgba(255,255,255,0.5)",lineHeight:1.55 }}>On UPI, Recharge, Bill Payment &amp; Gold Purchase</div>
          </div>
          <div style={{ flexShrink:0,position:"relative",zIndex:1 }}>
            <div style={{ background:"linear-gradient(160deg,#0A1E40 0%,#0D2455 100%)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:14,padding:"10px 14px 12px",width:110,textAlign:"center",boxShadow:"0 8px 24px rgba(0,0,0,0.4)" }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:4,marginBottom:8 }}>
                <div style={{ width:16,height:16,background:C.sky,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center" }}><span style={{ fontFamily:"'Arial Black',sans-serif",fontSize:9,fontWeight:900,color:"#fff" }}>P</span></div>
                <span style={{ fontFamily:"'Arial Black',sans-serif",fontSize:11,fontWeight:900,color:"#fff",letterSpacing:"1px" }}>PAYTM</span>
              </div>
              <div style={{ background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:5,padding:"2px 0",marginBottom:5 }}><span style={{ fontSize:8,fontWeight:700,color:"rgba(255,255,255,0.6)",letterSpacing:"2px",textTransform:"uppercase" }}>ASSURED</span></div>
              <div style={{ fontFamily:"'Arial Black',sans-serif",fontSize:26,fontWeight:900,color:"#F5C842",lineHeight:1,marginBottom:2,letterSpacing:"-1px" }}>₹100+</div>
              <div style={{ fontSize:8,fontWeight:700,color:"rgba(255,255,255,0.75)",letterSpacing:"2.5px",textTransform:"uppercase" }}>CASHBACK</div>
            </div>
          </div>
        </div>

        {/* Bottom row inside main section: compact pills + view details link */}
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:14,position:"relative",zIndex:1 }}>
          <div style={{ display:"flex",alignItems:"center",gap:6,flex:1,minWidth:0 }}>
            {[
              { label:"Recharge",   icon:<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1L1 6h3.5L3 9l6-5.5H5.5L7.5 1z" stroke="#7DD3FC" strokeWidth="1.1" strokeLinejoin="round" fill="rgba(125,211,252,0.25)"/></svg>, color:"#7DD3FC", bg:"rgba(125,211,252,0.1)", border:"rgba(125,211,252,0.22)" },
              { label:"Gold",       icon:<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" stroke="#F5C842" strokeWidth="1.1" fill="rgba(245,200,66,0.18)"/><text x="5" y="7.8" textAnchor="middle" fontSize="6" fontWeight="900" fill="#F5C842" fontFamily="sans-serif">₹</text></svg>, color:"#F5C842", bg:"rgba(245,200,66,0.1)", border:"rgba(245,200,66,0.22)" },
              { label:"Cashback",   icon:<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5a3.5 3.5 0 107 0" stroke="#86EFAC" strokeWidth="1.1" strokeLinecap="round"/><path d="M3 3.5h4M3 5h2" stroke="#86EFAC" strokeWidth="1" strokeLinecap="round"/></svg>, color:"#86EFAC", bg:"rgba(134,239,172,0.1)", border:"rgba(134,239,172,0.22)" },
            ].map(p=>(
              <span key={p.label} style={{ display:"inline-flex",alignItems:"center",gap:4,background:p.bg,border:`1px solid ${p.border}`,borderRadius:20,padding:"4px 9px",fontSize:10.5,fontWeight:700,color:p.color,whiteSpace:"nowrap",flexShrink:0 }}>
                {p.icon}{p.label}
              </span>
            ))}
          </div>
          {/* View details — right-aligned inside same row */}
          <button onClick={onViewDetails} style={{ display:"flex",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",padding:0,flexShrink:0,marginLeft:8 }}>
            <span style={{ fontSize:10.5,fontWeight:700,color:"rgba(255,255,255,0.45)",textDecoration:"underline",textDecorationColor:"rgba(255,255,255,0.2)",textUnderlineOffset:"2px" }}>View details</span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3 2.5l2.5 2.5L3 7.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* ── COUNTDOWN STRIP ── */}
      <div style={{ background:"#0B2050",padding:"8px 18px",display:"flex",alignItems:"center",gap:8 }}>
        <span style={{ width:7,height:7,borderRadius:"50%",background:"#F5C842",display:"inline-block",flexShrink:0,boxShadow:"0 0 5px #F5C84288" }}/>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink:0 }}><circle cx="6" cy="6" r="5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1"/><path d="M6 3.2v2.8l1.8 1.4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" strokeLinecap="round"/></svg>
        <span style={{ fontFamily:F,fontSize:11.5,fontWeight:700,color:"rgba(255,255,255,0.8)" }}>Offer expires in{" "}<span style={{ color:"#F5C842",fontWeight:900,fontVariantNumeric:"tabular-nums" }}>{mm}:{ss}</span></span>
      </div>
    </div>
  );
}

/* ─── QR MODAL ───────────────────────────────────────────── */
function QRModal({ pendingUsers, onClose, onConfirm }) {
  const [phase,setPhase] = useState("idle");
  const [matched,setMatched] = useState(null);

  function handleScan() {
    setPhase("scanning");
    setTimeout(()=>{
      const p=pendingUsers.filter(u=>u.trackStatus==="pending");
      if(p.length>0){ const m=p[Math.floor(Math.random()*p.length)]; setMatched(m); setPhase("matched"); }
      else setPhase("nomatch");
    },2000);
  }

  useEffect(()=>{
    if(phase==="matched"&&matched){
      const t=setTimeout(()=>onConfirm(matched.id),1100);
      return()=>clearTimeout(t);
    }
  },[phase,matched]);

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:C.white,borderRadius:"22px 22px 0 0",width:"100%",maxWidth:440,paddingBottom:32 }}>
        <div style={{ width:36,height:4,background:C.gray200,borderRadius:2,margin:"12px auto 0" }}/>
        <div style={{ padding:"18px 22px 0" }}>
          <div style={{ fontSize:17,fontWeight:800,color:C.gray900,marginBottom:4 }}>Scan Paytm QR</div>
          <div style={{ fontSize:13,color:C.gray500,lineHeight:1.65,marginBottom:18 }}>Ask the user to open their Paytm app and show their QR code.</div>
          <div style={{ position:"relative",width:"100%",height:190,background:"#0A1628",borderRadius:16,overflow:"hidden",marginBottom:18,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg style={{ position:"absolute",inset:0,width:"100%",height:"100%" }} viewBox="0 0 100 100" preserveAspectRatio="none">
              {["M8,22 L8,8 L22,8","M78,8 L92,8 L92,22","M8,78 L8,92 L22,92","M92,78 L92,92 L78,92"].map((d,i)=>(
                <path key={i} d={d} fill="none" stroke="rgba(0,185,241,0.8)" strokeWidth="2.5" strokeLinecap="round"/>
              ))}
            </svg>
            {phase==="idle"&&<div style={{ textAlign:"center" }}><div style={{ fontSize:12,color:"rgba(255,255,255,0.35)" }}>Position QR within frame</div></div>}
            {phase==="scanning"&&(
              <><style>{`@keyframes scanline{0%{top:16px}100%{top:calc(100% - 16px)}}`}</style>
              <div style={{ position:"absolute",left:16,right:16,height:2,background:`linear-gradient(90deg,transparent,${C.sky},transparent)`,animation:"scanline 1.4s ease-in-out infinite",top:16 }}/>
              <div style={{ fontSize:13,color:"rgba(255,255,255,0.7)",fontWeight:600 }}>Scanning…</div></>
            )}
            {phase==="matched"&&matched&&(
              <div style={{ textAlign:"center",padding:"0 20px" }}>
                <div style={{ width:48,height:48,borderRadius:"50%",background:"rgba(0,145,74,0.2)",border:`2px solid ${C.green}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 10px" }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11l4.5 4.5 9-9" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div style={{ fontSize:13,fontWeight:700,color:C.green,marginBottom:3 }}>QR Verified — Updating…</div>
                <div style={{ fontSize:12,color:"rgba(255,255,255,0.6)" }}>Matched: {matched.phone}</div>
              </div>
            )}
            {phase==="nomatch"&&(
              <div style={{ textAlign:"center",padding:"0 20px" }}>
                <div style={{ fontSize:13,color:"rgba(255,200,100,0.9)",fontWeight:600,marginBottom:4 }}>No match found</div>
                <div style={{ fontSize:12,color:"rgba(255,255,255,0.5)",lineHeight:1.5 }}>User may not have signed up yet.</div>
              </div>
            )}
          </div>
          {phase==="idle"&&<button onClick={handleScan} style={{ width:"100%",height:48,borderRadius:12,background:C.navy,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:F }}>Tap to Scan</button>}
          {phase==="scanning"&&<button disabled style={{ width:"100%",height:48,borderRadius:12,background:C.gray200,border:"none",color:C.gray400,fontSize:14,fontWeight:700,fontFamily:F }}>Scanning…</button>}
          {phase==="matched"&&<button disabled style={{ width:"100%",height:48,borderRadius:12,background:C.green,border:"none",color:"#fff",fontSize:14,fontWeight:700,fontFamily:F }}>Updating status…</button>}
          {phase==="nomatch"&&<div style={{ display:"flex",gap:8 }}><button onClick={()=>setPhase("idle")} style={{ flex:1,height:48,borderRadius:12,background:C.navy,border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:F }}>Try Again</button><button onClick={onClose} style={{ flex:1,height:48,borderRadius:12,background:"none",border:`1.5px solid ${C.gray200}`,color:C.gray500,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:F }}>Close</button></div>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SCREEN 1 — REFERRAL HOME
═══════════════════════════════════════════════════════════ */
function Screen1({ onProceed, onTrack, taskUnlocked, merchantTrackStatus }) {
  const [numbers,setNumbers] = useState([]);
  const [inputVal,setInputVal] = useState("");
  const [inputErr,setInputErr] = useState("");
  const [showRewards,setShowRewards] = useState(false);
  const inputRef = useRef(null);
  const clean = inputVal.replace(/\D/g,"");
  const isReady = clean.length===10;

  function handleAdd() {
    if(!isReady){ setInputErr("Enter a valid 10-digit mobile number"); return; }
    if(numbers.find(n=>n.phone.replace(/\s/g,"")===clean)){ setInputErr("This number is already added"); return; }
    const st=detectStatus(clean), fmt=`${clean.slice(0,5)} ${clean.slice(5)}`;
    setNumbers(p=>[...p,{ id:Date.now(),phone:fmt,status:st,offer:OFFER_MAP[st] }]);
    setInputVal(""); setInputErr("");
    setTimeout(()=>inputRef.current?.focus(),50);
  }
  function handleRemove(id){ setNumbers(p=>p.filter(n=>n.id!==id)); }
  function handleKey(e){ if(e.key==="Enter") handleAdd(); }

  const allUsers=[
    { id:"merchant",label:MERCHANT.owner,phone:MERCHANT.phone,status:MERCHANT.paytmStatus,offer:OFFER_MAP[MERCHANT.paytmStatus],isMerchant:true },
    ...numbers.map(n=>({ ...n,label:n.phone,isMerchant:false })),
  ];

  /* Merchant box — shows track status if link was already sent */
  const showMerchantStatus = merchantTrackStatus !== null;

  return (
    <>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}input:focus{outline:none}@keyframes rowSlide{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.row-new{animation:rowSlide .2s ease forwards}.rm-btn{opacity:.3;transition:opacity .15s}.rm-btn:hover{opacity:.7}.send-btn:hover{background:#003590!important}.tlink:hover{color:${C.blue}!important;text-decoration:underline}`}</style>
      <div style={{ fontFamily:F,minHeight:"100vh",background:C.gray50,paddingBottom:56 }}>
        <div style={{ maxWidth:440,margin:"0 auto",padding:"0 16px" }}>

          {/* NAV */}
          <div style={{ padding:"18px 0 16px" }}>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:2 }}>
              <button style={{ width:32,height:32,borderRadius:8,border:`1px solid ${C.gray200}`,background:C.white,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0 }}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M9.5 3.5L6 7.5l3.5 4" stroke={C.gray500} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <div>
                <div style={{ fontSize:18,fontWeight:800,color:C.gray900,lineHeight:1.2 }}>{MERCHANT.name}</div>
                <div style={{ fontSize:12,color:C.gray400,marginTop:1 }}>Share Exclusive Offer</div>
              </div>
            </div>
          </div>

          <PaytmOfferBanner onViewDetails={()=>setShowRewards(true)} />

          {/* COMPULSION / TRACK STRIP */}
          {taskUnlocked ? (
            <TrackInvitesStrip onTrack={onTrack} />
          ) : (
            <div style={{ background:C.white,borderRadius:14,border:`1px solid ${C.gray200}`,borderLeft:`3.5px solid ${C.amber}`,padding:"13px 16px",marginBottom:12,display:"flex",alignItems:"center",gap:12,boxShadow:`0 2px 12px rgba(217,119,6,0.08)` }}>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:13,fontWeight:700,color:C.gray900,marginBottom:3 }}>Sign up at least 1 person to unblock</div>
                <button className="tlink" onClick={onTrack} style={{ fontSize:12,color:C.gray400,background:"none",border:"none",padding:0,cursor:"pointer",fontFamily:F,fontWeight:500,display:"flex",alignItems:"center",gap:4 }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="2" width="10" height="8" rx="1.5" stroke={C.gray400} strokeWidth="1"/><path d="M1 5h10" stroke={C.gray400} strokeWidth="1"/></svg>
                  Track invites
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3 2l3 3-3 3" stroke={C.gray400} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
              <PendingPill />
            </div>
          )}

          {/* SHARE OFFERS WITH label */}
          <div style={{ fontSize:11,fontWeight:700,color:C.gray400,letterSpacing:"1px",textTransform:"uppercase",marginBottom:9 }}>Share Offers with</div>
          <div style={{ height:1,background:C.gray200,marginBottom:12 }}/>

          {/* COMBINED CARD — Shop Owner + Staff & Customers */}
          <SectionCard style={{ marginBottom:22 }}>

            {/* ── Shop Owner sub-section ── */}
            <div style={{ padding:"12px 16px 11px",borderBottom:`1px solid ${C.gray100}`,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              <div style={{ fontSize:12,fontWeight:700,color:C.gray500,textTransform:"uppercase",letterSpacing:"0.8px" }}>Shop Owner</div>
              <div style={{ width:8,height:8,borderRadius:"50%",background:C.green,boxShadow:`0 0 0 3px ${C.greenBg}` }}/>
            </div>
            <div style={{ padding:"13px 16px 14px",borderBottom:`1px solid ${C.gray200}` }}>
              <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                {/* Checkbox */}
                <input type="checkbox" defaultChecked disabled
                  style={{ width:17,height:17,accentColor:C.blue,flexShrink:0,cursor:"not-allowed" }}
                />
                <InitialsAvatar name={MERCHANT.owner} size={38} />
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:2 }}>
                    <span style={{ fontSize:14,fontWeight:700,color:C.gray900 }}>{MERCHANT.owner}</span>
                    {!showMerchantStatus && <PaytmPill statusKey={MERCHANT.paytmStatus} />}
                    {showMerchantStatus && <TrackPill status={merchantTrackStatus} />}
                  </div>
                  <div style={{ fontSize:12,color:C.gray400 }}>{MERCHANT.phone}</div>
                </div>
              </div>
              {!showMerchantStatus && <div style={{ paddingLeft:29 }}><OfferRowFull offer={OFFER_MAP[MERCHANT.paytmStatus]} /></div>}            </div>

            {/* ── Staff & Customers sub-section ── */}
            <div style={{ padding:"12px 16px 11px",borderBottom:`1px solid ${C.gray100}`,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              <div style={{ fontSize:12,fontWeight:700,color:C.gray500,textTransform:"uppercase",letterSpacing:"0.8px" }}>Staff & Customers</div>
              {numbers.length>0&&<span style={{ background:C.blueLight,color:C.blue,fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:20 }}>{numbers.length}</span>}
            </div>
            <div style={{ padding:"13px 16px",borderBottom:numbers.length>0?`1px solid ${C.gray100}`:"none" }}>
              <div style={{ display:"flex",gap:8 }}>
                <input ref={inputRef} type="tel" maxLength={10} value={inputVal}
                  onChange={e=>{ setInputVal(e.target.value.replace(/\D/g,"")); setInputErr(""); }}
                  onKeyDown={handleKey}
                  placeholder="Enter mobile number"
                  style={{ flex:1,height:42,borderRadius:10,border:`1.5px solid ${inputErr?C.redBorder:isReady?C.green:C.gray200}`,padding:"0 14px",fontFamily:F,fontSize:14,fontWeight:500,color:C.gray900,background:C.white,transition:"border-color .15s" }}
                />
                <button onClick={handleAdd} disabled={!isReady} style={{ height:42,padding:"0 20px",borderRadius:10,background:isReady?C.blue:C.gray200,border:"none",color:isReady?"#fff":C.gray400,fontSize:13,fontWeight:700,fontFamily:F,cursor:isReady?"pointer":"default",transition:"background .15s",flexShrink:0 }}>Add</button>
              </div>
              {inputErr&&<div style={{ marginTop:6,fontSize:11.5,color:C.red,display:"flex",alignItems:"center",gap:4 }}><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke={C.red} strokeWidth="1.2"/><path d="M6 4v2.5M6 8v.5" stroke={C.red} strokeWidth="1.2" strokeLinecap="round"/></svg>{inputErr}</div>}
            </div>
            {numbers.map((n,idx)=>(
              <div key={n.id} className="row-new" style={{ padding:"12px 16px",borderBottom:idx<numbers.length-1?`1px solid ${C.gray100}`:"none" }}>
                <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                  {/* Checkbox */}
                  <input type="checkbox" defaultChecked
                    style={{ width:17,height:17,accentColor:C.blue,flexShrink:0,cursor:"pointer" }}
                  />
                  <UserAvatar size={36} />
                  <div style={{ flex:1,minWidth:0 }}>
                    <div style={{ display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:1 }}>
                      <span style={{ fontSize:13.5,fontWeight:700,color:C.gray900 }}>{n.phone}</span>
                      <PaytmPill statusKey={n.status} />
                    </div>
                  </div>
                  <button className="rm-btn" onClick={()=>handleRemove(n.id)} style={{ background:"none",border:"none",cursor:"pointer",padding:6,flexShrink:0,marginRight:-4 }}>
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2.5 2.5l8 8M10.5 2.5l-8 8" stroke={C.gray500} strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                </div>
                <div style={{ paddingLeft:44 }}><OfferRowFull offer={n.offer} /></div>
              </div>
            ))}
            {numbers.length===0&&(
              <div style={{ padding:"16px 16px",display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
                <UserAvatar size={30} color={C.gray300} bg={C.gray50} />
                <div style={{ fontSize:12,color:C.gray300,textAlign:"center" }}>No one added yet — enter a mobile number above</div>
              </div>
            )}
          </SectionCard>

          {/* SEND CTA */}
          <div style={{ position:"sticky",bottom:16,display:"flex",flexDirection:"column",gap:6 }}>
            {numbers.length>0&&<div style={{ background:C.white,border:`1px solid ${C.gray200}`,borderRadius:10,padding:"8px 14px",fontSize:12,color:C.gray500 }}>Sending to <strong style={{ color:C.gray700 }}>{allUsers.length} {allUsers.length===1?"person":"people"}</strong> at {MERCHANT.name}</div>}
            <button className="send-btn" onClick={()=>onProceed(allUsers)} style={{ width:"100%",height:50,borderRadius:12,background:C.navy,border:"none",color:"#fff",fontSize:14.5,fontWeight:800,cursor:"pointer",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:9,boxShadow:"0 4px 20px rgba(0,41,112,0.28)",transition:"background .2s" }}>
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none"><path d="M2 8.5l12-6-5.5 6 5.5 6-12-6z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(255,255,255,0.15)"/></svg>
              Send Offer Links · {allUsers.length} {allUsers.length===1?"person":"people"}
            </button>
            <div style={{ textAlign:"center",fontSize:11,color:C.gray400 }}>Sent via WhatsApp · referral code auto-attached</div>
          </div>
        </div>
      </div>
      {showRewards && <RewardsModal onClose={()=>setShowRewards(false)} />}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   SCREEN 2 — SENDING + STATUS
═══════════════════════════════════════════════════════════ */
function Screen2({ users, onProceed, onTrack }) {
  /* Build initial state — ALL users start as "sending" including merchant */
  const [statuses,setStatuses] = useState(()=>users.map(u=>({ ...u,sendStatus:"sending",trackStatus:null })));
  const [sendPhase,setSendPhase] = useState(0); // 0=sending in progress, 1=all sent
  const sentCount = useRef(0);
  const [refreshing,setRefreshing] = useState(false);
  const [qrOpen,setQrOpen] = useState(false);
  const [addMode,setAddMode] = useState(false);
  const [addInput,setAddInput] = useState("");
  const addClean = addInput.replace(/\D/g,"");
  const isAddReady = addClean.length===10;

  /* Staggered send — fires for EVERY user including merchant (index 0) */
  useEffect(()=>{
    const total = users.length;
    users.forEach((_,i)=>{
      setTimeout(()=>{
        setStatuses(p=>p.map((u,idx)=>idx===i?{ ...u,sendStatus:"sent",trackStatus:"pending" }:u));
        sentCount.current += 1;
        if(sentCount.current===total){
          setTimeout(()=>setSendPhase(1),400);
        }
      }, 350 + i*500);
    });
  },[]);

  /* New number added on this screen — immediate send animation */
  function handleAddMore(){
    if(!isAddReady) return;
    const fmt=`${addClean.slice(0,5)} ${addClean.slice(5)}`;
    const st=detectStatus(addClean);
    const nid=Date.now();
    setStatuses(p=>[...p,{ id:nid,phone:fmt,label:fmt,status:st,offer:OFFER_MAP[st],sendStatus:"sending",trackStatus:null,isMerchant:false }]);
    setAddInput(""); setAddMode(false);
    setTimeout(()=>{
      setStatuses(p=>p.map(u=>u.id===nid?{ ...u,sendStatus:"sent",trackStatus:"pending" }:u));
    },900);
  }

  function handleRefresh(){
    setRefreshing(true);
    setTimeout(()=>{
      setStatuses(p=>p.map(u=>u.trackStatus==="pending"?{ ...u,trackStatus:Math.random()<0.42?"signed_up":"pending" }:u));
      setRefreshing(false);
    },1800);
  }

  function handleQRConfirm(userId){
    setStatuses(p=>p.map(u=>u.id===userId?{ ...u,trackStatus:"signed_up" }:u));
    setQrOpen(false);
  }

  const signedUp=statuses.filter(u=>u.trackStatus==="signed_up"||u.trackStatus==="transacted").length;
  const canProceed=signedUp>=1;
  const pendingUsers=statuses.filter(u=>u.trackStatus==="pending");
  const allSentNow = statuses.every(u=>u.sendStatus==="sent");

  /* Pass back the merchant's final track status when proceeding */
  const merchantFinalStatus = statuses.find(u=>u.isMerchant)?.trackStatus || "pending";

  return (
    <>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}@keyframes popIn{0%{opacity:0;transform:scale(.9)}65%{transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}.fade-up{animation:fadeUp .28s ease forwards}.pop-in{animation:popIn .28s cubic-bezier(.34,1.56,.64,1) forwards}`}</style>
      <div style={{ fontFamily:F,minHeight:"100vh",background:C.gray50,paddingBottom:56 }}>
        <div style={{ maxWidth:440,margin:"0 auto",padding:"0 16px" }}>

          {/* NAV */}
          <div style={{ display:"flex",alignItems:"center",gap:12,padding:"18px 0 16px" }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16,fontWeight:800,color:C.gray900 }}>Sending Offers</div>
              <div style={{ fontSize:11.5,color:C.gray400,marginTop:1 }}>{MERCHANT.name}</div>
            </div>
            <button onClick={onTrack} style={{ fontSize:12,fontWeight:700,color:C.blue,background:C.blueLight,border:`1px solid #BAD4FF`,borderRadius:8,padding:"7px 13px",cursor:"pointer",fontFamily:F,flexShrink:0 }}>Track Invites</button>
          </div>

          {/* Status banner */}
          <div style={{ background:sendPhase===0?C.blueLight:C.greenBg,border:`1px solid ${sendPhase===0?"#BAD4FF":C.greenBorder}`,borderRadius:12,padding:"13px 16px",marginBottom:14,display:"flex",alignItems:"center",gap:11,transition:"all .4s" }}>
            {sendPhase===0?(
              <><svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ animation:"spin 0.9s linear infinite",flexShrink:0 }}><circle cx="9" cy="9" r="7" stroke={C.blue} strokeWidth="1.8" strokeDasharray="20 22"/></svg><div><div style={{ fontSize:13,fontWeight:700,color:C.blue }}>Sending offer links…</div><div style={{ fontSize:11.5,color:"#4A89D4",marginTop:1 }}>WhatsApp messages going out one by one</div></div></>
            ):(
              <><svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink:0 }}><circle cx="9" cy="9" r="7" stroke={C.green} strokeWidth="1.8"/><path d="M5.5 9l2.5 2.5 4.5-4.5" stroke={C.green} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg><div><div style={{ fontSize:13,fontWeight:700,color:C.green }}>All links sent</div><div style={{ fontSize:11.5,color:"#3a9a6a",marginTop:1 }}>Use Refresh or Scan QR to check sign-ups</div></div></>
            )}
          </div>

          {/* User list */}
          <SectionCard style={{ marginBottom:12 }}>
            <CardHeader title="Invite Status" right={signedUp>0&&<span className="pop-in" style={{ background:C.greenBg,color:C.green,fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:20 }}>{signedUp} signed up</span>} />
            {statuses.map((u,idx)=>{
              const ts=u.trackStatus;
              const isSending=u.sendStatus==="sending";
              const isOK=ts==="signed_up"||ts==="transacted";
              return (
                <div key={u.id} style={{ padding:"13px 16px",borderBottom:idx<statuses.length-1?`1px solid ${C.gray100}`:"none" }}>
                  <div style={{ display:"flex",alignItems:"center",gap:11 }}>
                    {/* Avatar with spinning ring while sending */}
                    <div style={{ position:"relative",flexShrink:0 }}>
                      {u.isMerchant?<InitialsAvatar name={u.label} size={36}/>:<UserAvatar size={36}/>}
                      {isSending&&<div style={{ position:"absolute",inset:-4,borderRadius:"50%",border:`2px solid ${C.blue}`,borderTopColor:"transparent",animation:"spin 0.85s linear infinite" }}/>}
                      {isOK&&<div style={{ position:"absolute",bottom:-2,right:-2,width:13,height:13,borderRadius:"50%",background:C.green,border:`2px solid ${C.white}`,display:"flex",alignItems:"center",justifyContent:"center" }}><svg width="7" height="7" viewBox="0 0 7 7" fill="none"><path d="M1.2 3.5l1.8 1.8 2.8-2.8" stroke="#fff" strokeWidth="1.1" strokeLinecap="round"/></svg></div>}
                    </div>

                    {/* Name + status pill */}
                    <div style={{ flex:1,minWidth:0 }}>
                      <div style={{ display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginBottom:3 }}>
                        <span style={{ fontSize:13.5,fontWeight:700,color:C.gray900 }}>{u.isMerchant?u.label:u.phone}</span>
                        {u.isMerchant&&<span style={{ fontSize:10,background:C.gray100,color:C.gray500,padding:"1px 6px",borderRadius:8,fontWeight:600 }}>Owner</span>}
                        {ts&&<TrackPill status={ts}/>}
                        {!ts&&isSending&&<span style={{ fontSize:11.5,color:C.blue,fontWeight:600 }}>Sending…</span>}
                      </div>
                    </div>

                    {/* Offer badge right-aligned — visible once sent */}
                    {!isSending&&(
                      <OfferBadge offer={u.offer||OFFER_MAP[u.status]||OFFER_MAP.new} />
                    )}

                    {isOK&&<svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink:0,marginLeft:4 }}><circle cx="7.5" cy="7.5" r="6.5" fill={C.greenBg} stroke={C.greenBorder}/><path d="M4.5 7.5l2.5 2.5 3.5-4" stroke={C.green} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                </div>
              );
            })}
          </SectionCard>

          {/* Add more */}
          {sendPhase===1&&(
            <div className="fade-up" style={{ marginBottom:16 }}>
              <SectionCard>
                <button onClick={()=>setAddMode(!addMode)} style={{ width:"100%",padding:"13px 16px",display:"flex",alignItems:"center",gap:10,background:"none",border:"none",cursor:"pointer",fontFamily:F }}>
                  <div style={{ width:28,height:28,borderRadius:8,background:C.blueLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}><svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M2 6.5h9" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/></svg></div>
                  <span style={{ fontSize:13.5,fontWeight:600,color:C.gray700,flex:1,textAlign:"left" }}>Add more people</span>
                  <svg style={{ transform:addMode?"rotate(180deg)":"none",transition:"transform .2s",flexShrink:0 }} width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke={C.gray400} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                {addMode&&(
                  <div style={{ padding:"0 16px 14px",borderTop:`1px solid ${C.gray100}` }}>
                    <div style={{ display:"flex",gap:8,paddingTop:12 }}>
                      <input type="tel" maxLength={10} value={addInput} onChange={e=>setAddInput(e.target.value.replace(/\D/g,""))} onKeyDown={e=>e.key==="Enter"&&handleAddMore()} placeholder="Enter mobile number"
                        style={{ flex:1,height:42,borderRadius:10,border:`1.5px solid ${isAddReady?C.green:C.gray200}`,padding:"0 14px",fontFamily:F,fontSize:14,fontWeight:500,color:C.gray900,background:C.white,outline:"none",transition:"border-color .15s" }}/>
                      <button onClick={handleAddMore} style={{ height:42,padding:"0 18px",borderRadius:10,background:isAddReady?C.blue:C.gray200,border:"none",color:isAddReady?"#fff":C.gray400,fontSize:13,fontWeight:700,cursor:isAddReady?"pointer":"default",fontFamily:F }}>Add</button>
                    </div>
                  </div>
                )}
              </SectionCard>
            </div>
          )}

          {/* Bottom CTAs */}
          {sendPhase===1&&(
            <div className="fade-up" style={{ position:"sticky",bottom:16,display:"flex",flexDirection:"column",gap:8 }}>
              <div style={{ display:"flex",gap:8 }}>
                <button onClick={handleRefresh} disabled={refreshing} style={{ flex:1,height:44,borderRadius:11,background:C.white,border:`1.5px solid ${C.gray200}`,color:refreshing?C.gray400:C.gray700,fontSize:13,fontWeight:600,cursor:refreshing?"not-allowed":"pointer",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:7 }}>
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ animation:refreshing?"spin 0.9s linear infinite":"none",flexShrink:0 }}><path d="M3 7.5a4.5 4.5 0 104.5-4.5H5" stroke={refreshing?C.gray400:C.blue} strokeWidth="1.5" strokeLinecap="round"/><path d="M5 5.5L3 3l2-2" stroke={refreshing?C.gray400:C.blue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {refreshing?"Refreshing…":"Refresh Status"}
                </button>
                <button onClick={()=>pendingUsers.length>0&&setQrOpen(true)} disabled={pendingUsers.length===0} style={{ flex:1,height:44,borderRadius:11,background:C.white,border:`1.5px solid ${C.gray200}`,color:pendingUsers.length===0?C.gray300:C.gray700,fontSize:13,fontWeight:600,cursor:pendingUsers.length===0?"not-allowed":"pointer",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:7,opacity:pendingUsers.length===0?0.55:1 }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke={pendingUsers.length===0?C.gray300:C.blue} strokeWidth="1.2"/><rect x="8" y="1" width="5" height="5" rx="1" stroke={pendingUsers.length===0?C.gray300:C.blue} strokeWidth="1.2"/><rect x="1" y="8" width="5" height="5" rx="1" stroke={pendingUsers.length===0?C.gray300:C.blue} strokeWidth="1.2"/><rect x="9" y="9" width="1.5" height="1.5" rx=".3" fill={pendingUsers.length===0?C.gray300:C.blue}/><rect x="11" y="9" width="1.5" height="1.5" rx=".3" fill={pendingUsers.length===0?C.gray300:C.blue}/><rect x="9" y="11" width="1.5" height="1.5" rx=".3" fill={pendingUsers.length===0?C.gray300:C.blue}/><rect x="11" y="11" width="1.5" height="1.5" rx=".3" fill={pendingUsers.length===0?C.gray300:C.blue}/></svg>
                  Scan Paytm QR
                </button>
              </div>
              <button onClick={canProceed?()=>onProceed(merchantFinalStatus):undefined} disabled={!canProceed} style={{ width:"100%",height:50,borderRadius:12,background:canProceed?C.navy:C.gray200,border:"none",color:canProceed?"#fff":C.gray400,fontSize:14.5,fontWeight:800,cursor:canProceed?"pointer":"not-allowed",fontFamily:F,display:"flex",alignItems:"center",justifyContent:"center",gap:9,boxShadow:canProceed?"0 4px 20px rgba(0,41,112,0.28)":"none",transition:"all .25s" }}>
                {canProceed?(<><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.3"/><path d="M5 8l2.5 2.5L11 5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>Proceed — {signedUp} signed up</>):(<><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="3.5" y="6.5" width="7" height="5.5" rx="1.2" stroke={C.gray400} strokeWidth="1.2"/><path d="M5.5 6.5V5a2 2 0 014 0v1.5" stroke={C.gray400} strokeWidth="1.2" strokeLinecap="round"/></svg>Waiting for sign-up</>)}
              </button>
              {!canProceed&&<div style={{ textAlign:"center",fontSize:11.5,color:C.gray400 }}>Use Refresh or Scan QR to verify sign-ups</div>}
            </div>
          )}
        </div>
      </div>
      {qrOpen&&<QRModal pendingUsers={pendingUsers} onClose={()=>setQrOpen(false)} onConfirm={handleQRConfirm}/>}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   SCREEN 3 — TRACKER
═══════════════════════════════════════════════════════════ */
const MOCK_INVITES=[
  { id:1,  shop:"Radha Book Store",  name:"Ramesh Gupta",  phone:"98765 43210", type:"Owner",    status:"transacted", sentAt:"Today, 9:41 AM"    },
  { id:2,  shop:"Radha Book Store",  name:"",              phone:"91234 56789", type:"Staff",    status:"signed_up",  sentAt:"Today, 9:42 AM"    },
  { id:3,  shop:"Radha Book Store",  name:"",              phone:"99887 76655", type:"Customer", status:"pending",    sentAt:"Today, 9:43 AM"    },
  { id:4,  shop:"Sharma Kirana",     name:"Deepak Sharma", phone:"87654 32109", type:"Owner",    status:"transacted", sentAt:"Yesterday, 2:10 PM"},
  { id:5,  shop:"Sharma Kirana",     name:"",              phone:"76543 21098", type:"Staff",    status:"signed_up",  sentAt:"Yesterday, 2:11 PM"},
  { id:6,  shop:"Sharma Kirana",     name:"",              phone:"65432 10987", type:"Customer", status:"pending",    sentAt:"Yesterday, 2:14 PM"},
  { id:7,  shop:"Gupta Pharmacy",    name:"Anita Gupta",   phone:"54321 09876", type:"Owner",    status:"signed_up",  sentAt:"Mar 18, 11:05 AM" },
  { id:8,  shop:"Gupta Pharmacy",    name:"",              phone:"43210 98765", type:"Staff",    status:"pending",    sentAt:"Mar 18, 11:06 AM" },
  { id:9,  shop:"Mehta Electronics", name:"Vijay Mehta",   phone:"32109 87654", type:"Owner",    status:"transacted", sentAt:"Mar 17, 4:30 PM"  },
  { id:10, shop:"Mehta Electronics", name:"",              phone:"21098 76543", type:"Staff",    status:"pending",    sentAt:"Mar 17, 4:32 PM"  },
  { id:11, shop:"Patel Mobile",      name:"Suresh Patel",  phone:"10987 65432", type:"Owner",    status:"pending",    sentAt:"Mar 16, 3:00 PM"  },
  { id:12, shop:"Patel Mobile",      name:"",              phone:"98761 23456", type:"Customer", status:"signed_up",  sentAt:"Mar 16, 3:02 PM"  },
];

function TrackDashboard({ onBack }) {
  const [filter,setFilter]=useState("all");
  const filtered=filter==="all"?MOCK_INVITES:MOCK_INVITES.filter(i=>i.status===filter);
  const total=MOCK_INVITES.length, pending=MOCK_INVITES.filter(i=>i.status==="pending").length, signedUp=MOCK_INVITES.filter(i=>i.status==="signed_up").length, transacted=MOCK_INVITES.filter(i=>i.status==="transacted").length;
  const tabs=[
    { key:"all",        label:"All",            count:total,      activeColor:C.navy    },
    { key:"pending",    label:"Yet to Sign Up", count:pending,    activeColor:C.gray700 },
    { key:"signed_up",  label:"Signed Up",      count:signedUp,   activeColor:C.green   },
    { key:"transacted", label:"Transacted",     count:transacted, activeColor:C.purple  },
  ];
  const typeColors={ Owner:[C.blueLight,C.blue], Staff:[C.greenBg,C.green], Customer:[C.amberBg,C.amber] };

  return (
    <div style={{ fontFamily:F,minHeight:"100vh",background:C.gray50,paddingBottom:48 }}>
      <div style={{ maxWidth:440,margin:"0 auto",padding:"0 16px" }}>
        <div style={{ display:"flex",alignItems:"center",gap:12,padding:"18px 0 16px" }}>
          <button onClick={onBack} style={{ width:36,height:36,borderRadius:9,border:`1px solid ${C.gray200}`,background:C.white,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8l4 4" stroke={C.gray500} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:16,fontWeight:800,color:C.gray900 }}>Track Your Invites</div>
            <div style={{ fontSize:11.5,color:C.gray400,marginTop:1 }}>All Shops</div>
          </div>
        </div>

        {/* Summary card */}
        <div style={{ background:`linear-gradient(135deg,${C.navy} 0%,#00419E 60%,${C.blue} 100%)`,borderRadius:16,padding:"18px 20px 20px",marginBottom:14,position:"relative",overflow:"hidden" }}>
          <svg style={{ position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none" }} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><circle cx="360" cy="-20" r="110" fill="rgba(255,255,255,0.03)"/><circle cx="380" cy="180" r="80" fill="rgba(0,185,241,0.04)"/></svg>
          <div style={{ position:"relative",zIndex:1,marginBottom:18 }}>
            <div style={{ fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.5)",textTransform:"uppercase",letterSpacing:"1px",marginBottom:5 }}>Links Sent</div>
            <div style={{ display:"flex",alignItems:"baseline",gap:10 }}>
              <span style={{ fontSize:48,fontWeight:900,color:"#fff",lineHeight:1 }}>{total}</span>
            </div>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,position:"relative",zIndex:1 }}>
            {[
              { label:"Yet to Sign Up",value:pending,   pct:Math.round(pending/total*100),   bg:"rgba(255,255,255,0.07)",color:"rgba(255,255,255,0.75)",bar:"rgba(255,255,255,0.4)" },
              { label:"Signed Up",     value:signedUp,  pct:Math.round(signedUp/total*100),  bg:"rgba(0,145,74,0.18)",   color:"#6EE7B7",               bar:"#6EE7B7"              },
              { label:"Transacted",    value:transacted,pct:Math.round(transacted/total*100),bg:"rgba(124,58,237,0.18)", color:"#C4B5FD",               bar:"#C4B5FD"              },
            ].map(s=>(
              <div key={s.label} style={{ background:s.bg,borderRadius:11,padding:"11px 13px" }}>
                <div style={{ fontSize:26,fontWeight:900,color:s.color,lineHeight:1,marginBottom:4 }}>{s.value}</div>
                <div style={{ fontSize:10,fontWeight:600,color:"rgba(255,255,255,0.4)",lineHeight:1.35,marginBottom:7 }}>{s.label}</div>
                <div style={{ height:3,background:"rgba(255,255,255,0.1)",borderRadius:100 }}><div style={{ height:"100%",width:`${s.pct}%`,background:s.bar,borderRadius:100 }}/></div>
                <div style={{ fontSize:10,color:"rgba(255,255,255,0.3)",marginTop:3 }}>{s.pct}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter tabs */}
        <div style={{ display:"flex",gap:6,marginBottom:12,overflowX:"auto",paddingBottom:2 }}>
          {tabs.map(f=>(
            <button key={f.key} onClick={()=>setFilter(f.key)} style={{ padding:"6px 13px",borderRadius:20,border:`1.5px solid ${filter===f.key?f.activeColor:C.gray200}`,background:filter===f.key?f.activeColor:"transparent",fontFamily:F,fontSize:12,fontWeight:700,color:filter===f.key?"#fff":C.gray500,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,display:"flex",alignItems:"center",gap:6,transition:"all .15s" }}>
              {f.label}<span style={{ background:filter===f.key?"rgba(255,255,255,0.18)":C.gray100,color:filter===f.key?"#fff":C.gray500,fontSize:10,fontWeight:700,padding:"0px 6px",borderRadius:10,minWidth:18,textAlign:"center" }}>{f.count}</span>
            </button>
          ))}
        </div>

        {/* List */}
        <SectionCard>
          <CardHeader title={filter==="all"?"All Invites":tabs.find(t=>t.key===filter)?.label||""} right={<span style={{ fontSize:12,color:C.gray400,fontWeight:500 }}>{filtered.length} records</span>} />
          {filtered.length===0&&<div style={{ padding:"28px 16px",textAlign:"center" }}><div style={{ fontSize:12,color:C.gray300 }}>No invites in this category</div></div>}
          {filtered.map((inv,idx)=>{
            const ts=TRACK_STATUS[inv.status]||TRACK_STATUS.pending;
            const [avBg,avColor]=typeColors[inv.type]||[C.blueLight,C.blue];
            const displayName=inv.name||inv.phone;
            const showPhone=inv.name&&inv.name.length>0;
            /* Sub-text: phone (if named) · type · shop — sentAt moves to top-right */
            const subParts=[];
            if(showPhone) subParts.push(inv.phone);
            subParts.push(inv.type);
            subParts.push(inv.shop);
            return (
              <div key={inv.id} style={{ display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderBottom:idx<filtered.length-1?`1px solid ${C.gray100}`:"none" }}>
                {inv.name?(
                  <div style={{ width:36,height:36,borderRadius:"50%",background:avBg,border:`1.5px solid ${avColor}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:avColor,flexShrink:0 }}>
                    {inv.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                  </div>
                ):(
                  <UserAvatar size={36} color={avColor} bg={avBg} />
                )}
                <div style={{ flex:1,minWidth:0 }}>
                  {/* Top row: name/phone + status pill + timestamp top-right */}
                  <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:6,marginBottom:3 }}>
                    <div style={{ display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",flex:1,minWidth:0 }}>
                      <span style={{ fontSize:13.5,fontWeight:700,color:C.gray900 }}>{displayName}</span>
                      <span style={{ background:ts.bg,border:`1px solid ${ts.border}`,color:ts.color,fontSize:11,fontWeight:600,padding:"2px 9px",borderRadius:20,whiteSpace:"nowrap" }}>{ts.label}</span>
                    </div>
                    <span style={{ fontSize:11,color:C.gray400,whiteSpace:"nowrap",flexShrink:0,marginTop:2 }}>{inv.sentAt}</span>
                  </div>
                  <div style={{ fontSize:11.5,color:C.gray400 }}>{subParts.join(" · ")}</div>
                </div>
              </div>
            );
          })}
        </SectionCard>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [screen,setScreen] = useState("home");
  const [sentUsers,setSentUsers] = useState([]);
  const [taskUnlocked,setTaskUnlocked] = useState(false);
  const [merchantTrackStatus,setMerchantTrackStatus] = useState(null); // null = link not sent yet
  const prevScreen = useRef("home");

  function goTrack(){ prevScreen.current=screen; setScreen("track"); }
  function handleProceed(merchantStatus){
    setTaskUnlocked(true);
    setMerchantTrackStatus(merchantStatus); // persist merchant's final track status back to home
    setSentUsers([]);
    setScreen("home");
  }

  if(screen==="track") return <TrackDashboard onBack={()=>setScreen(prevScreen.current==="sending"?"sending":"home")} />;
  if(screen==="sending") return <Screen2 users={sentUsers} onProceed={handleProceed} onTrack={goTrack} />;
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <Screen1
        onProceed={u=>{ setSentUsers(u); setScreen("sending"); }}
        onTrack={goTrack}
        taskUnlocked={taskUnlocked}
        merchantTrackStatus={merchantTrackStatus}
      />
    </>
  );
}
