// A calculadora está em calculadora.cripto.json, cifrada com AES-256-GCM.
// A chave sai do login e da senha (PBKDF2). Nem a senha nem a chave estão neste repositório.
(async () => {
const $ = i => document.getElementById(i), KEY = "cspa-chave";
const aviso = t => { $("aviso").textContent = t || ""; $("aviso").hidden = !t; };
const de64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), em64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
let pacote;
const pega = async () => pacote ||= await fetch("calculadora.cripto.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw new TypeError(); return r.json(); });

async function deriva(p, login, senha) {
  const e = new TextEncoder(), m = await crypto.subtle.importKey("raw", e.encode(login.trim().toLowerCase().normalize("NFC") + "\n" + senha.trim().normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: de64(p.sal), iterations: p.voltas }, m, 256);
}
async function abre(p, chave) { // falha se a chave estiver errada ou se o arquivo tiver sido alterado
  const k = await crypto.subtle.importKey("raw", chave, "AES-GCM", false, ["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: de64(p.iv) }, k, de64(p.dados))));
}
async function mostra(c) {
  $("css-entrar").remove();
  const st = document.createElement("style"); st.textContent = c.estilo; document.head.append(st);
  document.body.innerHTML = c.corpo;
  for (const js of c.scripts) await new Promise((ok, no) => {
    const s = document.createElement("script"), u = URL.createObjectURL(new Blob([js], { type: "text/javascript" }));
    s.src = u; s.onload = () => { URL.revokeObjectURL(u); ok(); }; s.onerror = no; document.body.append(s);
  });
}

if (!globalThis.crypto?.subtle) return aviso("Este navegador não consegue abrir a calculadora. Use uma versão atual do Chrome, Edge, Firefox ou Safari.");
$("f").addEventListener("submit", async e => {
  e.preventDefault(); aviso();
  const login = $("login").value, senha = $("senha").value;
  if (!login.trim() || !senha.trim()) return aviso("Preencha o login e a senha.");
  $("vai").disabled = true; $("vai").textContent = "Abrindo…";
  let c;
  try {
    const p = await pega(), chave = await deriva(p, login, senha);
    c = await abre(p, chave);
    try { sessionStorage.setItem(KEY, em64(chave)); } catch {} // some ao fechar a aba ou clicar em Sair
  } catch (x) { aviso(x instanceof TypeError ? "Sem conexão. Tente de novo." : "Login ou senha incorretos."); }
  if (c) return mostra(c);
  $("vai").disabled = false; $("vai").textContent = "Entrar";
});
// Recarregar a página na mesma aba não pede a senha de novo.
let salva; try { salva = sessionStorage.getItem(KEY); } catch {}
if (salva) { let c; try { c = await abre(await pega(), de64(salva)); } catch { try { sessionStorage.removeItem(KEY); } catch {} } if (c) mostra(c); }
})();
