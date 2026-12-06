// Page guard: keeps a page hidden until Firebase confirms the visitor is logged in.
// Otherwise sends them to the login page, then brings them back here afterwards.
import { onUser } from "./auth.js";
onUser(user => {
  if (user) { const h = document.getElementById("authhide"); if (h) h.remove(); }
  else {
    const page = (location.pathname.split("/").pop() || "index.html") + location.search;
    location.replace("login.html?error=required&next=" + encodeURIComponent(page));
  }
});
