// Met à jour le classement ASCR Seniors 1 (District 1 - Groupe C) depuis live.newsouest.fr
// Exécuté chaque lundi par .github/workflows/weekly-refresh.yml
const PAGE_URL = "https://live.newsouest.fr/sports/foot-district-35-bis/35-division-1-groupe-c-";
const TEAM = "AS CHEMINOTS RENNAIS";
const FILE = "data/ascr.js";

function stripTags(html) {
  return html.replace(/<[^>]+>/g, "").trim();
}

function parseStandings(html) {
  const table = html.match(/<table class="classementWeb">[\s\S]*?<\/table>/);
  if (!table) throw new Error("table classementWeb introuvable");
  const rows = table[0].match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
  const out = [];
  for (const row of rows) {
    const cells = (row.match(/<td[^>]*>[\s\S]*?<\/td>/g) || []).map(stripTags);
    if (cells.length >= 11 && /^\d+$/.test(cells[0])) {
      out.push({
        rang: parseInt(cells[0], 10),
        equipe: cells[1],
        pts: parseInt(cells[2], 10),
        j: parseInt(cells[3], 10),
        g: parseInt(cells[4], 10),
        n: parseInt(cells[5], 10),
        p: parseInt(cells[6], 10),
        bp: parseInt(cells[8], 10),
        bc: parseInt(cells[9], 10)
      });
    }
  }
  return out;
}

function parseScorers(html) {
  const table = html.match(/<table class="classement-joueur">[\s\S]*?<\/table>/);
  if (!table) return [];
  const rows = table[0].match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
  const out = [];
  for (const row of rows) {
    const name = row.match(/<span>([^<]+)<\/span><hr\/><span class="nom">([^<]+)<\/span>/);
    const goals = row.match(/<td><h6>(\d+)<\/h6><\/td>/);
    const team = row.match(/<span class="team">([^<]+)<\/span>/);
    if (name && goals && team) {
      out.push({ nom: name[1] + " " + name[2], buts: parseInt(goals[1], 10), equipe: team[1] });
    }
  }
  return out;
}

function rankLabel(r) {
  return r === 1 ? "1er" : r + "e";
}

async function main() {
  const res = await fetch(PAGE_URL, { headers: { "User-Agent": "sport-job-radar-weekly-bot" } });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const html = await res.text();

  const standings = parseStandings(html);
  const me = standings.find((s) => s.equipe === TEAM);
  if (!me) throw new Error(TEAM + " introuvable dans le classement");
  const leader = standings[0];

  const scorers = parseScorers(html).slice(0, 10);
  const mine = scorers.filter((s) => s.equipe === TEAM);
  let scorerLine = "";
  if (mine.length > 0) {
    const best = mine[0];
    const bestRank = scorers.indexOf(best) + 1;
    scorerLine = " Meilleur buteur du club : " + best.nom + " (" + best.buts + " buts, " +
      rankLabel(bestRank) + " du groupe) ; " + mine.length + " joueur(s) du club dans le top 10.";
  }

  const gap = leader.equipe === TEAM ? 0 : leader.pts - me.pts;
  const rangTxt = rankLabel(me.rang);
  const resume =
    me.pts + " pts en " + me.j + " j. (" + me.g + "V-" + me.n + "N-" + me.p + "D, " +
    me.bp + " bp / " + me.bc + " bc). Leader : " + leader.equipe + " (" + leader.pts + " pts)" +
    (gap > 0 ? ", écart : " + gap + " pt" + (gap > 1 ? "s" : "") + "." : " — c'est nous.") + scorerLine;

  const fs = await import("node:fs");
  let data = fs.readFileSync(FILE, "utf8");

  const today = new Date().toLocaleDateString("fr-CA", { timeZone: "Europe/Paris" });

  const rangRe = /(rang: )"[^"]*"/;
  const resumeRe = /(resume: )"[^"]*"/;
  const majRe = /(maj: )"[^"]*"/;
  const oldRang = (data.match(rangRe) || [])[0];
  const oldResume = (data.match(resumeRe) || [])[0];
  const oldMaj = (data.match(majRe) || [])[0];
  if (!oldRang || !oldResume || !oldMaj) throw new Error("champs rang/resume/maj introuvables dans " + FILE);

  const newRang = 'rang: "' + rangTxt + '"';
  const newResume = 'resume: "' + resume + '"';
  const newMaj = 'maj: "' + today + '"';

  if (oldRang === newRang && oldResume === newResume && oldMaj === newMaj) {
    console.log("Classement ASCR deja a jour (" + rangTxt + ", " + me.pts + " pts) — rien a changer");
    return;
  }

  data = data.replace(rangRe, '$1"' + rangTxt + '"');
  data = data.replace(resumeRe, '$1"' + resume + '"');
  data = data.replace(majRe, '$1"' + today + '"');
  fs.writeFileSync(FILE, data);
  console.log("Classement ASCR mis a jour : " + rangTxt + ", " + me.pts + " pts en " + me.j + " j. (au " + today + ")");
}

main().catch((e) => {
  console.error("ERREUR: " + e.message);
  process.exit(1);
});
