import React from "react";
export function ReasonCard({ title="Reason", items=[] as string[] }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 10, padding: 12, marginTop: 8
    }}>
      <div style={{fontWeight:600, marginBottom:6}}>{title}</div>
      <ul style={{margin:0, paddingLeft:18}}>
        {items.map((it, i)=> <li key={i} style={{margin:"4px 0"}}>{it}</li>)}
      </ul>
    </div>
  );
}
