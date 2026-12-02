// Complete 22 Topics Dataset from Plant Nursery Project Report
const nurseryTopics = [
  {
    id: 1,
    title: "Meaning Of Plant Nursery",
    category: "basics",
    categoryLabel: "Nursery Basics",
    overview:
      "A plant nursery is a place where plants are raised, propagated, cared for, and prepared for sale or transplantation. Young plants are grown under suitable conditions until they become strong enough to be planted in gardens, farms, parks, or landscapes.",
    keyPoints: [
      "Nurseries supply healthy seedlings, saplings, cuttings, and potted plants.",
      "They provide suitable growing media, water, light, nutrients, and protection.",
      "They help gardeners and farmers obtain plants of known type and quality.",
      "A nursery may be small and home-based or a large commercial enterprise."
    ],
    additionalInfo:
      "Nursery work generally includes seed collection, propagation, potting, watering, pruning, plant protection, grading, and marketing.",
    furtherDetails:
      "Nursery activities are arranged in stages. Seeds or cuttings are selected first, then propagated in beds or containers. Young plants receive water, light, nutrients, and protection before grading and supply."
  },
  {
    id: 2,
    title: "Types Of Plant Nursery",
    category: "basics",
    categoryLabel: "Nursery Basics",
    overview:
      "Plant nurseries are classified according to the plants raised, growing environment, ownership, and purpose. Selection depends on local climate, available space, investment, and customer demand.",
    keyPoints: [
      "Retail nursery: sells plants directly to home gardeners and customers.",
      "Wholesale nursery: supplies plants in bulk to retailers, landscapers, and institutions.",
      "Fruit nursery: raises grafted or budded fruit plants.",
      "Forest nursery: produces seedlings for afforestation and restoration.",
      "Temporary nursery: operates for a particular season or project.",
      "Permanent nursery: has fixed facilities and regular production."
    ],
    additionalInfo:
      "Nurseries may also be open-field, shade-net, greenhouse, or container-based, or combine multiple systems.",
    furtherDetails:
      "Retail and wholesale nurseries focus on plant sales, while fruit and forest nurseries raise specialized planting material. Shade-net and greenhouse structures regulate light and temperature."
  },
  {
    id: 3,
    title: "Objectives Of Plant Nursery",
    category: "basics",
    categoryLabel: "Nursery Basics",
    overview:
      "The main objective of a plant nursery is to produce healthy, vigorous, and true-to-type planting material in sufficient quantity and at the right time to support agriculture, horticulture, and gardening.",
    keyPoints: [
      "To raise quality seedlings, saplings, and ornamental plants.",
      "To multiply useful varieties through seeds and vegetative methods.",
      "To make planting material available locally at an affordable cost.",
      "To protect young plants during their sensitive growth stages.",
      "To provide guidance on planting, watering, and after-care.",
      "To create livelihood and small-business opportunities."
    ],
    additionalInfo:
      "Good nursery management aims for uniform growth, low plant loss, proper labelling, and customer satisfaction.",
    furtherDetails:
      "Clear objectives help nursery owners plan production schedules, track seed sources, record sowing dates, and ensure timely supply."
  },
  {
    id: 4,
    title: "Importance Of Plant Nursery",
    category: "basics",
    categoryLabel: "Nursery Basics",
    overview:
      "Plant nurseries are vital because delicate young plants require controlled care during early development before moving to their permanent location.",
    keyPoints: [
      "Supports food production by supplying fruit and vegetable seedlings.",
      "Provides ornamental plants for homes, offices, parks, and public spaces.",
      "Supplies trees for roadside planting, shelterbelts, and green spaces.",
      "Helps conserve rare, native, and useful plant species.",
      "Creates employment in propagation, maintenance, transport, and sales.",
      "Encourages home gardening and environmental awareness."
    ],
    additionalInfo:
      "Healthy nursery plants establish more successfully when planted in a suitable season and cared for properly.",
    furtherDetails:
      "Nurseries replace damaged plants, support urban landscaping, and provide hands-on learning opportunities in horticulture."
  },
  {
    id: 5,
    title: "Types Of Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Plants are grouped according to life span, structure, use, and growing habit. Understanding these categories helps determine container size, spacing, and care routines.",
    keyPoints: [
      "Herbs: small plants with soft stems, such as coriander and basil.",
      "Shrubs: medium-sized woody plants with several branches near the base.",
      "Trees: tall woody plants with a main trunk, such as neem and mango.",
      "Climbers: plants needing support to grow upward, such as grapevine.",
      "Creepers: plants spreading along the ground, such as pumpkin.",
      "Annuals, biennials, and perennials: grouped by life span."
    ],
    additionalInfo:
      "Plants can also be classified as flowering, non-flowering, medicinal, fruit-bearing, indoor, or outdoor species.",
    furtherDetails:
      "Matching pot sizes, trellises, and spacing to plant growth habits prevents overcrowding and promotes strong root and stem structure."
  },
  {
    id: 6,
    title: "Flowering Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Flowering plants produce blooms as part of reproduction and are widely cultivated in nurseries for colour, fragrance, seasonal display, and pollinator support.",
    keyPoints: [
      "Common examples: rose, hibiscus, marigold, jasmine, bougainvillea, and chrysanthemum.",
      "Annual flowering plants complete their life cycle within one growing season.",
      "Perennial flowering plants live for several years and flower repeatedly.",
      "Most require suitable sunlight, balanced nutrients, and good drainage.",
      "Removing faded flowers (deadheading) encourages fresh blooms."
    ],
    additionalInfo:
      "Select varieties suited to local season and sunlight; avoid overwatering to prevent root rot.",
    furtherDetails:
      "Combining seasonal annuals with hardy perennials ensures year-round garden colour while attracting bees and butterflies."
  },
  {
    id: 7,
    title: "Medicinal Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Medicinal plants are traditionally used in wellness practices and hold value in research, biodiversity conservation, and household herbal gardens.",
    keyPoints: [
      "Commonly grown species: tulsi, aloe vera, neem, ashwagandha, and lemongrass.",
      "Ensure accurate botanical identification since similar species may differ.",
      "Provide well-drained soil and species-specific light conditions.",
      "Label plants clearly with both common and botanical names.",
      "Harvest sustainably without harming plant populations or natural habitats."
    ],
    additionalInfo:
      "Medicinal plants are not a substitute for professional medical advice; clinical use should be guided by qualified professionals.",
    furtherDetails:
      "Nurseries propagate authentic medicinal stock for educational institutions, conservation plots, and home kitchen gardens."
  },
  {
    id: 8,
    title: "Fruit Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Fruit plants are cultivated for edible produce and support nutrition, farm income, and home orchards. They are raised via seeds or vegetative techniques.",
    keyPoints: [
      "Popular varieties: mango, guava, pomegranate, citrus, banana, papaya, and sapota.",
      "Grafted and budded plants retain parent fruit quality and bear earlier than seedlings.",
      "Select healthy, disease-free, and accurately labelled saplings.",
      "Match varieties to local climate, soil type, and orchard spacing.",
      "Handle root balls carefully during transport and transplanting."
    ],
    additionalInfo:
      "Fruit trees require planned spacing, timely irrigation, pruning, and pest protection for productive yields.",
    furtherDetails:
      "Vegetative propagation (grafting, budding, layering) guarantees true-to-type commercial fruit traits."
  },
  {
    id: 9,
    title: "Indoor And Outdoor Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Indoor plants thrive inside homes and offices under filtered light, whereas outdoor plants grow in open landscapes exposed to direct sun, wind, and rain.",
    keyPoints: [
      "Indoor examples: money plant, snake plant, peace lily, and indoor palms.",
      "Outdoor examples: hibiscus, bougainvillea, marigold, and avenue trees.",
      "Indoor plants need indirect light and pots with proper drainage holes.",
      "Outdoor plants are chosen based on sun exposure, rainfall, and local climate.",
      "Follow individual species requirements rather than a single watering schedule."
    ],
    additionalInfo:
      "Gradually acclimatise (harden off) plants when shifting between indoor shade and outdoor sunlight.",
    furtherDetails:
      "Clear care tags indicating light, water, and temperature help buyers place plants in ideal spots."
  },
  {
    id: 10,
    title: "Ornamental Plants",
    category: "plants",
    categoryLabel: "Plant Varieties",
    overview:
      "Ornamental plants are grown primarily for aesthetic enhancement of homes, gardens, offices, roadsides, and public parks through foliage, flowers, form, or fragrance.",
    keyPoints: [
      "Flowering ornamentals: rose, marigold, hibiscus, and chrysanthemum.",
      "Foliage ornamentals: croton, dracaena, and decorative ferns.",
      "Creeping and climbing ornamentals beautify walls, trellises, and garden borders.",
      "Select species based on mature size, maintenance needs, and climate.",
      "Regular pruning, leaf cleaning, and balanced watering maintain visual appeal."
    ],
    additionalInfo:
      "Effective landscape design blends plants of varying heights, leaf textures, and blooming seasons.",
    furtherDetails:
      "Ornamental nursery stock brings greenery to urban spaces, offices, and residential balconies throughout the year."
  },
  {
    id: 11,
    title: "Soil Preparation",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Soil preparation builds a clean, aerated rooting medium that anchors plants while balancing moisture retention and drainage.",
    keyPoints: [
      "Remove stones, weeds, and crop debris from nursery beds.",
      "Use clean, loose growing media with reliable drainage.",
      "Standard potting mix combines garden soil, decomposed compost, and coarse sand.",
      "Break large soil clods and blend ingredients uniformly.",
      "Sanitize reused pots and tools to prevent soil-borne diseases.",
      "Avoid salty, polluted, or chemically contaminated soil."
    ],
    additionalInfo:
      "Media composition varies by species—succulents need extra sand/drainage, while seedlings prefer fine, light mixes.",
    furtherDetails:
      "Well-prepared media encourages strong fibrous root development and prevents waterlogging in containers."
  },
  {
    id: 12,
    title: "Seeds And Seed Germination",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "A seed houses an embryonic plant and food reserves. Germination begins when a viable seed receives adequate moisture, oxygen, and suitable temperature.",
    keyPoints: [
      "Choose mature, viable seeds from trusted, disease-free sources.",
      "Sow in clean germination trays filled with fine, well-drained media.",
      "Sow at a depth proportional to seed size; very tiny seeds are surface-sown.",
      "Keep the medium consistently moist without waterlogging.",
      "Maintain species-appropriate warmth and light levels.",
      "Transplant seedlings gently once true leaves and sturdy stems develop."
    ],
    additionalInfo:
      "Always label seed trays with the plant variety and sowing date to track germination rates.",
    furtherDetails:
      "Pre-treatments like soaking hard seed coats can speed up uniform sprouting in certain species."
  },
  {
    id: 13,
    title: "Methods Of Plant Propagation",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Plant propagation multiplies new plants either sexually via seeds or asexually (vegetatively) using stems, leaves, buds, or roots.",
    keyPoints: [
      "Seed propagation: widely used for annuals, vegetables, and rootstocks.",
      "Cutting: stem, leaf, or root sections rooted in moist media.",
      "Layering: inducing roots on a stem while still attached to the mother plant.",
      "Grafting: joining a scion and rootstock so they grow as one plant.",
      "Budding: inserting a single bud onto a compatible rootstock.",
      "Division: separating multi-stemmed clumps into individual plants."
    ],
    additionalInfo:
      "Always use healthy mother plants and sterilized sharp tools to maximize propagation success.",
    furtherDetails:
      "Vegetative propagation preserves exact genetic traits of elite fruit and ornamental cultivars."
  },
  {
    id: 14,
    title: "Watering And Irrigation",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Water drives photosynthesis, nutrient transport, and cell growth. Nursery irrigation must supply adequate moisture without saturating roots.",
    keyPoints: [
      "Adjust watering frequency by plant species, weather, pot size, and media.",
      "Use fine roses on watering cans so delicate seeds and seedlings are not washed out.",
      "Water early in the morning so foliage dries before nightfall, reducing fungal risk.",
      "Utilize watering cans, micro-sprinklers, or drip irrigation systems.",
      "Ensure every container and bed drains freely.",
      "Check topsoil moisture by touch before watering rather than watering blindly."
    ],
    additionalInfo:
      "Overwatering depletes soil oxygen and invites root-rot fungi; drip systems conserve water efficiently.",
    furtherDetails:
      "Consistent moisture management reduces transplant shock and builds resilient root systems."
  },
  {
    id: 15,
    title: "Manures And Fertilizers",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Manures and fertilizers supply essential mineral nutrition. Organic manures improve soil structure, while fertilizers deliver targeted nutrients.",
    keyPoints: [
      "Well-decomposed compost and farmyard manure enrich soil organic matter.",
      "Primary macronutrients: Nitrogen (N), Phosphorus (P), and Potassium (K).",
      "Secondary and micronutrients are required in trace amounts for healthy metabolism.",
      "Apply fertilizers strictly at recommended doses for each growth stage.",
      "Avoid over-fertilization, which burns roots and causes nutrient runoff.",
      "Store fertilizers in dry, locked areas away from children and animals."
    ],
    additionalInfo:
      "Balanced nutrition starts with quality potting media and clean water—excess fertilizer harms rather than helps.",
    furtherDetails:
      "Combining slow-release organic compost with measured mineral feeds sustains steady nursery growth."
  },
  {
    id: 16,
    title: "Tools And Equipment",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Proper nursery tools streamline potting, propagation, watering, and pruning while minimizing physical injury to plants.",
    keyPoints: [
      "Hand trowel and spade: mixing and filling potting media.",
      "Pruning shears / secateurs: clean trimming of stems and dead branches.",
      "Watering can with fine rose and hose: gentle seedling irrigation.",
      "Seed trays, polybags, and pots: organized seedling production.",
      "Plant labels and waterproof markers: tracking varieties and sowing dates.",
      "Gloves, boots, and disinfectants: worker safety and nursery hygiene."
    ],
    additionalInfo:
      "Wash, dry, and sharpen cutting tools regularly; store equipment in an organized, dry shed.",
    furtherDetails:
      "Clean, sharp blades make smooth cuts that heal rapidly and prevent pathogen transfer."
  },
  {
    id: 17,
    title: "Plant Diseases And Pest Control",
    category: "cultivation",
    categoryLabel: "Cultivation & Care",
    overview:
      "Pests and pathogens reduce plant vigour and market value. Daily scouting and preventive hygiene form the backbone of nursery plant protection.",
    keyPoints: [
      "Inspect leaves (undersides), stems, roots, and potting media routinely.",
      "Start with disease-free seeds/cuttings and isolate infected stock promptly.",
      "Maintain adequate plant spacing and airflow; avoid wet foliage overnight.",
      "Keep nursery benches free of weeds and fallen plant debris.",
      "Accurately diagnose the pest or disease before choosing a remedy.",
      "Use approved crop-protection inputs strictly per label with protective gear."
    ],
    additionalInfo:
      "Integrated Pest Management (IPM) prioritizes cultural, physical, and biological controls before chemical sprays.",
    furtherDetails:
      "Never apply unlabelled chemical mixtures; early detection stops outbreaks before they spread across benches."
  },
  {
    id: 18,
    title: "Plant Nursery Management",
    category: "management",
    categoryLabel: "Management & Impact",
    overview:
      "Nursery management coordinates layout planning, input procurement, daily cultivation routines, record keeping, grading, and customer service.",
    keyPoints: [
      "Design nursery layout for easy movement, sunlight zones, and irrigation access.",
      "Source certified seeds, clean media, and durable containers reliably.",
      "Follow daily schedules for watering, weeding, pruning, and scouting.",
      "Maintain registers for seed batches, propagation dates, inventory, and sales.",
      "Grade and label plants clearly by size and variety before sale.",
      "Educate buyers with simple planting and after-care tips."
    ],
    additionalInfo:
      "Effective management balances plant quality, production costs, and customer trust.",
    furtherDetails:
      "Accurate stock and propagation records help forecast seasonal demand and reduce unsold surplus."
  },
  {
    id: 19,
    title: "Benefits Of Plant Nursery",
    category: "management",
    categoryLabel: "Management & Impact",
    overview:
      "Plant nurseries generate broad economic, environmental, social, and educational benefits across rural and urban communities.",
    keyPoints: [
      "Supplies reliable planting stock for farms, orchards, gardens, and parks.",
      "Generates self-employment and rural/urban livelihood opportunities.",
      "Encourages kitchen gardening and community greening initiatives.",
      "Supports large-scale afforestation and ecological restoration drives.",
      "Conserves indigenous and economically valuable plant varieties.",
      "Serves as a practical training ground for students and growers."
    ],
    additionalInfo:
      "Benefits multiply when nurseries match hardy local species to buyer sites and promote responsible care.",
    furtherDetails:
      "By bridging agriculture and urban landscaping, nurseries strengthen both local economies and green cover."
  },
  {
    id: 20,
    title: "Environmental Importance Of Plants",
    category: "management",
    categoryLabel: "Management & Impact",
    overview:
      "Plants sustain life on Earth by absorbing carbon dioxide, releasing oxygen, anchoring soil, regulating water cycles, and sheltering wildlife.",
    keyPoints: [
      "Provide food, nesting sites, and habitat for birds, insects, and wildlife.",
      "Root networks bind soil particles and prevent wind and water erosion.",
      "Tree canopies cool microclimates through shade and transpiration.",
      "Vegetation improves groundwater recharge and reduces surface runoff.",
      "Native flora sustains local pollinators like bees and butterflies.",
      "Urban green spaces enhance air quality and human mental well-being."
    ],
    additionalInfo:
      "Conserving existing greenery and prioritizing native species maximize ecological resilience.",
    furtherDetails:
      "Every nursery-raised tree planted and nurtured contributes directly to climate moderation and biodiversity."
  },
  {
    id: 21,
    title: "Plant Plantation",
    category: "management",
    categoryLabel: "Management & Impact",
    overview:
      "Plantation is the planned establishment of trees, shrubs, or groundcover on a target site followed by sustained post-planting care.",
    keyPoints: [
      "Select species matched to site soil, rainfall, and purpose.",
      "Clear weeds, prepare pits, and mark proper spacing beforehand.",
      "Plant during the onset of monsoon or when soil moisture is reliable.",
      "Dig pits large enough for the root ball and plant at collar level.",
      "Water thoroughly after planting and apply mulch or tree guards.",
      "Monitor survival regularly and replace casualties promptly."
    ],
    additionalInfo:
      "Plantation success depends on ongoing watering, weeding, and protection during the first 1–2 years.",
    furtherDetails:
      "Proper pit preparation and mulching dramatically boost sapling survival rates in public and farm plantations."
  },
  {
    id: 22,
    title: "Conclusion",
    category: "management",
    categoryLabel: "Management & Impact",
    overview:
      "Plant nurseries serve as the foundation for productive orchards, vibrant gardens, biodiversity conservation, and sustainable green infrastructure.",
    keyPoints: [
      "Success relies on sound propagation techniques and clean growing conditions.",
      "Soil preparation, balanced watering, nutrition, and IPM ensure healthy stock.",
      "Accurate labelling and record keeping streamline nursery operations.",
      "Matching species to local climates ensures high field survival.",
      "Dedicated plantation and after-care turn seedlings into lasting ecosystems."
    ],
    additionalInfo:
      "A well-managed plant nursery is a hub for learning, livelihood, and sustainable development.",
    furtherDetails:
      "Every healthy plant raised in a nursery and nurtured in the ground contributes toward a greener and healthier future."
  }
];

// Plant Catalog Data
const plantCatalog = [
  {
    name: "Rose (Gulab)",
    type: "Flowering",
    icon: "🌹",
    sunlight: "Full Sun (5–6 hrs)",
    water: "Moderate (Morning)",
    propagation: "Stem Cutting / Budding",
    notes: "Perennial flowering shrub; prune faded blooms for continuous flowering."
  },
  {
    name: "Marigold (Zendu)",
    type: "Flowering",
    icon: "🌼",
    sunlight: "Full Sun",
    water: "Moderate",
    propagation: "Seeds",
    notes: "Fast-growing seasonal annual; also helps deter certain garden pests."
  },
  {
    name: "Hibiscus (Jaswand)",
    type: "Flowering",
    icon: "🌺",
    sunlight: "Full to Partial Sun",
    water: "Regular (Well-drained)",
    propagation: "Stem Cutting",
    notes: "Hardy tropical shrub producing vibrant blooms year-round."
  },
  {
    name: "Tulsi (Holy Basil)",
    type: "Medicinal",
    icon: "🌿",
    sunlight: "Bright Sunlight",
    water: "Moderate",
    propagation: "Seeds / Soft Cuttings",
    notes: "Sacred aromatic herb valued in home gardens and traditional wellness."
  },
  {
    name: "Aloe Vera",
    type: "Medicinal",
    icon: "🌵",
    sunlight: "Bright Indirect / Sun",
    water: "Low (Allow soil to dry)",
    propagation: "Offset Division (Pups)",
    notes: "Succulent medicinal species requiring sandy, fast-draining potting mix."
  },
  {
    name: "Ashwagandha",
    type: "Medicinal",
    icon: "🌱",
    sunlight: "Full Sun",
    water: "Low to Moderate",
    propagation: "Seeds",
    notes: "Drought-tolerant medicinal shrub suited to well-drained loamy soils."
  },
  {
    name: "Alphonso / Kesar Mango",
    type: "Fruit",
    icon: "🥭",
    sunlight: "Full Sun",
    water: "Moderate (Sapling stage)",
    propagation: "Veneer / Softwood Grafting",
    notes: "Grafted saplings ensure true-to-type fruit quality and early fruiting."
  },
  {
    name: "Guava (Peru)",
    type: "Fruit",
    icon: "🍏",
    sunlight: "Full Sun",
    water: "Moderate",
    propagation: "Air Layering / Grafting",
    notes: "Adaptable fruit tree yielding nutritious vitamin-C-rich fruits."
  },
  {
    name: "Snake Plant",
    type: "Indoor",
    icon: "🪴",
    sunlight: "Low to Bright Indirect",
    water: "Low (Every 7–10 days)",
    propagation: "Leaf Cutting / Division",
    notes: "Resilient indoor foliage plant ideal for homes and office desks."
  },
  {
    name: "Money Plant (Pothos)",
    type: "Indoor",
    icon: "🍃",
    sunlight: "Indirect Light",
    water: "Moderate",
    propagation: "Node Stem Cutting",
    notes: "Popular trailing indoor climber adaptable to soil pots or water jars."
  },
  {
    name: "Croton",
    type: "Ornamental",
    icon: "🍁",
    sunlight: "Bright Filtered Light",
    water: "Moderate",
    propagation: "Stem Cutting / Layering",
    notes: "Prized for colourful variegated foliage in borders and containers."
  },
  {
    name: "Bougainvillea",
    type: "Ornamental",
    icon: "🌸",
    sunlight: "Full Direct Sun",
    water: "Low once established",
    propagation: "Hardwood Cutting",
    notes: "Vigorous ornamental climber ideal for walls, gates, and roadside medians."
  }
];

// State
let activeTopicId = 1;

// DOM Elements
const topicListEl = document.getElementById("topicList");
const topicViewerEl = document.getElementById("topicViewer");
const topicSearchEl = document.getElementById("topicSearch");
const categoryFilterEl = document.getElementById("categoryFilter");
const plantGridEl = document.getElementById("plantGrid");
const plantFilterPillsEl = document.getElementById("plantFilterPills");

// Render Sidebar Topic List
function renderTopicList() {
  const query = topicSearchEl.value.trim().toLowerCase();
  const category = categoryFilterEl.value;

  const filtered = nurseryTopics.filter((t) => {
    const matchesCategory = category === "all" || t.category === category;
    const matchesText =
      t.title.toLowerCase().includes(query) ||
      t.overview.toLowerCase().includes(query) ||
      t.keyPoints.some((kp) => kp.toLowerCase().includes(query));
    return matchesCategory && matchesText;
  });

  topicListEl.innerHTML = "";

  if (filtered.length === 0) {
    topicListEl.innerHTML = `<li style="padding:0.75rem;color:#666;">No matching topics found.</li>`;
    return;
  }

  filtered.forEach((topic) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = topic.id === activeTopicId ? "active" : "";
    btn.innerHTML = `<span class="topic-num">${topic.id}.</span> <span>${topic.title}</span>`;
    btn.addEventListener("click", () => {
      activeTopicId = topic.id;
      renderTopicList();
      renderTopicViewer(topic.id);
    });
    li.appendChild(btn);
    topicListEl.appendChild(li);
  });
}

// Render Selected Topic Details
function renderTopicViewer(id) {
  const topic = nurseryTopics.find((t) => t.id === id) || nurseryTopics[0];
  const prevId = topic.id > 1 ? topic.id - 1 : null;
  const nextId = topic.id < nurseryTopics.length ? topic.id + 1 : null;

  topicViewerEl.innerHTML = `
    <div class="topic-meta">
      <span class="topic-category-tag">${topic.categoryLabel}</span>
      <small>Topic ${topic.id} of ${nurseryTopics.length}</small>
    </div>
    <h3>${topic.id}. ${topic.title}</h3>
    <p class="topic-overview">${topic.overview}</p>

    <div class="topic-box">
      <h4>Key Points & Practices</h4>
      <ul>
        ${topic.keyPoints.map((point) => `<li>${point}</li>`).join("")}
      </ul>
    </div>

    <div class="topic-details-grid">
      <div class="detail-card">
        <h4>Additional Information</h4>
        <p>${topic.additionalInfo}</p>
      </div>
      <div class="detail-card">
        <h4>Further Details & Summary</h4>
        <p>${topic.furtherDetails}</p>
      </div>
    </div>

    <div class="topic-nav-btns">
      <button class="btn btn-outline" ${!prevId ? "disabled style='opacity:0.4;cursor:not-allowed;'" : ""} onclick="changeTopic(${prevId})">
        ← Previous Topic
      </button>
      <button class="btn btn-primary" ${!nextId ? "disabled style='opacity:0.4;cursor:not-allowed;'" : ""} onclick="changeTopic(${nextId})">
        Next Topic →
      </button>
    </div>
  `;
}

window.changeTopic = function (id) {
  if (!id) return;
  activeTopicId = id;
  renderTopicList();
  renderTopicViewer(id);
};

// Render Plant Catalog
function renderPlantCatalog(filterType = "all") {
  const plants =
    filterType === "all"
      ? plantCatalog
      : plantCatalog.filter((p) => p.type === filterType);

  plantGridEl.innerHTML = plants
    .map(
      (p) => `
    <div class="plant-card">
      <div>
        <div class="plant-icon">${p.icon}</div>
        <div class="plant-type-badge">${p.type} Plant</div>
        <h4>${p.name}</h4>
        <p>${p.notes}</p>
      </div>
      <div class="plant-specs">
        <div><strong>Sunlight:</strong> ${p.sunlight}</div>
        <div><strong>Watering:</strong> ${p.water}</div>
        <div><strong>Propagation:</strong> ${p.propagation}</div>
      </div>
    </div>
  `
    )
    .join("");
}

// Pill Filter Events
plantFilterPillsEl.addEventListener("click", (e) => {
  if (!e.target.classList.contains("pill")) return;
  document.querySelectorAll(".pill").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  renderPlantCatalog(e.target.dataset.type);
});

// Potting Mix Calculator
function calculatePottingMix() {
  const type = document.getElementById("calcPlantType").value;
  const pots = Math.max(1, parseInt(document.getElementById("potCount").value, 10) || 1);
  const totalLitres = pots * 5; // Approx 5L media per standard nursery pot

  const recipes = {
    general: {
      label: "General Flowering & Outdoor Mix (2:1:1)",
      soil: 50,
      compost: 25,
      sand: 25,
      tip: "Water gently in the morning; ensure drainage holes remain clear."
    },
    indoor: {
      label: "Indoor & Foliage Aerated Mix (4:4:2)",
      soil: 40,
      compost: 40,
      sand: 20,
      tip: "Keep in bright indirect light and check top 1 inch of soil before watering."
    },
    medicinal: {
      label: "Medicinal & Herb Well-Drained Mix (4:3:3)",
      soil: 40,
      compost: 30,
      sand: 30,
      tip: "Use organic compost only; avoid synthetic sprays on culinary/medicinal herbs."
    },
    fruit: {
      label: "Fruit Sapling Nutrient Mix (5:3:2)",
      soil: 50,
      compost: 30,
      sand: 20,
      tip: "Use deep grow bags; protect graft union above soil level during planting."
    }
  };

  const selected = recipes[type];
  const soilL = ((totalLitres * selected.soil) / 100).toFixed(1);
  const compostL = ((totalLitres * selected.compost) / 100).toFixed(1);
  const sandL = ((totalLitres * selected.sand) / 100).toFixed(1);

  document.getElementById("calcResult").innerHTML = `
    <h4>${selected.label}</h4>
    <p>Estimated total growing medium for <strong>${pots} pot(s)</strong>: <strong>${totalLitres} Litres</strong></p>
    <div class="mix-bars">
      <div class="mix-item">
        <strong>${soilL} L (${selected.soil}%)</strong>
        <span>Clean Garden Soil</span>
      </div>
      <div class="mix-item">
        <strong>${compostL} L (${selected.compost}%)</strong>
        <span>Organic Compost</span>
      </div>
      <div class="mix-item">
        <strong>${sandL} L (${selected.sand}%)</strong>
        <span>Coarse Sand</span>
      </div>
    </div>
    <p><strong>Nursery Tip:</strong> ${selected.tip}</p>
  `;
}

document.getElementById("calculateMixBtn").addEventListener("click", calculatePottingMix);

// Inquiry Form Handler
document.getElementById("inquiryForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const purpose = document.getElementById("purpose").value;
  const feedback = document.getElementById("formFeedback");

  feedback.textContent = `Thank you, ${name}! Your inquiry for "${purpose}" has been recorded. Our nursery team will assist you with healthy, labelled saplings.`;
  this.reset();
});

// Search & Filter Listeners
topicSearchEl.addEventListener("input", renderTopicList);
categoryFilterEl.addEventListener("change", renderTopicList);

// Initial Render
renderTopicList();
renderTopicViewer(1);
renderPlantCatalog("all");
calculatePottingMix();
