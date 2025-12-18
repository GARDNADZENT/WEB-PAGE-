(function(){
  function formatKES(value){
    const n = Number(value || 0);
    if (!Number.isFinite(n)) return "KES —";
    return "KES " + n.toLocaleString("en-KE");
  }

  function waLink(e164, text){
    const normalized = String(e164 || "").replace(/\s+/g, "");
    const phone = normalized.replace(/^\+/, "");
    const msg = encodeURIComponent(text || "Hi, I'm interested in a property on HomeQuarters Eldoret.");
    return "https://wa.me/" + phone + "?text=" + msg;
  }

  function telLink(e164){
    const normalized = String(e164 || "").replace(/\s+/g, "");
    return "tel:" + normalized;
  }

  function byId(list, id){
    return (list || []).find(x => x.id === id) || null;
  }

  function getParam(name){
    const url = new URL(window.location.href);
    return url.searchParams.get(name) || "";
  }

  function setParams(params){
    const url = new URL(window.location.href);
    Object.keys(params).forEach(k => {
      const v = params[k];
      if (v === "" || v === null || typeof v === "undefined") url.searchParams.delete(k);
      else url.searchParams.set(k, String(v));
    });
    window.history.replaceState({}, "", url.toString());
  }

  function el(tag, attrs, children){
    const node = document.createElement(tag);
    if (attrs){
      Object.entries(attrs).forEach(([k,v]) => {
        if (k === "class") node.className = v;
        else if (k === "html") node.innerHTML = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (v !== null && typeof v !== "undefined") node.setAttribute(k, String(v));
      });
    }
    (children || []).forEach(child => {
      if (child === null || typeof child === "undefined") return;
      if (typeof child === "string") node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    });
    return node;
  }

  function propertyCard(p, agent){
    const img = (p.images && p.images[0]) ? p.images[0] : "assets/placeholder.svg";
    const price = formatKES(p.price) + (p.priceUnit ? " " + p.priceUnit : "");
    const agentLine = agent ? agent.name : "";

    const tags = [];
    if (p.location) tags.push(el("span", { class: "meta" }, [p.location]));
    if (p.typeLabel) tags.push(el("span", { class: "meta" }, [p.typeLabel]));
    if (p.availability) tags.push(el("span", { class: "meta" }, [p.availability]));
    if (agent && agent.verified) tags.push(el("span", { class: "meta" }, ["Verified agent"]));

    const waText = "Hi " + (agent ? agent.name : "there") + ", I'm interested in " + p.title + " in " + p.location + " (" + p.id + ").";

    return el("article", { class: "card" }, [
      el("a", { href: "property.html?id=" + encodeURIComponent(p.id) }, [
        el("div", { class: "media-image" }, [
          el("img", { src: img, alt: p.title + " — " + p.location, loading: "lazy", width: "800", height: "520" }, [])
        ])
      ]),
      el("div", { class: "card-body" }, [
        el("div", { class: "card-title" }, [
          el("a", { href: "property.html?id=" + encodeURIComponent(p.id) }, [p.title]),
          el("span", { class: "badge" }, [price])
        ]),
        el("p", { class: "card-sub" }, [agentLine]),
        el("div", { class: "card-meta" }, tags),
        el("div", { class: "card-actions" }, [
          el("a", { class: "btn btn-small", href: "property.html?id=" + encodeURIComponent(p.id) }, ["Details"]),
          el("a", { class: "btn btn-small btn-whatsapp", href: waLink(agent ? agent.whatsappE164 : "+254700000000", waText), target: "_blank", rel: "noopener" }, ["WhatsApp"])
        ])
      ])
    ]);
  }

  function agentCard(a){
    const rating = a.rating ? (a.rating.toFixed(1) + "★") : "—";
    const areas = (a.areas || []).slice(0,3);
    const waText = "Hi " + a.name + ", I found you on HomeQuarters Eldoret. Can you share available listings?";

    const tags = [];
    if (a.verified) tags.push(el("span", { class: "meta" }, ["Verified"]));
    if (a.verification) tags.push(el("span", { class: "meta" }, [a.verification]));
    if (areas.length) tags.push(el("span", { class: "meta" }, [areas.join(", ")]));

    return el("article", { class: "card" }, [
      el("div", { class: "card-body" }, [
        el("div", { class: "card-title" }, [
          el("a", { href: "agent.html?id=" + encodeURIComponent(a.id) }, [a.name]),
          a.verified ? el("span", { class: "badge verified" }, ["Verified"]) : el("span", { class: "badge" }, ["Unverified"])
        ]),
        el("p", { class: "card-sub" }, [rating + " · " + (a.reviews || 0) + " reviews"]),
        el("div", { class: "card-meta" }, tags),
        el("div", { class: "card-actions" }, [
          el("a", { class: "btn btn-small", href: "agent.html?id=" + encodeURIComponent(a.id) }, ["Profile"]),
          el("a", { class: "btn btn-small", href: telLink(a.phoneE164) }, ["Call"]),
          el("a", { class: "btn btn-small btn-whatsapp", href: waLink(a.whatsappE164, waText), target: "_blank", rel: "noopener" }, ["WhatsApp"])
        ])
      ])
    ]);
  }

  window.HQ_UI = {
    formatKES,
    waLink,
    telLink,
    byId,
    getParam,
    setParams,
    el,
    propertyCard,
    agentCard
  };
})();
