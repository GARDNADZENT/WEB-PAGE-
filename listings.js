(function(){
  const data = window.HQ_DATA;
  const ui = window.HQ_UI;
  if (!data || !ui) return;

  const grid = document.getElementById("listingsGrid");
  const count = document.getElementById("resultsCount");
  const filtersForm = document.getElementById("filters");
  const resetBtn = document.getElementById("resetBtn");
  const chipsRoot = document.getElementById("categoryChips");

  const chipDefs = [
    { key: "", label: "All" },
    { key: "rent", label: "Rent" },
    { key: "buy", label: "Buy" },
    { key: "land", label: "Land" },
    { key: "commercial", label: "Commercial" },
    { key: "shortstay", label: "Short stay" },
    { key: "estate", label: "Estate" }
  ];

  function matches(p, state){
    if (state.location && p.location !== state.location) return false;
    if (state.category && p.category !== state.category) return false;
    if (state.verifiedOnly){
      const a = ui.byId(data.agents, p.agentId);
      if (!a || !a.verified) return false;
    }
    if (Number.isFinite(state.minPrice) && p.price < state.minPrice) return false;
    if (Number.isFinite(state.maxPrice) && p.price > state.maxPrice) return false;
    if (state.q){
      const hay = (p.title + " " + p.location + " " + p.typeLabel + " " + (p.description || "") + " " + (p.amenities || []).join(" ")).toLowerCase();
      const needle = state.q.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  }

  function readStateFromUrl(){
    const category = ui.getParam("category");
    const location = ui.getParam("location");
    const q = ui.getParam("q");
    const minPriceRaw = ui.getParam("minPrice");
    const maxPriceRaw = ui.getParam("maxPrice");
    const verifiedOnly = ui.getParam("verifiedOnly") === "1";

    const minPrice = minPriceRaw !== "" ? Number(minPriceRaw) : NaN;
    const maxPrice = maxPriceRaw !== "" ? Number(maxPriceRaw) : NaN;

    return {
      category,
      location,
      q,
      minPrice: Number.isFinite(minPrice) ? minPrice : NaN,
      maxPrice: Number.isFinite(maxPrice) ? maxPrice : NaN,
      verifiedOnly
    };
  }

  function syncForm(state){
    if (!filtersForm) return;
    filtersForm.q.value = state.q || "";
    filtersForm.location.value = state.location || "";
    filtersForm.category.value = state.category || "";
    filtersForm.minPrice.value = Number.isFinite(state.minPrice) ? String(state.minPrice) : "";
    filtersForm.maxPrice.value = Number.isFinite(state.maxPrice) ? String(state.maxPrice) : "";
    filtersForm.verifiedOnly.checked = !!state.verifiedOnly;
  }

  function renderChips(state){
    if (!chipsRoot) return;
    chipsRoot.innerHTML = "";
    chipDefs.forEach(def => {
      const chip = ui.el("button", { class: "chip" + (state.category === def.key ? " active" : ""), type: "button" }, [def.label]);
      chip.addEventListener("click", () => {
        ui.setParams({ category: def.key, });
        render();
      });
      chipsRoot.appendChild(chip);
    });
  }

  function render(){
    const state = readStateFromUrl();
    syncForm(state);
    renderChips(state);

    const list = data.properties.filter(p => matches(p, state));

    if (count){
      count.textContent = list.length + " result" + (list.length === 1 ? "" : "s");
    }

    if (grid){
      grid.innerHTML = "";
      list.forEach(p => {
        const a = ui.byId(data.agents, p.agentId);
        grid.appendChild(ui.propertyCard(p, a));
      });
    }
  }

  if (filtersForm){
    syncForm(readStateFromUrl());

    filtersForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = new FormData(filtersForm);
      const next = {
        q: form.get("q") || "",
        location: form.get("location") || "",
        category: form.get("category") || "",
        minPrice: form.get("minPrice") || "",
        maxPrice: form.get("maxPrice") || "",
        verifiedOnly: filtersForm.verifiedOnly.checked ? "1" : ""
      };
      ui.setParams(next);
      render();
    });
  }

  if (resetBtn){
    resetBtn.addEventListener("click", () => {
      ui.setParams({ q: "", location: "", category: "", minPrice: "", maxPrice: "", verifiedOnly: "" });
      render();
    });
  }

  render();
})();
