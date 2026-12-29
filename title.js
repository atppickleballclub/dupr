// Title page shown before launch. Everyone sees the poster; hosts log in at the
// bottom to get past it. TO LAUNCH THE SITE: delete this file from GitHub.
const el=document.createElement("div");
el.id="dupr-title";
el.innerHTML=`<style>
#dupr-title{position:fixed;inset:0;z-index:40;background:#012a42;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 12px 0;overflow:auto}
#dupr-title img{display:block;max-width:100%;max-height:calc(100dvh - 70px);height:auto;width:auto;object-fit:contain;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45)}
#dupr-title .tfoot{flex:none;padding:14px 0 calc(14px + env(safe-area-inset-bottom,0px));text-align:center}
#dupr-title button{background:none;border:0;color:#9db0d3;font:600 13px/1.2 Barlow,system-ui,sans-serif;letter-spacing:.02em;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:8px 12px}
#dupr-title button:hover{color:#cbe936}
</style>
<img src="images/title.webp" alt="DUPR Rating Sessions, ATP Pickleball Club">
<div class="tfoot"><button type="button">Host log in</button></div>`;
el.querySelector("button").addEventListener("click",()=>window.dupr?.openLogin());
function sync(){
  const host=window.dupr?.isHost?.();
  if(host){ if(el.isConnected){ el.remove(); document.documentElement.style.overflow=""; } }
  else if(!el.isConnected){ document.body.appendChild(el); document.documentElement.style.overflow="hidden"; }
}
document.addEventListener("dupr-render",sync);
sync();
