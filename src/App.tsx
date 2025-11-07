import { useState } from "react";
import { askCheri } from "./cheri/CheriBrain";
import { useStore } from "./state/store";
import { ReasonCard } from "./components/ReasonCard";

export default function App() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<{ role:"user"|"cheri"; text:string }[]>([]);
  const autonomy = useStore(s => s.autonomy);
  const setAutonomy = useStore(s => s.setAutonomy);

  async function send() {
    if (!input.trim()) return;
    const user = input;
    setChat(c => [...c, {role:"user", text:user}]);
    setInput("");
    try {
      const { text } = await askCheri(user, autonomy);
      setChat(c => [...c, {role:"cheri", text}]);
    } catch (e:any) {
      setChat(c => [...c, {role:"cheri", text:`(error) ${e.message}`}]);
    }
  }

  return (
    <div style={{minHeight:"100vh", background:"#111", color:"#eee", fontFamily:"Inter, system-ui", padding:24}}>
      <h1 style={{fontSize:36, marginBottom:8}}>🍒 CherryType v1</h1>

      <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:16}}>
        <label>Autonomy: {autonomy}%</label>
        <input type="range" min={0} max={100} value={autonomy}
               onChange={e=>setAutonomy(parseInt(e.target.value))}/>
      </div>

      <div style={{maxWidth:800}}>
        {chat.map((m,i)=>(
          <div key={i} style={{margin:"10px 0"}}>
            <b>{m.role === "user" ? "You" : "Cheri"}:</b> {m.text}
            {m.role==="cheri" && /should|recommend|change|try/i.test(m.text) && (
              <ReasonCard title="Reasoning" items={[
                "Action makes progress visible",
                "Low-risk and reversible",
                "Improves readability for most manuscripts"
              ]}/>
            )}
          </div>
        ))}
      </div>

      <div style={{display:"flex", gap:8, marginTop:16, maxWidth:800}}>
        <input
          style={{flex:1, padding:10, borderRadius:8, border:"1px solid rgba(255,255,255,0.12)", background:"#1a1a1a", color:"#eee"}}
          placeholder="Ask Cheri something…"
          value={input}
          onChange={e=>setInput(e.target.value)}
          onKeyDown={e=> e.key==="Enter" ? send() : null}
        />
        <button onClick={send}
          style={{padding:"10px 14px", borderRadius:8, background:"#18181b", color:"#fff",
                  border:"1px solid rgba(255,255,255,0.12)", cursor:"pointer"}}>Send</button>
      </div>
    </div>
  );
}
