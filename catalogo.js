// Edite somente os campos abaixo para configurar os lançamentos.
const CONFIG = { sugestoes: "", contato: "", artistLinks: {} };
const DATA = { artistLinks: CONFIG.artistLinks, tracks: [{
 slug: "o-mundo-inteiro-era-silencio", title: "O mundo inteiro era silêncio",
 description: "Uma canção sobre solidão, pertencimento e conexões inesperadas.",
 emotions: ["Solidão", "Pertencimento", "Transformação", "Reconexão"],
 intensity: "2 — Delicada e envolvente", genres: ["Indie Folk", "Pop Folk"], rhythms: ["Acústico", "Balada"],
 atmosphere: "Intimista e contemplativa", duration: "", releaseDate: "", credits: "",
 cover: "solidao.webp", status: "Em produção", published: false, rightsReviewed: false,
 primary: "Spotify", links: {"Spotify":"", "Apple Music":"", "Deezer":"", "YouTube Music":"", "Amazon Music":""},
 youtube: "", evaluation: "", evaluationEntries: {track:"", stars:""}
}] };
// Para publicar: confirme os direitos, preencha os links e altere published e rightsReviewed para true.
// evaluation: URL pública do Google Forms; evaluationEntries: IDs entry.123 dos campos título e nota.
function official(url, hosts){try{const u=new URL(url);return u.protocol==='https:' && !u.username && !u.password && hosts.some(h=>u.hostname===h||u.hostname.endsWith('.'+h))?u.href:null}catch{return null}}
const hostsByPlatform={"Spotify":["spotify.com"],"Apple Music":["music.apple.com"],"Deezer":["deezer.com"],"YouTube Music":["music.youtube.com"],"Amazon Music":["music.amazon.com","music.amazon.com.br","amazon.com","amazon.com.br"]};
function external(el,label,url,hosts){const href=official(url,hosts);if(!href)return false;const a=document.createElement('a');a.className='btn';a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label+' ↗';el.append(a);return true}
