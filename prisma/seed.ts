import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CATEGORIES = [
  {
    name: "Olfactory Studio",
    slug: "olfactory-studio",
    description: "Botanical solid perfumes and concentrated oil extraits.",
    subcategories: [
      { name: "Solid Perfumes", slug: "solid-perfumes" },
      { name: "Extrait Roll-Ons", slug: "extrait-roll-ons" },
    ],
  },
  {
    name: "Horology",
    slug: "horology",
    description: "Precision Swiss-automatic chronographs and minimalist dress timepieces.",
    subcategories: [
      { name: "Automatic Chronographs", slug: "automatic-chronographs" },
      { name: "Minimalist Dress Watches", slug: "minimalist-dress-watches" },
    ],
  },
  {
    name: "Maroquinerie",
    slug: "maroquinerie",
    description: "Full-grain Italian leather travel bags and daily carry essentials.",
    subcategories: [
      { name: "Travel & Weekenders", slug: "travel-weekenders" },
      { name: "Small Leather Goods", slug: "small-leather-goods" },
    ],
  },
  {
    name: "Sartorial",
    slug: "sartorial",
    description: "Tailored merino knitwear and structured architectural outerwear.",
    subcategories: [
      { name: "Merino & Cashmere", slug: "merino-cashmere" },
      { name: "Tailored Outerwear", slug: "tailored-outerwear" },
    ],
  },
];

const SEED_PRODUCTS = [
  // Olfactory Studio -> Solid Perfumes (4)
  {
    name: "Solid Perfume • Santal Blanc",
    slug: "solid-perfume-santal-blanc",
    subcategorySlug: "solid-perfumes",
    price: 2899,
    compareAtPrice: 4200,
    isFeatured: true,
    shortDescription: "Australian sandalwood, green cardamom, and skin amber in matte aluminum.",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Solid Perfume • Noir Vetiver",
    slug: "solid-perfume-noir-vetiver",
    subcategorySlug: "solid-perfumes",
    price: 2999,
    compareAtPrice: 4400,
    isFeatured: true,
    shortDescription: "Smoked Haitian vetiver, Calabrian bergamot, and tonka in gunmetal titanium.",
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Solid Perfume • Oud Atlas",
    slug: "solid-perfume-oud-atlas",
    subcategorySlug: "solid-perfumes",
    price: 3299,
    compareAtPrice: 4800,
    isFeatured: false,
    shortDescription: "Moroccan cedarwood, dark saffron, and dry agarwood balm.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Solid Perfume • Bergamote Pure",
    slug: "solid-perfume-bergamote-pure",
    subcategorySlug: "solid-perfumes",
    price: 2699,
    compareAtPrice: 3900,
    isFeatured: false,
    shortDescription: "Crisp Sicilian bergamot, neroli blossom, and white musk wax.",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&auto=format&fit=crop&q=80",
  },
  // Olfactory Studio -> Extrait Roll-Ons (3)
  {
    name: "Extrait Roll-On • Ambre Fumé",
    slug: "extrait-roll-on-ambre-fume",
    subcategorySlug: "extrait-roll-ons",
    price: 3499,
    compareAtPrice: 4999,
    isFeatured: false,
    shortDescription: "30% pure parfum oil with labdanum resin, vanilla bean, and incense.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Extrait Roll-On • Iris Concrete",
    slug: "extrait-roll-on-iris-concrete",
    subcategorySlug: "extrait-roll-ons",
    price: 3599,
    compareAtPrice: 5200,
    isFeatured: false,
    shortDescription: "Florentine orris butter, violet leaf, and cashmere wood oil.",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Extrait Roll-On • Figuier Sauvage",
    slug: "extrait-roll-on-figuier-sauvage",
    subcategorySlug: "extrait-roll-ons",
    price: 3199,
    compareAtPrice: 4600,
    isFeatured: false,
    shortDescription: "Wild Mediterranean fig leaf, crushed green stem, and coconut milk.",
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&auto=format&fit=crop&q=80",
  },
  // Horology -> Automatic Chronographs (3)
  {
    name: "Chronographe Obsidian 40mm",
    slug: "chronographe-obsidian-40mm",
    subcategorySlug: "automatic-chronographs",
    price: 24999,
    compareAtPrice: 36000,
    isFeatured: true,
    shortDescription: "316L brushed steel, sapphire crystal, 60-hour automatic calibre.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Chronographe Slate 41mm",
    slug: "chronographe-slate-41mm",
    subcategorySlug: "automatic-chronographs",
    price: 26499,
    compareAtPrice: 38000,
    isFeatured: false,
    shortDescription: "Sunray slate dial, tachymeter bezel, and exhibition caseback.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Tourbillon Monolith 42mm",
    slug: "tourbillon-monolith-42mm",
    subcategorySlug: "automatic-chronographs",
    price: 34999,
    compareAtPrice: 49500,
    isFeatured: false,
    shortDescription: "Open-heart balance bridge with Grade-5 titanium case.",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop&q=80",
  },
  // Horology -> Minimalist Dress Watches (3)
  {
    name: "Calibre Slim 38mm • Silver",
    slug: "calibre-slim-38mm-silver",
    subcategorySlug: "minimalist-dress-watches",
    price: 18999,
    compareAtPrice: 27000,
    isFeatured: false,
    shortDescription: "Ultra-thin 7.8mm dress profile with Italian calfskin strap.",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Atelier Petite 36mm • Midnight",
    slug: "atelier-petite-36mm-midnight",
    subcategorySlug: "minimalist-dress-watches",
    price: 17499,
    compareAtPrice: 24500,
    isFeatured: false,
    shortDescription: "Deep midnight dial with applied baton indices and sapphire glass.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Regulateur 39mm • Ivory",
    slug: "regulateur-39mm-ivory",
    subcategorySlug: "minimalist-dress-watches",
    price: 21499,
    compareAtPrice: 29999,
    isFeatured: false,
    shortDescription: "Enamel ivory dial with sub-seconds register and deployant clasp.",
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&auto=format&fit=crop&q=80",
  },
  // Maroquinerie -> Travel & Weekenders (3)
  {
    name: "Veloce Leather Weekender",
    slug: "veloce-leather-weekender",
    subcategorySlug: "travel-weekenders",
    price: 16499,
    compareAtPrice: 23500,
    isFeatured: true,
    shortDescription: "Full-grain Tuscan pebble leather cabin bag with brushed gunmetal zip.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Milano Overnight Duffle",
    slug: "milano-overnight-duffle",
    subcategorySlug: "travel-weekenders",
    price: 15299,
    compareAtPrice: 21900,
    isFeatured: false,
    shortDescription: "Structured calfskin cabin duffle with padded 16-inch laptop sleeve.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "atelier Briefcase • Espresso",
    slug: "atelier-briefcase-espresso",
    subcategorySlug: "travel-weekenders",
    price: 13999,
    compareAtPrice: 19500,
    isFeatured: false,
    shortDescription: "Architectural folio briefcase with detachable bridle shoulder strap.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop&q=80",
  },
  // Maroquinerie -> Small Leather Goods (3)
  {
    name: "Bifold Cardholder • Saffiano",
    slug: "bifold-cardholder-saffiano",
    subcategorySlug: "small-leather-goods",
    price: 3999,
    compareAtPrice: 5800,
    isFeatured: false,
    shortDescription: "Cross-hatched Italian leather slim wallet with RFID shield.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Passport Folio • Pebble Noir",
    slug: "passport-folio-pebble-noir",
    subcategorySlug: "small-leather-goods",
    price: 4499,
    compareAtPrice: 6400,
    isFeatured: false,
    shortDescription: "Travel passport cover with boarding pass slot and pen loop.",
    image: "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Valet Catchall Tray • Leather",
    slug: "valet-catchall-tray-leather",
    subcategorySlug: "small-leather-goods",
    price: 3499,
    compareAtPrice: 4999,
    isFeatured: false,
    shortDescription: "Suede-lined desk valet tray for watches, keys, and solid perfumes.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80",
  },
  // Sartorial -> Merino & Cashmere (3)
  {
    name: "Merino Polo • Charcoal Knit",
    slug: "merino-polo-charcoal-knit",
    subcategorySlug: "merino-cashmere",
    price: 5499,
    compareAtPrice: 7900,
    isFeatured: false,
    shortDescription: "18.5-micron extra-fine Italian merino wool polo with mother-of-pearl buttons.",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Cashmere Crewneck • Slate",
    slug: "cashmere-crewneck-slate",
    subcategorySlug: "merino-cashmere",
    price: 8999,
    compareAtPrice: 12500,
    isFeatured: false,
    shortDescription: "2-ply Scottish cashmere knit with ribbed architectural cuffs.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Rollneck Sweater • Ivory",
    slug: "rollneck-sweater-ivory",
    subcategorySlug: "merino-cashmere",
    price: 6299,
    compareAtPrice: 8900,
    isFeatured: false,
    shortDescription: "Fine-gauge merino turtleneck engineered for structured blazer layering.",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
  },
  // Sartorial -> Tailored Outerwear (3)
  {
    name: "Architectural Overcoat • Wool",
    slug: "architectural-overcoat-wool",
    subcategorySlug: "tailored-outerwear",
    price: 19999,
    compareAtPrice: 28500,
    isFeatured: false,
    shortDescription: "Double-faced virgin wool tailored overcoat with horn buttons.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Atelier Overshirt • Gabardine",
    slug: "atelier-overshirt-gabardine",
    subcategorySlug: "tailored-outerwear",
    price: 7499,
    compareAtPrice: 10800,
    isFeatured: false,
    shortDescription: "Water-repellent Japanese cotton gabardine overshirt with concealed placket.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Tailored Blazer • Midnight",
    slug: "tailored-blazer-midnight",
    subcategorySlug: "tailored-outerwear",
    price: 14999,
    compareAtPrice: 21500,
    isFeatured: false,
    shortDescription: "Unstructured hopsack wool blazer with Bemberg cupro half-lining.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
  },
];

async function main() {
  const subcategoryMap = new Map<string, string>();

  for (const cat of CATEGORIES) {
    const parent = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description },
      create: { name: cat.name, slug: cat.slug, description: cat.description },
    });

    for (const sub of cat.subcategories) {
      const child = await prisma.category.upsert({
        where: { slug: sub.slug },
        update: { name: sub.name, parentId: parent.id },
        create: { name: sub.name, slug: sub.slug, parentId: parent.id },
      });
      subcategoryMap.set(sub.slug, child.id);
    }
  }

  for (let i = 0; i < SEED_PRODUCTS.length; i++) {
    const item = SEED_PRODUCTS[i];
    const categoryId = subcategoryMap.get(item.subcategorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        shortDescription: item.shortDescription,
        description: item.shortDescription,
        images: [item.image],
        categoryId,
        isFeatured: item.isFeatured,
        rating: 4.8,
        reviewCount: 24 + i,
      },
      create: {
        name: item.name,
        slug: item.slug,
        shortDescription: item.shortDescription,
        description: item.shortDescription,
        images: [item.image],
        categoryId,
        isFeatured: item.isFeatured,
        rating: 4.8,
        reviewCount: 24 + i,
        variants: {
          create: [
            {
              sku: `RSV-${String(i + 1).padStart(3, "0")}-STD`,
              name: "Standard Edition",
              price: item.price,
              compareAtPrice: item.compareAtPrice,
              stock: 30,
              attributes: { edition: "Drop 001" },
            },
          ],
        },
      },
    });
  }

  console.log(`Seeded ${CATEGORIES.length} categories and ${SEED_PRODUCTS.length} products.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
