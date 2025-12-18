(function(){
  const data = window.HQ_DATA;
  const ui = window.HQ_UI;
  if (!data || !ui) return;

  const grid = document.getElementById("agentsGrid");
  const count = document.getElementById("agentsCount");
  const chipsRoot = document.getElementById("agentChips");

  const chipDefs = [
    { key: "", label: "All" },
    { key: "verified", label: "Verified" },
    { key: "unverified", label: "Unverified" }
  ];

  function getMode(){
    return ui.getParam("mode");
  }

  function setMode(mode){
    ui.setParams({ mode });
  }

  function filtered(){
    const mode = getMode();
    if (mode === "verified") return data.agents.filter(a => a.verified);
    if (mode === "unverified") return data.agents.filter(a => !a.verified);
    return data.agents.slice();
  }

  function renderChips(){
    if (!chipsRoot) return;
    const mode = getMode();
    chipsRoot.innerHTML = "";
    chipDefs.forEach(def => {
      const active = (mode === def.key) || (mode === "" && def.key === "");
      const chip = ui.el("button", { class: "chip" + (active ? " active" : ""), type: "button" }, [def.label]);
      chip.addEventListener("click", () => {
        setMode(def.key);
        render();
      });
      chipsRoot.appendChild(chip);
    });
  }

  function render(){
    const list = filtered();
    renderChips();

    if (count) count.textContent = list.length + " agent" + (list.length === 1 ? "" : "s");

    if (grid){
      grid.innerHTML = "";
      list.forEach(a => grid.appendChild(ui.agentCard(a)));
    }
  }

  render();
})();
