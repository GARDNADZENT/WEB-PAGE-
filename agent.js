(function(){
  const data = window.HQ_DATA;
  const ui = window.HQ_UI;
  if (!data || !ui) return;

  const root = document.getElementById("agentRoot");
  const headerWA = document.getElementById("agentHeaderWhatsApp");

  const id = ui.getParam("id");
  const a = ui.byId(data.agents, id) || data.agents[0];
  if (!a || !root) return;

  const waText = "Hi " + a.name + ", I found you on HomeQuarters Eldoret. Please share available listings and viewing details.";
  if (headerWA) headerWA.href = ui.waLink(a.whatsappE164, waText);

  const listings = data.properties.filter(p => p.agentId === a.id);

  const tagNodes = [];
  if (a.verified) tagNodes.push(ui.el("span", { class: "meta" }, ["Verified"]));
  if (a.verification) tagNodes.push(ui.el("span", { class: "meta" }, [a.verification]));
  if (a.areas && a.areas.length) tagNodes.push(ui.el("span", { class: "meta" }, ["Areas: " + a.areas.join(", ")]));

  root.appendChild(
    ui.el("div", { class: "detail-grid" }, [
      ui.el("div", { class: "detail" }, [
        ui.el("div", { class: "card-title" }, [
          ui.el("span", {}, [a.name]),
          a.verified ? ui.el("span", { class: "badge verified" }, ["Verified Agent"]) : ui.el("span", { class: "badge" }, ["Unverified"])
        ]),
        ui.el("p", { class: "lead" }, [(a.rating ? a.rating.toFixed(1) + "★" : "—") + " · " + (a.reviews || 0) + " reviews"]),
        ui.el("div", { class: "card-meta" }, tagNodes),
        ui.el("div", { class: "hr" }, []),
        ui.el("div", { class: "card-actions" }, [
          ui.el("a", { class: "btn btn-small", href: ui.telLink(a.phoneE164) }, ["Call"]),
          ui.el("a", { class: "btn btn-small btn-whatsapp", href: ui.waLink(a.whatsappE164, waText), target: "_blank", rel: "noopener" }, ["WhatsApp"])
        ]),
        ui.el("div", { class: "hr" }, []),
        ui.el("div", { class: "list" }, [
          ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Verification"]), ui.el("span", { class: "value" }, [a.verification || "—"]) ]),
          ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Phone"]), ui.el("span", { class: "value" }, [a.phoneE164]) ])
        ])
      ]),

      ui.el("div", {}, [
        ui.el("div", { class: "detail" }, [
          ui.el("div", { class: "card-title" }, [ui.el("span", {}, ["Listings managed"]), ui.el("span", { class: "badge" }, [String(listings.length)])]),
          ui.el("p", { class: "small" }, ["Tap a listing to view details. Use WhatsApp for quick replies."])
        ]),
        ui.el("div", { style: "margin-top:14px" }, [
          ui.el("div", { class: "grid" }, listings.map(p => ui.propertyCard(p, a)))
        ])
      ])
    ])
  );
})();
