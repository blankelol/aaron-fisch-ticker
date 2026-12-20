export const dynamic = "force-dynamic";
export default async function Login({ searchParams }) {
  const sp = await searchParams;
  const falsch = sp?.falsch;
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,
      background:"radial-gradient(circle at 50% 20%,#1572b6,#04122e 70%)",color:"#fff",fontFamily:"system-ui,sans-serif"}}>
      <form method="POST" action="/api/login" style={{width:"100%",maxWidth:380,background:"rgba(255,255,255,.08)",
        border:"1px solid rgba(255,255,255,.18)",borderRadius:20,padding:28,textAlign:"center"}}>
        <div style={{fontSize:56}}>🐟</div>
        <h1 style={{margin:"8px 0 4px",fontSize:24}}>Geheimer Fisch-Ticker</h1>
        <p style={{opacity:.75,margin:"0 0 20px",fontSize:15}}>Zutritt nur für zugelassene Angler.</p>
        <input name="password" type="password" placeholder="Passwort" autoFocus required
          style={{width:"100%",boxSizing:"border-box",padding:"14px 16px",borderRadius:12,border:"none",fontSize:16,marginBottom:12}} />
        <button type="submit" style={{width:"100%",padding:14,borderRadius:12,border:"none",fontSize:16,fontWeight:700,
          background:"#ffd23f",color:"#04122e",cursor:"pointer"}}>Rein ins Aquarium</button>
        {falsch && <p style={{color:"#ff8a8a",marginTop:14}}>Falsches Passwort. Blubb.</p>}
      </form>
    </main>
  );
}
