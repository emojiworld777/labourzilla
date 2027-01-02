const PLANS = [
  {
    id: "Basic",
    name: "Basic",
    badgeClass: "hex-blue",
    featured: false,
    dottedRight: false,
    monthlyPrice: 199,
    annualMonthlyPrice: 159,
    annualTotal: 1908,
    ctaText: "Get Started!",
    ctaClass: "btn-blue",
    features: [
      "<strong>50</strong> Standardised Bids Per Month",
      "<strong>20</strong> Trade Skills Listed",
      "<strong>Free</strong> Tiered Identity Verification",
      "<strong>Unlimited</strong> Project Bookmarks",
      "Verified Pro Eligible*",
      "Custom Portfolio Cover Photo",
      "<strong>3</strong> Saved Quote Templates",
      "<strong>5</strong> Builder / Client Followings",
    ],
  },
  {
    id: "Plus",
    name: "Plus",
    badgeClass: "hex-blue",
    featured: true,
    dottedRight: false,
    isTrial: true,
    monthlyPrice: 499,
    annualMonthlyPrice: 399,
    annualTotal: 4788,
    ctaText: "Start Free Trial!",
    ctaClass: "btn-green",
    features: [
      "<strong>100</strong> Standardised Bids Per Month",
      "<strong>50</strong> Trade Skills Listed",
      "Client Engagement Alerts",
      "Fast Milestone Payout Requests",
      "<strong>Free</strong> Tiered Identity &amp; Trade Verification",
      "<strong>Unlimited</strong> Project Bookmarks",
      "Verified Pro Eligible*",
      "Custom Portfolio Cover Photo",
      "<strong>10</strong> Builder / Client Followings",
      "<strong>5</strong> GST-Ready External Invoices",
      "Collaborative Team Bid Participation",
      "High Value Construction Bidding*",
    ],
  },
  {
    id: "Contractor Pro",
    name: "Contractor Pro",
    badgeClass: "hex-orange",
    featured: false,
    dottedRight: true,
    monthlyPrice: 999,
    annualMonthlyPrice: 799,
    annualTotal: 9588,
    ctaText: "Get Started!",
    ctaClass: "btn-blue",
    features: [
      "<strong>300</strong> Standardised Bids Per Month",
      "<strong>100</strong> Trade Skills Listed",
      "Client Engagement Alerts",
      "Bid Insights (Quote Range Benchmarks)",
      "Fast Milestone Payout Requests",
      "<strong>Unlimited</strong> Project Bookmarks",
      "Verified Pro Eligible*",
      "Custom Portfolio Cover Photo",
      "<strong>20</strong> Builder / Client Followings",
      "<strong>15</strong> GST-Ready External Invoices",
      "Lead Collaborative Team Bids",
      "Project Change-Order Log Access",
      "Site Inspection Ready Profile",
      "<strong>4</strong> Project Passport Categories",
    ],
  },
  {
    id: "Enterprise",
    name: "Enterprise",
    badgeClass: "hex-gold",
    featured: false,
    dottedRight: false,
    monthlyPrice: 2499,
    annualMonthlyPrice: 1999,
    annualTotal: 23988,
    ctaText: "Get Started!",
    ctaClass: "btn-blue",
    features: [
      "<strong>1500</strong> Standardised Bids Per Month",
      "<strong>400</strong> Trade Skills Listed",
      "Client Engagement Alerts",
      "Bid Insights (Quote Range Benchmarks)",
      "Fast Milestone Payout Requests",
      "<strong>Unlimited</strong> Project Bookmarks",
      "Verified Pro Eligible*",
      "Custom Portfolio Cover Photo",
      "<strong>Unlimited</strong> Builder / Client Followings",
      "<strong>Unlimited</strong> GST-Ready External Invoices",
      "Lead Multi-Trade Construction Teams",
      "Priority Local Dispatch Alerts",
      "Commercial &amp; Society Tender Access",
      "<strong>4</strong> Project Passport Categories",
      "Direct Call Button on Bid Card",
    ],
  },
];

let currentBilling = "monthly";

function renderPlans() {
  const isAnnual = currentBilling === "annual";
  document.getElementById("bill-monthly-btn").classList.toggle("active", !isAnnual);
  document.getElementById("bill-annual-btn").classList.toggle("active", isAnnual);

  const grid = document.getElementById("membership-grid");
  grid.innerHTML = PLANS.map((plan) => {
    const classes = ["mem-card"];
    if (plan.featured) classes.push("featured");
    if (plan.dottedRight) classes.push("dotted-right");

    let priceBlock = "";
    if (plan.isTrial) {
      priceBlock = `
        <div class="mem-price-main trial">FREE</div>
        <div><span class="mem-strike">${LZ.formatINR(plan.monthlyPrice)}</span></div>
        <div class="mem-sub">1 month trial</div>
      `;
    } else if (isAnnual) {
      priceBlock = `
        <div class="mem-price-main annual-sale">${LZ.formatINR(plan.annualMonthlyPrice)}</div>
        <div><span class="mem-strike">${LZ.formatINR(plan.monthlyPrice)}</span></div>
        <div class="mem-sub">per month</div>
      `;
    } else {
      priceBlock = `
        <div class="mem-price-main">${LZ.formatINR(plan.monthlyPrice)}</div>
        <div class="mem-strike" style="visibility:hidden">₹0</div>
        <div class="mem-sub">per month</div>
      `;
    }

    const billedText =
      !plan.isTrial && isAnnual ? `${LZ.formatINR(plan.annualTotal)} billed annually` : "&nbsp;";

    return `
      <article class="${classes.join(" ")}">
        <div class="mem-tier-head">
          <span class="hex-badge ${plan.badgeClass}" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </span>
          <span>${LZ.esc(plan.name)}</span>
        </div>

        ${priceBlock}

        <a class="btn ${plan.ctaClass} mem-cta" href="/post-project?tab=pro&plan=${encodeURIComponent(plan.id)}">
          ${LZ.esc(plan.ctaText)}
        </a>
        <div class="mem-billed">${billedText}</div>

        <hr class="mem-divider" />

        <ul class="mem-features">
          ${plan.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
      </article>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderPlans();
  document.querySelectorAll("[data-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBilling = btn.getAttribute("data-billing");
      renderPlans();
    });
  });
});
