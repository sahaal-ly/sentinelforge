const sampleEvents = [
  {name:"Repeated authentication failures",id:"EVT-8F21",asset:"auth-gateway-02",severity:"High",time:"2 min ago",status:"Needs review"},
  {name:"Unusual outbound traffic pattern",id:"EVT-8F20",asset:"workstation-114",severity:"Medium",time:"8 min ago",status:"Investigating"},
  {name:"Endpoint protection disabled",id:"EVT-8F19",asset:"workstation-028",severity:"Critical",time:"14 min ago",status:"Needs review"},
  {name:"New privileged account created",id:"EVT-8F18",asset:"identity-core-01",severity:"High",time:"21 min ago",status:"Investigating"},
  {name:"Configuration drift detected",id:"EVT-8F17",asset:"cloud-node-07",severity:"Low",time:"32 min ago",status:"Resolved"},
  {name:"Multiple access denials",id:"EVT-8F16",asset:"api-edge-03",severity:"Medium",time:"46 min ago",status:"Resolved"},
  {name:"Suspicious process behaviour",id:"EVT-8F15",asset:"workstation-092",severity:"Critical",time:"1 hr ago",status:"Needs review"},
  {name:"Certificate nearing expiry",id:"EVT-8F14",asset:"web-proxy-01",severity:"Low",time:"1 hr ago",status:"Resolved"},
  {name:"Unusual login geography",id:"EVT-8F13",asset:"identity-core-01",severity:"Medium",time:"2 hr ago",status:"Investigating"},
  {name:"Unexpected service change",id:"EVT-8F12",asset:"cloud-node-12",severity:"High",time:"2 hr ago",status:"Needs review"},
  {name:"Policy baseline mismatch",id:"EVT-8F11",asset:"workstation-061",severity:"Low",time:"3 hr ago",status:"Resolved"},
  {name:"Repeated DNS lookup failures",id:"EVT-8F10",asset:"dns-resolver-01",severity:"Medium",time:"4 hr ago",status:"Investigating"}
];

const rows = document.querySelector("#eventRows");
const search = document.querySelector("#eventSearch");
const filter = document.querySelector("#severityFilter");
const resultCount = document.querySelector("#resultCount");

function renderEvents() {
  const term = search.value.trim().toLowerCase();
  const level = filter.value;
  const filtered = sampleEvents.filter(event => {
    const matchesText = [event.name,event.id,event.asset,event.status].join(" ").toLowerCase().includes(term);
    return matchesText && (level === "all" || event.severity === level);
  });
  rows.innerHTML = filtered.map(event => `
    <tr>
      <td><span class="event-name">${event.name}</span><span class="event-id">${event.id}</span></td>
      <td>${event.asset}</td>
      <td><span class="severity-tag ${event.severity}">${event.severity.toUpperCase()}</span></td>
      <td>${event.time}</td>
      <td><span class="status-tag ${event.status === "Needs review" ? "review" : ""}">${event.status}</span></td>
    </tr>`).join("");
  if (!filtered.length) rows.innerHTML = '<tr><td colspan="5">No sample events match those filters.</td></tr>';
  resultCount.textContent = `Showing ${filtered.length} of ${sampleEvents.length} sample events`;
}
search.addEventListener("input", renderEvents);
filter.addEventListener("change", renderEvents);
document.querySelector("#resetFilters").addEventListener("click", () => {
  search.value = ""; filter.value = "all"; renderEvents();
});
document.querySelector("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  document.querySelector("#themeToggle").setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
});
document.querySelector("#rangeSelect").addEventListener("change", event => {
  const note = document.querySelector(".chart-note");
  note.innerHTML = `<span class="pulse-dot"></span> ${event.target.value === "24" ? "24-hour" : event.target.value + "-day"} view selected · illustrative sample data, not live intelligence.`;
});

function updateClock() {
  const now = new Date();
  document.querySelector("#clock").textContent = now.toLocaleTimeString([], {hour12:false});
  document.querySelector("#dateLabel").textContent = now.toLocaleDateString([], {weekday:"short",year:"numeric",month:"short",day:"numeric"}).toUpperCase();
}
document.querySelectorAll("[data-count]").forEach(el => {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 850;
  function tick(now) {
    const progress = Math.min((now-start)/duration,1);
    el.textContent = Math.floor(target * (1 - Math.pow(1-progress,3))).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});
renderEvents();
updateClock();
setInterval(updateClock,1000);
