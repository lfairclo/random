// Checks the live leaderboard: node firebase/check.mjs
// Makes two throwaway players, tries what should and shouldn't be allowed, then deletes them. Needs Node 18 or later.
import {readFileSync} from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const [, project, key] = html.match(/const BOARD = \{project: "([^"]*)", key: "([^"]*)"\}/) || [];
if (!project || !key) { console.error("BOARD in index.html isn't filled in yet."); process.exit(1); }
const DOCS = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;
const json = {"Content-Type": "application/json", Referer: "https://lfairclo.github.io/random/"};
let bad = 0;
const check = (what, got, want) => { const ok = [want].flat().includes(got); if (!ok) bad++; console.log(ok ? "ok  " : "FAIL", what, ok ? "" : `(got ${got}, wanted ${want})`); };
async function signUp() {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${key}`, {method: "POST", headers: json, body: '{"returnSecureToken":true}'}), j = await r.json();
  if (!r.ok) { console.error("Anonymous sign-in failed:", j.error?.message); process.exit(1); }
  return j;
}
const call = async (method, name, user, body) => (await fetch(`${DOCS}/players/${name}`, {method, headers: {...json, ...(user && {Authorization: `Bearer ${user.idToken}`})}, body: body && JSON.stringify(body)})).status;
const player = (name, user, more = {}) => ({fields: {name: {stringValue: name}, uid: {stringValue: user.localId}, points: {integerValue: "130"}, count: {integerValue: "2"}, cities: {integerValue: "1"}, look: {stringValue: "{}"}, ...more}});
const a = await signUp(), b = await signUp(), name = "Check-" + Math.random().toString(36).slice(2, 10), k = name.toLowerCase();
try {
  check("a missing player is not found", await call("GET", k), 404);
  check("can't write without signing in", await call("PATCH", k, null, player(name, a)), [401, 403]);
  check("can't write as someone else", await call("PATCH", k, b, player(name, a)), 403);
  check("the name must match its address", await call("PATCH", k, a, player("Other-name", a)), 403);
  check("points can't be negative", await call("PATCH", k, a, player(name, a, {points: {integerValue: "-5"}})), 403);
  check("points can't be text", await call("PATCH", k, a, player(name, a, {points: {stringValue: "9"}})), 403);
  check("no extra fields", await call("PATCH", k, a, player(name, a, {extra: {stringValue: "x"}})), 403);
  check("can join", await call("PATCH", k, a, player(name, a)), 200);
  check("anyone can look up a name", await call("GET", k), 200);
  check("nobody can list everyone", (await fetch(`${DOCS}/players`, {headers: json})).status, 403);
  check("can update your own score", await call("PATCH", k, a, player(name, a, {points: {integerValue: "200"}})), 200);
  check("can't take someone's name", await call("PATCH", k, b, player(name, b)), 403);
  check("can't delete someone else", await call("DELETE", k, b), 403);
  const r = await (await fetch(`${DOCS}:batchGet`, {method: "POST", headers: json, body: JSON.stringify({documents: [`projects/${project}/databases/(default)/documents/players/${k}`]})})).json();
  check("following works", r[0]?.found?.fields?.points?.integerValue, "200");
  const rank = (method, who, user, fields) => fetch(`${DOCS}/ranks/${who}`, {method, headers: {...json, Authorization: `Bearer ${user.idToken}`}, body: fields && JSON.stringify({fields})}).then(r => r.status);
  check("can send your points for the ranking", await rank("PATCH", a.localId, a, {points: {integerValue: "200"}}), 200);
  check("can't send points for someone else", await rank("PATCH", a.localId, b, {points: {integerValue: "0"}}), 403);
  check("no names in the ranking", await rank("PATCH", a.localId, a, {points: {integerValue: "200"}, name: {stringValue: name}}), 403);
  const q = await (await fetch(`${DOCS}:runAggregationQuery`, {method: "POST", headers: json, body: JSON.stringify({structuredAggregationQuery: {structuredQuery: {from: [{collectionId: "ranks"}], where: {fieldFilter: {field: {fieldPath: "points"}, op: "GREATER_THAN", value: {integerValue: "199"}}}}, aggregations: [{alias: "n", count: {}}]}})})).json();
  check("the ranking can be counted", Number(q[0]?.result?.aggregateFields?.n?.integerValue) >= 1, true);
  check("can't delete someone else's points", await rank("DELETE", a.localId, b), 403);
  check("can delete your own points", await rank("DELETE", a.localId, a), 200);
} finally {
  check("can leave", await call("DELETE", k, a), 200);
  for (const u of [a, b]) await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${key}`, {method: "POST", headers: json, body: JSON.stringify({idToken: u.idToken})});
}
console.log(bad ? `${bad} failed` : "All good"); process.exit(bad ? 1 : 0);
