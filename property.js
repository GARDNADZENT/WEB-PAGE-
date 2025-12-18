(function(){
  const data = window.HQ_DATA;
  const ui = window.HQ_UI;
  if (!data || !ui) return;

  const root = document.getElementById("propertyRoot");
  const headerWA = document.getElementById("headerWhatsApp");

  const id = ui.getParam("id");
  const p = ui.byId(data.properties, id) || data.properties[0];
  if (!p || !root) return;

  const a = ui.byId(data.agents, p.agentId);

  const waText = "Hi " + (a ? a.name : "there") + ", I'm interested in " + p.title + " in " + p.location + " (" + p.id + "). Please share more photos and viewing details.";
  if (headerWA && a) headerWA.href = ui.waLink(a.whatsappE164, waText);

  const priceLine = ui.formatKES(p.price) + (p.priceUnit ? " " + p.priceUnit : "");
  const img = (p.images && p.images[0]) ? p.images[0] : "assets/placeholder.svg";

  const amenityNodes = (p.amenities || []).map(x => ui.el("span", { class: "meta" }, [x]));

  const agentBlock = ui.el("div", { class: "detail" }, [
    ui.el("div", { class: "card-title" }, [
      ui.el("a", { href: a ? ("agent.html?id=" + encodeURIComponent(a.id)) : "agents.html" }, [a ? a.name : "Agent"]),
      a && a.verified ? ui.el("span", { class: "badge verified" }, ["Verified"] ) : ui.el("span", { class: "badge" }, ["Unverified"])
    ]),
    ui.el("div", { class: "small" }, [a ? (a.verification + " · " + (a.rating ? a.rating.toFixed(1) + "★" : "—") + " · " + (a.reviews || 0) + " reviews") : ""]),
    ui.el("div", { class: "hr" }, []),
    ui.el("div", { class: "card-actions" }, [
      ui.el("a", { class: "btn btn-small", href: a ? ui.telLink(a.phoneE164) : ui.telLink("+254700000000") }, ["Call"]),
      ui.el("a", { class: "btn btn-small btn-whatsapp", href: ui.waLink(a ? a.whatsappE164 : "+254700000000", waText), target: "_blank", rel: "noopener" }, ["WhatsApp"])
    ]),
    ui.el("div", { class: "hr" }, []),
    ui.el("div", { class: "list" }, [
      ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Location"]), ui.el("span", { class: "value" }, [p.location])]),
      ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Price"]), ui.el("span", { class: "value" }, [priceLine])]),
      ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Deposit"]), ui.el("span", { class: "value" }, [p.deposit ? ui.formatKES(p.deposit) : "—"]) ]),
      ui.el("div", { class: "list-row" }, [ui.el("span", {}, ["Availability"]), ui.el("span", { class: "value" }, [p.availability || "—"]) ])
    ])
  ]);

  root.appendChild(
    ui.el("div", { class: "detail-grid" }, [
      ui.el("div", {}, [
        ui.el("div", { class: "gallery" }, [
          ui.el("img", { src: img, alt: p.title + " — " + p.location, loading: "lazy", width: "1200", height: "780" }, [])
        ]),
        ui.el("div", { class: "detail", style: "margin-top:14px" }, [
          ui.el("h1", {}, [p.title + " — " + p.location]),
          ui.el("p", { class: "lead" }, [p.description || ""]),
          ui.el("div", { class: "kpi" }, [
            ui.el("span", { class: "meta" }, [p.typeLabel || ""]),
            ui.el("span", { class: "meta" }, ["Bedrooms: " + (p.bedrooms || 0)]),
            ui.el("span", { class: "meta" }, ["Bathrooms: " + (p.bathrooms || 0)])
          ]),
          ui.el("div", { class: "hr" }, []),
          ui.el("div", { class: "card-title" }, [ui.el("span", {}, ["Amenities"])]),
          ui.el("div", { class: "card-meta" }, amenityNodes)
        ])
      ]),
      ui.el("div", {}, [
        ui.el("div", { class: "detail" }, [
          ui.el("div", { class: "card-title" }, [ui.el("span", {}, ["Price"]), ui.el("span", { class: "badge" }, [priceLine])]),
          ui.el("p", { class: "small" }, ["Tip: You can request a video tour via WhatsApp."])
        ]),
        ui.el("div", { style: "margin-top:14px" }, [agentBlock]),
        ui.el("div", { class: "detail", style: "margin-top:14px" }, [
          ui.el("div", { class: "card-title" }, [ui.el("span", {}, ["Safety"])]),
          ui.el("p", { class: "small" }, ["Always verify agent identity, confirm viewing time, and avoid sending deposits before viewing."])
        ])
      ])
    ])
  );
})();
