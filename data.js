window.HQ_DATA = (function(){
  const agents = [
    {
      id: "ag-kapsoya-1",
      name: "Kapsoya Homes",
      phoneE164: "+254700000111",
      whatsappE164: "+254700000111",
      verified: true,
      verification: "ID verified",
      rating: 4.7,
      reviews: 58,
      areas: ["Kapsoya", "Pioneer", "Annex"]
    },
    {
      id: "ag-langas-1",
      name: "Langas Property Dealers",
      phoneE164: "+254700000222",
      whatsappE164: "+254700000222",
      verified: true,
      verification: "License verified",
      rating: 4.5,
      reviews: 41,
      areas: ["Langas", "Huruma"]
    },
    {
      id: "ag-eldoret-1",
      name: "Eldoret Estate Management",
      phoneE164: "+254700000333",
      whatsappE164: "+254700000333",
      verified: false,
      verification: "Pending verification",
      rating: 4.2,
      reviews: 23,
      areas: ["Elgon View", "Kimumu", "Chepkoilel"]
    }
  ];

  const properties = [
    {
      id: "pr-001",
      title: "2BR Apartment",
      location: "Kapsoya",
      category: "rent",
      price: 28000,
      priceUnit: "/ month",
      deposit: 28000,
      availability: "Available",
      typeLabel: "Rental house",
      bedrooms: 2,
      bathrooms: 2,
      amenities: ["Parking", "Borehole water", "Secure gate", "Balcony"],
      agentId: "ag-kapsoya-1",
      images: ["assets/placeholder.svg", "assets/placeholder.svg", "assets/placeholder.svg"],
      description: "Well-lit 2BR apartment near main road. Ideal for small family."
    },
    {
      id: "pr-002",
      title: "Single Room Bedsitter",
      location: "Langas",
      category: "rent",
      price: 7500,
      priceUnit: "/ month",
      deposit: 7500,
      availability: "Available",
      typeLabel: "Rental house",
      bedrooms: 1,
      bathrooms: 1,
      amenities: ["Water", "Security", "Near stage"],
      agentId: "ag-langas-1",
      images: ["assets/placeholder.svg", "assets/placeholder.svg"],
      description: "Affordable bedsitter in Langas. Good for students and working professionals."
    },
    {
      id: "pr-003",
      title: "Prime 1/8 Plot",
      location: "Pioneer",
      category: "land",
      price: 1350000,
      priceUnit: "",
      deposit: 0,
      availability: "Available",
      typeLabel: "Land & plot",
      bedrooms: 0,
      bathrooms: 0,
      amenities: ["Title deed", "Near tarmac", "Electricity nearby"],
      agentId: "ag-kapsoya-1",
      images: ["assets/placeholder.svg"],
      description: "Serviced plot suitable for residential build."
    },
    {
      id: "pr-004",
      title: "Shop Space",
      location: "Annex",
      category: "commercial",
      price: 22000,
      priceUnit: "/ month",
      deposit: 22000,
      availability: "Available",
      typeLabel: "Commercial space",
      bedrooms: 0,
      bathrooms: 1,
      amenities: ["High foot traffic", "Secure shutters", "Water"],
      agentId: "ag-eldoret-1",
      images: ["assets/placeholder.svg", "assets/placeholder.svg"],
      description: "Commercial shop space suitable for retail or office setup."
    },
    {
      id: "pr-005",
      title: "3BR Bungalow",
      location: "Elgon View",
      category: "buy",
      price: 7800000,
      priceUnit: "",
      deposit: 0,
      availability: "Available",
      typeLabel: "House for sale",
      bedrooms: 3,
      bathrooms: 2,
      amenities: ["Compound", "Parking", "Perimeter wall"],
      agentId: "ag-eldoret-1",
      images: ["assets/placeholder.svg", "assets/placeholder.svg"],
      description: "Spacious bungalow in a quiet neighborhood."
    }
  ];

  return { agents, properties };
})();
