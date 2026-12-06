/* Reads loads, trucks and news from the database once the admin has imported them. */
import { configured, db, onUser } from "./auth.js";
import { collection, getDocs, getDoc, doc, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const toLoad = (id, d) => ({ id, region: d.region, status: d.status === "Pending" ? "Assigned" : d.status === "Completed" ? "Closed" : "Open", show: d.status !== "Draft",
  posted: d.posted || "", cargo: d.cargo || "", tonnes: d.tonnes || "", truck: d.truck || "", from: d.from || "", to: d.to || "", payment: d.payment || "", totalLoads: d.totalLoads || "", rate: d.rate || "", note: d.note || "" });
const toTruck = (id, d) => ({ id, type: d.type, hidden: d.status === "Hidden", status: d.status === "On Route" ? "Pending" : d.status === "Unavailable" ? "Busy" : d.status || "Available",
  truck: d.title || "", going: d.going || "", rate: d.rate || "To be agreed", company: d.company || "" });
const toNews = (id, d) => ({ id, date: d.date || "", category: d.category || "", title: d.title || "", summary: d.summary || "", body: d.body || "", image: d.imageUrl || "",
  source: d.sourceUrl ? { name: d.sourceName || "link", url: d.sourceUrl } : undefined });

export async function fetchData(names) {
  if (!configured) return null;
  let seeded = false;
  try { const m = await getDoc(doc(db, "meta", "state")); seeded = m.exists() && m.data().seeded === true; } catch (e) { return null; }
  if (!seeded) return null;                       // not imported yet: keep the built-in data
  const out = {};
  if (names.includes("news")) {
    const s = await getDocs(query(collection(db, "news"), where("status", "==", "Published")));
    out.news = s.docs.map(d => toNews(d.id, d.data()));
  }
  if (names.includes("loads") || names.includes("trucks")) {
    const user = await new Promise(res => { let done = false; onUser(u => { if (!done) { done = true; res(u); } }); });
    if (!user) return out;                        // these pages need a login anyway
    if (names.includes("loads")) out.loads = (await getDocs(collection(db, "loads"))).docs.map(d => toLoad(d.id, d.data()));
    if (names.includes("trucks")) out.trucks = (await getDocs(collection(db, "trucks"))).docs.map(d => toTruck(d.id, d.data())).filter(t => !t.hidden);
  }
  return out;
}
