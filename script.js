(function() {
  const VISITOR_KEY = "noye_visited";

  if (!localStorage.getItem(VISITOR_KEY)) {
    let count = parseInt(localStorage.getItem("visitorCount") || "0", 10);
    count++;
    localStorage.setItem("visitorCount", count);
    localStorage.setItem(VISITOR_KEY, "true");
  }

  const count = localStorage.getItem("visitorCount");
  document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("visitorCount").textContent = count || "1";
  });
})();