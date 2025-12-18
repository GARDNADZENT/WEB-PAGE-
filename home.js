(function(){
  const data = window.HQ_DATA;
  const ui = window.HQ_UI;
  if (!data || !ui) return;

  const featuredRoot = document.getElementById("featuredGrid");
  const agentsRoot = document.getElementById("verifiedAgents");

  if (featuredRoot){
    const featured = data.properties.slice(0, 3);
    featured.forEach(p => {
      const agent = ui.byId(data.agents, p.agentId);
      featuredRoot.appendChild(ui.propertyCard(p, agent));
    });
  }

  if (agentsRoot){
    const verified = data.agents.filter(a => a.verified).slice(0, 3);
    verified.forEach(a => agentsRoot.appendChild(ui.agentCard(a)));
  }
})();
