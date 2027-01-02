function renderHomeCategories() {
  const wrap = document.getElementById("home-categories");
  wrap.innerHTML = LZ.CATEGORIES.map(
    (c) => `
      <a class="cat-tile" href="/post-project?category=${encodeURIComponent(c.name)}">
        <span class="badge badge-blue" style="margin-bottom:8px">Category ${c.code}</span>
        <strong>${LZ.esc(c.name)}</strong>
        <span>${LZ.esc(c.desc)}</span>
      </a>
    `
  ).join("");
}

function renderComparison(mode) {
  const isStd = mode === "std";
  document.getElementById("cmp-std-btn").classList.toggle("active", isStd);
  document.getElementById("cmp-raw-btn").classList.toggle("active", !isStd);

  const wrap = document.getElementById("home-bid-compare");
  if (!isStd) {
    wrap.innerHTML = `
      <table>
        <thead>
          <tr><th>Contractor</th><th>Typical Unstructured Quote</th><th>Hidden Risk</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Contractor A</strong></td><td>"Sir ₹18 lakh total complete work."</td><td><span class="badge badge-amber">No payment milestones</span></td></tr>
          <tr><td><strong>Contractor B</strong></td><td>"Sir ₹15 lakh lowest rate, start Monday."</td><td><span class="badge badge-red">Excludes materials (~₹5.5L extra)</span></td></tr>
          <tr><td><strong>Contractor C</strong></td><td>"₹20 lakh best quality."</td><td><span class="badge badge-amber">No warranty terms</span></td></tr>
        </tbody>
      </table>
    `;
    return;
  }

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Standardised Field</th>
          <th>Contractor A <span class="badge badge-green">Best Clarity</span></th>
          <th>Contractor B <span class="badge badge-red">Incomplete</span></th>
          <th>Team Bid (Ar. + Civil)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Labour Cost</strong></td><td>₹6,50,000</td><td>₹15,00,000</td><td>₹7,20,000</td></tr>
        <tr><td><strong>Material Cost</strong></td><td>₹10,20,000 (Included)</td><td><strong>Excluded</strong> (~₹5,50,000 extra)</td><td>₹11,10,000 (Included)</td></tr>
        <tr><td><strong>Design / Supervision / Tax</strong></td><td>₹1,30,000</td><td>Not stated</td><td>₹1,70,000 (COA Architect + Eng.)</td></tr>
        <tr><td><strong>Timeline &amp; Warranty</strong></td><td>8 mo · 24 mo warranty</td><td>10 mo · 12 mo warranty</td><td>9 mo · 24 mo warranty</td></tr>
        <tr><td><strong>Effective Total</strong></td><td><strong>₹18,00,000</strong></td><td><strong>~₹20,50,000+</strong></td><td><strong>₹20,00,000</strong></td></tr>
      </tbody>
    </table>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHomeCategories();
  renderComparison("std");
  document.querySelectorAll("[data-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => renderComparison(btn.getAttribute("data-cmp")));
  });
});
