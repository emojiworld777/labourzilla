window.LZ = (function () {
  const CATEGORIES = [
    { code: "A", name: "Construction & Building", desc: "House construction, commercial builds, civil & structural works, turnkey projects." },
    { code: "B", name: "Architecture & Engineering", desc: "COA architects, civil & structural engineers, surveyors, interior designers." },
    { code: "C", name: "Electrical & Mechanical", desc: "Electricians, HVAC technicians, solar installers, appliance & motor repair." },
    { code: "D", name: "Plumbing & Water Systems", desc: "Leak repairs, pipelines, water tanks, drainage, pumps & waterproofing." },
    { code: "E", name: "Skilled & Unskilled Labour", desc: "Masons, carpenters, welders, painters, tile workers & labour crews." },
    { code: "F", name: "Interiors & Maintenance", desc: "Painting, flooring, modular furniture, deep cleaning & upkeep." },
    { code: "G", name: "Materials & Equipment", desc: "Cement, steel, bricks, sand, machinery rentals & site transport." },
  ];

  const INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi (NCT)",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];

  const SAMPLE_JOBS = [
    {
      id: "sample-1",
      is_sample: true,
      created_at: "Sample Listing",
      title: "1,500 sq.ft. G+1 Residential House Construction (Civil + Finish)",
      full_name: "Rajesh Sharma",
      city: "Shimla",
      state: "Himachal Pradesh",
      pincode: "171001",
      project_type: "New Construction / House Building",
      category: "Construction & Building",
      area_sqft: 1500,
      floors: "Two Storeys (G+1)",
      urgency: "Flexible / Planning",
      budget_inr: "₹18,00,000 - ₹25,00,000",
      proposal_mode: "Collaborative Team Bid",
      managed_addons: "Standardised Bid Sheet, Independent Milestone Inspection, Milestone Payment Protection, Project Passport Record",
      requirements: "Own a 1,500 sq.ft. plot. Need architectural layout, structural drawing, and complete G+1 civil construction with branded plumbing and electrical fitout.",
      status: "Open",
      bid_count: 3,
      avg_bid_inr: 1950000,
    },
    {
      id: "sample-2",
      is_sample: true,
      created_at: "Sample Listing",
      title: "Concealed Bathroom Pipe Leak Detection & Repair",
      full_name: "Ananya Verma",
      city: "Gurugram",
      state: "Haryana",
      pincode: "122002",
      project_type: "Small Repair / Maintenance",
      category: "Plumbing & Water Systems",
      area_sqft: 0,
      floors: "",
      urgency: "Within 48 Hours",
      budget_inr: "₹2,000 - ₹4,500",
      proposal_mode: "Individual Specialist Bids",
      managed_addons: "Standardised Bid Sheet, Project Passport Record",
      requirements: "Dampness spreading on master bedroom wall adjacent to bathroom shaft. Need pressure test, tile cut, joint replacement, and waterproofing patch.",
      status: "Open",
      bid_count: 4,
      avg_bid_inr: 3200,
    },
    {
      id: "sample-3",
      is_sample: true,
      created_at: "Sample Listing",
      title: "3BHK Interior Painting, False Ceiling & Rewiring",
      full_name: "Vikram Kulkarni",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411038",
      project_type: "Renovation / Interiors",
      category: "Interiors & Maintenance",
      area_sqft: 1250,
      floors: "Single Flat / Unit",
      urgency: "This Week",
      budget_inr: "₹2,50,000 - ₹3,80,000",
      proposal_mode: "Single Contractor Bid",
      managed_addons: "Standardised Bid Sheet, Milestone Payment Protection, Project Passport Record",
      requirements: "Full 3BHK flat refresh before move-in: Royale emulsion repaint, living room gypsum ceiling, modular switchboard upgrade.",
      status: "Open",
      bid_count: 2,
      avg_bid_inr: 315000,
    },
    {
      id: "sample-4",
      is_sample: true,
      created_at: "Sample Listing",
      title: "COA Architect & Structural Engineer for Commercial Showroom",
      full_name: "Meera Nair",
      city: "Kochi",
      state: "Kerala",
      pincode: "682016",
      project_type: "Architecture & Engineering Design",
      category: "Architecture & Engineering",
      area_sqft: 2400,
      floors: "Multi-Storey / Commercial",
      urgency: "Flexible / Planning",
      budget_inr: "₹1,20,000 - ₹2,00,000",
      proposal_mode: "Collaborative Team Bid",
      managed_addons: "Standardised Bid Sheet, Project Passport Record",
      requirements: "Need municipal sanction drawings, 3D elevation, and structural BOQ before floating contractor bids.",
      status: "Open",
      bid_count: 2,
      avg_bid_inr: 155000,
    },
  ];

  const SAMPLE_BIDS = {
    "sample-1": [
      {
        id: "sb-1",
        pro_name: "Himalayan Civil Works",
        pro_role: "General Contractor / Labour Contractor",
        pro_city: "Shimla",
        verification_tier: "Business Verified",
        experience_years: 11,
        proposal_type: "Single Contractor Bid",
        labour_cost_inr: 650000,
        material_cost_inr: 1020000,
        other_cost_inr: 130000,
        quoted_amount_inr: 1800000,
        timeline_days: 240,
        warranty_months: 24,
        inspection_opted: 1,
        exclusions: "Municipal approval fees & borewell excluded",
        proposal_note: "Includes Ultratech/ACC cement, Fe550 steel, 5 milestone inspections, and 24-month structural leak warranty.",
      },
      {
        id: "sb-2",
        pro_name: "K. Thakur Constructions",
        pro_role: "General Contractor / Labour Contractor",
        pro_city: "Solan",
        verification_tier: "Identity Verified",
        experience_years: 6,
        proposal_type: "Single Contractor Bid",
        labour_cost_inr: 1500000,
        material_cost_inr: 0,
        other_cost_inr: 0,
        quoted_amount_inr: 1500000,
        timeline_days: 300,
        warranty_months: 12,
        inspection_opted: 0,
        exclusions: "Owner must supply cement, steel, tiles, and sanitary fixtures (~₹5.5L+ extra)",
        proposal_note: "Labour + basic shuttering contract; client handles material procurement.",
      },
      {
        id: "sb-3",
        pro_name: "Ar. Verma + Dev Civil Team",
        pro_role: "Architect (COA Registered)",
        pro_city: "Chandigarh",
        verification_tier: "Site Inspection Eligible",
        experience_years: 14,
        proposal_type: "Collaborative Team Bid",
        labour_cost_inr: 720000,
        material_cost_inr: 1110000,
        other_cost_inr: 170000,
        quoted_amount_inr: 2000000,
        timeline_days: 270,
        warranty_months: 24,
        inspection_opted: 1,
        exclusions: "Solar & modular kitchen appliances excluded",
        proposal_note: "Coordinated team bid: COA Architect + Civil Engineer supervision + Electrical/Plumbing sub-leads.",
      },
    ],
    "sample-2": [
      {
        id: "sb-4",
        pro_name: "Suresh Hydro & Plumbing",
        pro_role: "Electrician / Plumber / Technician",
        pro_city: "Gurugram",
        verification_tier: "Qualification Verified",
        experience_years: 8,
        proposal_type: "Individual Specialist Bids",
        labour_cost_inr: 1800,
        material_cost_inr: 1100,
        other_cost_inr: 0,
        quoted_amount_inr: 2900,
        timeline_days: 1,
        warranty_months: 6,
        inspection_opted: 0,
        exclusions: "Designer wall tile replacement if original tile unavailable",
        proposal_note: "Includes pressure gauge test, CPVC elbow replacement, and Dr. Fixit waterproofing coat.",
      },
    ],
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function readLocal(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  }

  function writeLocal(key, rows) {
    localStorage.setItem(key, JSON.stringify(rows));
  }

  async function checkServer(badgeId) {
    const badge = badgeId ? document.getElementById(badgeId) : null;
    try {
      const res = await fetch("/api/health");
      if (res.ok) {
        if (badge) {
          badge.textContent = "Live SQLite Marketplace";
          badge.className = "badge badge-green";
        }
        return true;
      }
    } catch {
      // Static fallback
    }
    if (badge) {
      badge.textContent = "Browser Local Mode";
      badge.className = "badge badge-amber";
    }
    return false;
  }

  function populateSelectOptions(catEl, stateEl) {
    if (catEl) {
      catEl.innerHTML = CATEGORIES.map((c) => `<option value="${esc(c.name)}">${c.code}. ${esc(c.name)}</option>`).join("");
    }
    if (stateEl) {
      stateEl.innerHTML = ['<option value="">Select State / UT</option>']
        .concat(INDIAN_STATES.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`))
        .join("");
    }
  }

  return {
    CATEGORIES,
    INDIAN_STATES,
    SAMPLE_JOBS,
    SAMPLE_BIDS,
    esc,
    formatINR,
    readLocal,
    writeLocal,
    checkServer,
    populateSelectOptions,
  };
})();
