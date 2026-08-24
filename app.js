const PAGE_SIZE = 36;
const SUBMISSION_EMAIL = "danusha369@gmail.com";

const manualCafes = [
  {
    id: "mecca-coffee-foley-street-darlinghurst",
    name: "Mecca Coffee Foley Street",
    street: "Shop 11, 90 Oxford Street (enter via Foley Street)",
    suburb: "Darlinghurst",
    postcode: "2010",
    region: "East",
    lattePrice: null,
    priceNote: "No current public standard latte price was found for the Foley Street cafe",
    beanBrand: "Mecca",
    beanName: "Moonwalker Blend",
    beanOrigin: "Eastern Highlands, Papua New Guinea; Tolima, Colombia; Sul de Minas, Brazil",
    originListed: true,
    websiteUrl: "https://www.mecca.coffee/pages/mecca-coffee-foley-street",
    menuUrl: null,
    description:
      "Mecca's new Darlinghurst flagship is an intimate Foley Street coffee bar serving its Moonwalker milk blend alongside rotating single-lot coffees.",
    searchTerms: ["mecca", "foley street", "oxford street", "darlinghurst", "moonwalker", "papua new guinea", "colombia", "brazil", "east"],
    checkedDate: "24 August 2026",
  },
  {
    id: "cafe-alma-darling-quarter",
    name: "Cafe Alma",
    street: "Shop 14, 1-25 Harbour Street",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 4.3,
    priceNote: "Latte listed at $4.30 on the current Darling Quarter Ritual menu",
    beanBrand: "Chambers Fine Coffee",
    beanName: "Chambers Fine Coffee",
    beanOrigin: "Sydney-roasted specialty coffee; the current espresso blend origin is not fixed publicly",
    originListed: false,
    websiteUrl: "https://cafealma.com.au/",
    menuUrl: "https://ritual.co/order/cafe-alma-darlingquarter-sydney/91ac",
    reviewScore: 4.5,
    reviewCount: 5,
    reviewSource: "OpenTable",
    description:
      "A Darling Quarter specialty cafe serving Chambers Fine Coffee, with an unusually affordable publicly listed latte and a Mediterranean-influenced brunch menu.",
    searchTerms: ["cafe alma", "alma", "darling quarter", "darling harbour", "harbour street", "chambers", "city"],
    checkedDate: "24 August 2026",
  },
  {
    id: "adelaides-kitchen-paddington",
    name: "Adelaide's Kitchen",
    street: "9 Regent Street",
    suburb: "Paddington",
    postcode: "2021",
    region: "East",
    lattePrice: null,
    priceNote: "No current public standard latte price was found",
    beanBrand: "Lay Day Coffee",
    beanName: "Lay Day seasonal coffee",
    beanOrigin: "Seasonally sourced coffees; the current milk-coffee origin is not fixed publicly",
    originListed: false,
    websiteUrl: "https://www.instagram.com/adelaideskitchen/",
    menuUrl: null,
    description:
      "A new neighbourhood cafe in a Paddington terrace, serving Lay Day Coffee with pastries and a gradually expanding breakfast menu.",
    searchTerms: ["adelaide's kitchen", "adelaides kitchen", "paddington", "regent street", "lay day", "east"],
    checkedDate: "24 August 2026",
  },
  {
    id: "hue-coffee-crows-nest",
    name: "Hue Coffee",
    street: "2B Clarke Street",
    suburb: "Crows Nest",
    postcode: "2065",
    region: "North",
    lattePrice: null,
    priceNote: "No current public standard latte price was found",
    beanBrand: "Hue Coffee",
    beanName: "Hue micro-roastery coffee",
    beanOrigin: "House-roasted coffees rotate; the current milk-coffee origin is not fixed publicly",
    originListed: false,
    websiteUrl: "https://www.instagram.com/huecoffeesydney/",
    menuUrl: null,
    description:
      "A new Crows Nest specialty cafe and micro-roastery focused on house-roasted coffee and precision filter service.",
    searchTerms: ["hue", "hue coffee", "crows nest", "clarke street", "micro roastery", "filter", "north"],
    checkedDate: "24 August 2026",
  },
  {
    id: "stitch-coffee-marrickville",
    name: "Stitch Coffee",
    street: "15 Sydney Street",
    suburb: "Marrickville",
    postcode: "2204",
    region: "Inner West",
    lattePrice: null,
    priceNote: "No current public standard latte price was found for the Marrickville cafe",
    beanBrand: "Stitch Coffee",
    beanName: "Stitch blends and rotating single origins",
    beanOrigin: "Rotating blends and single origins; the current milk-coffee selection is not fixed publicly",
    originListed: false,
    websiteUrl: "https://stitch.coffee/pages/stores-and-stockists",
    menuUrl: null,
    description:
      "Stitch's new Marrickville cafe, roastery and retail space adds a dedicated brew bar to the Inner West coffee circuit.",
    searchTerms: ["stitch", "stitch coffee", "marrickville", "sydney street", "roastery", "brew bar", "inner west"],
    checkedDate: "24 August 2026",
  },
  {
    id: "festive-coffee-ashfield",
    name: "Festive Coffee",
    street: "2 Markham Place",
    suburb: "Ashfield",
    postcode: "2131",
    region: "Inner West",
    lattePrice: null,
    priceNote: "No current public standard latte price was found",
    beanBrand: "Festive Coffee",
    beanName: "Rotating specialty coffee",
    beanOrigin: "Rotating coffees; an Ethiopian coffee is used for the cafe's Cloud Aix signature drink",
    originListed: false,
    websiteUrl: "https://www.instagram.com/festivecoffee/",
    menuUrl: null,
    description:
      "A Taiwanese-influenced Ashfield specialty cafe pairing rotating coffee with oolong and signature drinks such as the Cloud Aix.",
    searchTerms: ["festive", "festive coffee", "ashfield", "markham place", "taiwanese", "oolong", "ethiopia", "inner west"],
    checkedDate: "24 August 2026",
  },
  {
    id: "industry-beans-castlereagh-street",
    name: "Industry Beans Castlereagh St.",
    street: "8 Castlereagh Street",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 5.9,
    priceNote: "Latte listed at $5.90 on the current Castlereagh Street Ritual menu",
    beanBrand: "Industry Beans",
    beanName: "Fitzroy Street Blend",
    beanOrigin: "Timor-Leste; Uganda; Laos",
    originListed: true,
    websiteUrl: "https://industrybeans.com/pages/castlereagh-st-sydney-cafe",
    menuUrl: "https://ritual.co/order/industry-beans-castlereagh-st-8-castlereagh-street-sydney/646992",
    description:
      "A newer CBD specialty coffee stop with a current public latte price and a house blend whose three origins are published by the roaster.",
    searchTerms: ["industry beans", "castlereagh street", "fitzroy street blend", "timor-leste", "uganda", "laos", "city"],
    checkedDate: "24 August 2026",
  },
  {
    id: "axil-coffee-surry-hills",
    name: "Axil Coffee Roasters",
    street: "365 Crown Street",
    suburb: "Surry Hills",
    postcode: "2010",
    region: "East",
    lattePrice: null,
    priceNote: "The Sydney cafe is confirmed open, but no current public latte price was found",
    beanBrand: "Axil Coffee",
    beanName: "Axil signature blends and competition coffees",
    beanOrigin: "Rotating blends and single origins; the current milk-coffee selection is not fixed publicly",
    originListed: false,
    websiteUrl: "https://axilcoffee.com.au/pages/surry-hills",
    menuUrl: null,
    description:
      "Axil's first interstate flagship opened in Surry Hills in November 2025, with its own blends, competition coffees, and a dedicated brew bar.",
    searchTerms: ["axil", "axil coffee", "crown street", "surry hills", "brew bar", "east"],
    checkedDate: "24 August 2026",
  },
  {
    id: "solstice-summer-hill",
    name: "Solstice",
    street: "117 Smith Street",
    suburb: "Summer Hill",
    postcode: "2130",
    region: "Inner West",
    lattePrice: null,
    priceNote: "No current public latte price was visible on the cafe's ordering page",
    beanBrand: "The New Paradigm",
    beanName: "Rotating single-origin coffee",
    beanOrigin: "Single-day lots that rotate; the current milk-coffee origin is not fixed publicly",
    originListed: false,
    websiteUrl: "https://www.solsticesummerhill.com.au/",
    menuUrl: "https://www.solsticesummerhill.com.au/s/order",
    description:
      "The Summer Hill flagship for local micro-roaster The New Paradigm, serving an all-single-origin coffee program with rotating lots.",
    searchTerms: ["solstice", "summer hill", "the new paradigm", "single origin", "smith street", "inner west"],
    checkedDate: "24 August 2026",
  },
  {
    id: "leaf-cafe-epping",
    name: "Leaf Cafe & Co",
    street: "74 Rawson Street",
    suburb: "Epping",
    postcode: "2121",
    region: "North",
    lattePrice: 5.0,
    priceNote: "Latte listed in the espresso section of the Epping PDF menu",
    beanBrand: "Single O",
    beanName: "Leaf signature house blend / Single O service coffee",
    beanOrigin: "Exact latte blend not publicly specified",
    originListed: false,
    websiteUrl: "https://www.leafcafe.com.au/our-stores-menus/epping/",
    menuUrl: "https://www.leafcafe.com.au/media/3542/260422-epping-web.pdf",
    description:
      "A practical Epping option with a clearly posted latte price, public menu, and a named specialty roaster behind the machine.",
    searchTerms: ["leaf", "leaf epping", "single o", "rawson street", "north"],
    checkedDate: "9 July 2026",
  },
  {
    id: "vivace-cafe-epping",
    name: "Vivace Cafe",
    street: "51 Rawson Street",
    suburb: "Epping",
    postcode: "2121",
    region: "North",
    lattePrice: 4.2,
    priceNote: "Latte is grouped with the other milk coffees on the public menu article; large +$0.80",
    beanBrand: null,
    beanName: "House espresso",
    beanOrigin: "Not publicly listed",
    originListed: false,
    websiteUrl: "https://vivacecafe.com.au/blog/our-products-and-menu",
    menuUrl: "https://vivacecafe.com.au/blog/our-products-and-menu",
    description:
      "One of the cheaper public Epping latte checks, even if the site still keeps the bean and roaster details vague.",
    searchTerms: ["vivace", "vivace epping", "rawson street", "cheap latte", "north"],
    checkedDate: "9 July 2026",
  },
  {
    id: "java-house-epping",
    name: "Java House",
    street: "2 Boronia Grove",
    suburb: "Epping",
    postcode: "2121",
    region: "North",
    lattePrice: 4.5,
    priceNote: "Latte 4.50 / 5.50 on the Epping menu PDF",
    beanBrand: "Adore",
    beanName: "Adore Coffee Roasters house coffee",
    beanOrigin: "Roaster brand listed, exact blend or origin not named by the cafe",
    originListed: false,
    websiteUrl: "https://www.javahouse.cafe/",
    menuUrl: "https://www.javahouse.cafe/menus/Java%20House%20Epping%20Menu.pdf",
    description:
      "Useful when you want an Epping cafe that at least names the roaster, even if the exact blend in the hopper is still not pinned down.",
    searchTerms: ["java house", "boronia grove", "adore", "epping", "north"],
    checkedDate: "9 July 2026",
  },
  {
    id: "afterglow-eatery-epping",
    name: "Afterglow Eatery",
    street: "1 Epping Park Drive",
    suburb: "Epping",
    postcode: "2121",
    region: "North",
    lattePrice: 5.5,
    priceNote: "Latte 5.50 / 6.50 / 7.50 in the May 2026 PDF menu",
    beanBrand: "ONA",
    beanName: "ONA Coffee",
    beanOrigin: "Roaster brand is public, but the exact espresso origin is not named on the menu",
    originListed: false,
    websiteUrl: "https://aftergloweatery.com.au/",
    menuUrl: "https://img1.wsimg.com/blobby/go/c706d752-dfe0-4086-af6b-0578ba209963/AFTERGLOW%20MENU%202026%20MAY.pdf",
    description:
      "Another solid Epping result with a live PDF menu and a named specialty roaster, even though the precise espresso origin rotates.",
    searchTerms: ["afterglow", "ona", "epping park drive", "epping", "north"],
    checkedDate: "9 July 2026",
  },
  {
    id: "kingswood-circular-quay",
    name: "Kingswood Coffee",
    street: "Circular Quay",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 5.5,
    priceNote: "Latte from the Circular Quay Ritual menu",
    beanBrand: "Kingswood",
    beanName: "Signature Milk Blend",
    beanOrigin: "Bambu, Cerrado Mineiro, Brazil; Popayan, Cauca, Colombia",
    originListed: true,
    websiteUrl: "https://kingswoodcoffee.online/products/milk-blend",
    menuUrl: "https://ritual.co/order/kingswood-coffee-circular-quay-sydney/fdfe",
    description:
      "A harbour-side comparison point if you want a verified latte price without losing the blend origin details.",
    searchTerms: ["kingswood", "circular quay", "city", "brazil", "colombia"],
    checkedDate: "9 July 2026",
  },
  {
    id: "kingswood-north-sydney-manual",
    name: "Kingswood Coffee",
    street: "North Sydney",
    suburb: "North Sydney",
    postcode: "2060",
    region: "North",
    lattePrice: 5.5,
    priceNote: "Latte from the North Sydney Ritual menu",
    beanBrand: "Kingswood",
    beanName: "Signature Milk Blend",
    beanOrigin: "Bambu, Cerrado Mineiro, Brazil; Popayan, Cauca, Colombia",
    originListed: true,
    websiteUrl: "https://kingswoodcoffee.online/products/milk-blend",
    menuUrl: "https://ritual.co/order/kingswood-coffee-north-sydney-north-sydney/2764",
    description:
      "Good if you are north of the bridge and want a public latte price plus a roaster that actually lists the blend components.",
    searchTerms: ["kingswood", "north sydney", "north", "brazil", "colombia"],
    checkedDate: "9 July 2026",
  },
  {
    id: "tobys-estate-martin-place",
    name: "Toby's Estate",
    street: "25 Martin Place",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 5.5,
    priceNote: "Latte from the 25 Martin Place Hey You menu",
    beanBrand: "Toby's Estate",
    beanName: "Woolloomooloo",
    beanOrigin: "Not publicly listed by the roaster",
    originListed: false,
    websiteUrl: "https://www.tobysestate.com.au/woolloomooloo/",
    menuUrl: "https://heyyou.com.au/restaurant/7387/tobys-estate-25-martin-place",
    description:
      "Easy to price-check in the city, but the house blend page still gives flavour notes rather than country-level sourcing.",
    searchTerms: ["tobys", "toby's", "martin place", "city", "woolloomooloo"],
    checkedDate: "9 July 2026",
  },
  {
    id: "tobys-estate-one-farrer",
    name: "Toby's Estate",
    street: "1 Farrer Place",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 5.5,
    priceNote: "Latte from the One Farrer Hey You menu",
    beanBrand: "Toby's Estate",
    beanName: "Woolloomooloo",
    beanOrigin: "Not publicly listed by the roaster",
    originListed: false,
    websiteUrl: "https://www.tobysestate.com.au/woolloomooloo/",
    menuUrl: "https://heyyou.com.au/restaurant/8153/tobys-estate-coffee-one-farrer",
    description:
      "Another central-city Toby's option with a public latte price and a blend page that stops at flavour notes.",
    searchTerms: ["tobys", "toby's", "one farrer", "city", "woolloomooloo"],
    checkedDate: "9 July 2026",
  },
  {
    id: "edition-roasters-wynyard",
    name: "Edition Roasters",
    street: "Wynyard",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 6.0,
    priceNote: "Latte from the Wynyard Ritual menu",
    beanBrand: "Edition",
    beanName: "Edition seasonal single origin",
    beanOrigin: "Rotating single origin roster; exact espresso origin changes",
    originListed: false,
    websiteUrl: "https://editionroasters.com/stores/",
    menuUrl: "https://ritual.co/order/edition-roasters-wynyard-wynyard-sydney/8685",
    description:
      "Great if you want a quality-forward CBD stop; less great if you want one fixed country of origin because the coffee rotates.",
    searchTerms: ["edition", "wynyard", "city", "single origin", "george street"],
    checkedDate: "9 July 2026",
  },
  {
    id: "edition-roasters-mid-city",
    name: "Edition Roasters",
    street: "Mid City",
    suburb: "Sydney CBD",
    postcode: "2000",
    region: "City",
    lattePrice: 6.0,
    priceNote: "Latte from the Mid City Ritual menu",
    beanBrand: "Edition",
    beanName: "Edition seasonal single origin",
    beanOrigin: "Rotating single origin roster; exact espresso origin changes",
    originListed: false,
    websiteUrl: "https://editionroasters.com/",
    menuUrl: "https://ritual.co/order/edition-roasters-mid-city-midcity-sydney-sydney/ada3",
    description:
      "Another good CBD comparison point for people who care more about a serious coffee program than a low latte price.",
    searchTerms: ["edition", "mid city", "midcity", "city", "single origin", "george street"],
    checkedDate: "9 July 2026",
  },
];

const verifiedOverrides = {
  "industry-beans-york-st-40-york-street-sydney": {
    beanBrand: "Industry Beans",
    beanName: "Fitzroy Street Blend",
    beanOrigin: "Timor-Leste; Uganda; Laos",
    originListed: true,
    websiteUrl: "https://industrybeans.com/pages/york-st-cafe",
    description:
      "The established York Street cafe remains open, with its current official page and the origins of its signature house espresso now documented.",
    searchTerms: ["industry beans", "york street", "fitzroy street blend", "timor-leste", "uganda", "laos", "city"],
    checkedDate: "13 July 2026",
  },
  "mecca-alexandria-alexandria": {
    lattePrice: 6.05,
    priceNote: "Latte from the public Hey You menu",
    beanBrand: "Mecca",
    beanName: "House Blend",
    beanOrigin: "Guji, Ethiopia; Tolima, Colombia; Eastern Highlands, Papua New Guinea",
    originListed: true,
    menuUrl: "https://heyyou.com.au/restaurant/7896/mecca-coffee-alexandria",
    websiteUrl: "https://www.mecca.coffee/products/house-blend-coffee",
    description:
      "One of the stronger transparency examples: the takeaway menu shows the latte price and the roaster lists the blend components.",
    searchTerms: ["mecca", "house blend", "ethiopia", "colombia", "papua new guinea"],
    checkedDate: "9 July 2026",
  },
  "devon-cafe-barangaroo-barangaroo": {
    lattePrice: 5.0,
    priceNote: "Latte with Devon blend on the Scotch Row menu",
    beanBrand: "Devon",
    beanName: "Devon blend",
    beanOrigin: "Brazil; Indonesia; Colombia",
    originListed: true,
    menuUrl: "https://ritual.co/order/devon-cafe-scotch-row-sydney/5d7b",
    description:
      "Good central option if you care about both a modest latte price and a menu that actually names the blend countries.",
    searchTerms: ["devon", "scotch row", "barangaroo", "brazil", "indonesia", "colombia"],
    checkedDate: "9 July 2026",
  },
  "kingswood-coffee-shop-10-680-george-street-world-square-sydney": {
    lattePrice: 5.5,
    priceNote: "Latte from the World Square Ritual menu",
    beanBrand: "Kingswood",
    beanName: "Signature Milk Blend",
    beanOrigin: "Bambu, Cerrado Mineiro, Brazil; Popayan, Cauca, Colombia",
    originListed: true,
    menuUrl: "https://ritual.co/order/kingswood-coffee-world-square-world-square-sydney/1f87",
    websiteUrl: "https://kingswoodcoffee.online/products/milk-blend",
    description:
      "A dependable CBD benchmark: mainstream location, exact latte price, and a roaster page that lists the blend components.",
    searchTerms: ["kingswood", "world square", "brazil", "colombia"],
    checkedDate: "9 July 2026",
  },
  "aslan-coffee-st-peters": {
    lattePrice: 4.0,
    priceNote: "Latte from the Council Street Ritual menu",
    beanBrand: "ASLAN",
    beanName: "ASLAN house blend / rotating single origin",
    beanOrigin: "Indonesia",
    originListed: true,
    menuUrl: "https://ritual.co/order/aslan-coffee-roasters-council-st-sydney/5d43",
    description:
      "A standout value pick: cheap verified latte, roaster-run, and the coffee identity is explicitly tied to Indonesian beans.",
    searchTerms: ["aslan", "indonesia", "council street", "st peters"],
    checkedDate: "9 July 2026",
  },
};

const quickSuburbs = [
  "Sydney CBD",
  "Surry Hills",
  "Newtown",
  "Marrickville",
  "Chatswood",
  "Epping",
  "Parramatta",
  "Manly",
];

const suburbSpotlights = [
  {
    suburb: "Surry Hills",
    copy: "Compare some of Sydney's best-known specialty coffee stops before you decide where your next latte belongs.",
  },
  {
    suburb: "Newtown",
    copy: "Good for people chasing strong cafe density, Inner West staples, and a bean-first coffee culture.",
  },
  {
    suburb: "Parramatta",
    copy: "A useful west-side guide when you want a real latte and bean comparison without heading into the city.",
  },
  {
    suburb: "Chatswood",
    copy: "Fast to browse when you need a North Shore coffee stop with a visible price, brand, or menu link.",
  },
  {
    suburb: "Epping",
    copy: "A practical suburb guide for everyday coffee drinkers who want to know prices and beans before walking in.",
  },
  {
    suburb: "Manly",
    copy: "Ideal when you want a Northern Beaches coffee option that is easier to compare before you make the trip.",
  },
];

const regionOrder = [
  "City",
  "North",
  "East",
  "Inner West",
  "West",
  "South",
  "South West",
  "Hills",
  "Northern Beaches",
  "Sutherland Shire",
  "Other Sydney",
];

const beanBrandAliases = [
  { name: "ONA", matches: [" ona ", " onacoffee ", "afterglow", "ona coffee"] },
  { name: "Toby's Estate", matches: ["toby s estate", "tobys estate"] },
  { name: "Adore", matches: ["adore coffee", "adore"] },
  { name: "Single O", matches: ["single o"] },
  { name: "Mecca", matches: ["mecca"] },
  { name: "Campos", matches: ["campos"] },
  { name: "Kingswood", matches: ["kingswood"] },
  { name: "Edition", matches: ["edition roasters", "edition coffee", "edition"] },
  { name: "ASLAN", matches: ["aslan"] },
  { name: "Industry Beans", matches: ["industry beans"] },
  { name: "Allpress", matches: ["allpress"] },
  { name: "Skittle Lane", matches: ["skittle lane"] },
  { name: "Normcore", matches: ["normcore"] },
  { name: "Pablo & Rusty's", matches: ["pablo rusty", "pablo and rusty"] },
  { name: "Sample", matches: ["sample coffee", "sample"] },
  { name: "Coffee Alchemy", matches: ["coffee alchemy", "alchemy"] },
  { name: "Little Marionette", matches: ["little marionette"] },
  { name: "Reuben Hills", matches: ["reuben hills"] },
  { name: "Seven Miles", matches: ["seven miles"] },
  { name: "Stitch", matches: ["stitch coffee"] },
];

const suburbRegionOverrides = {
  "sydney cbd": "City",
  sydney: "City",
  barangaroo: "City",
  haymarket: "City",
  ultimo: "City",
  pyrmont: "City",
  "the rocks": "City",
  "circular quay": "City",
  wynyard: "City",
  martin: "City",
  "martin place": "City",
  chippendale: "City",
  darlinghurst: "East",
  paddington: "East",
  woollahra: "East",
  bondi: "East",
  "bondi junction": "East",
  "bondi beach": "East",
  randwick: "East",
  kingsford: "East",
  maroubra: "East",
  rosebery: "East",
  "double bay": "East",
  "potts point": "East",
  alexandria: "South",
  mascot: "South",
  zetland: "South",
  waterloo: "South",
  redfern: "South",
  arncliffe: "South",
  rockdale: "South",
  kogarah: "South",
  hurstville: "South",
  botany: "South",
  newtown: "Inner West",
  enmore: "Inner West",
  erskineville: "Inner West",
  marrickville: "Inner West",
  "st peters": "Inner West",
  stanmore: "Inner West",
  annandale: "Inner West",
  glebe: "Inner West",
  leichhardt: "Inner West",
  balmain: "Inner West",
  rozelle: "Inner West",
  ashfield: "Inner West",
  "summer hill": "Inner West",
  drummoyne: "Inner West",
  chatswood: "North",
  "north sydney": "North",
  mosman: "North",
  "neutral bay": "North",
  "crows nest": "North",
  "st leonards": "North",
  artarmon: "North",
  cammeray: "North",
  cremorne: "North",
  "lane cove": "North",
  willoughby: "North",
  lindfield: "North",
  roseville: "North",
  gordon: "North",
  pymble: "North",
  killara: "North",
  hornsby: "North",
  epping: "North",
  "north epping": "North",
  ryde: "North",
  "macquarie park": "North",
  manly: "Northern Beaches",
  brookvale: "Northern Beaches",
  "dee why": "Northern Beaches",
  freshwater: "Northern Beaches",
  warriewood: "Northern Beaches",
  "mona vale": "Northern Beaches",
  collaroy: "Northern Beaches",
  avalon: "Northern Beaches",
  cronulla: "Sutherland Shire",
  caringbah: "Sutherland Shire",
  miranda: "Sutherland Shire",
  sutherland: "Sutherland Shire",
  gymea: "Sutherland Shire",
  kirrawee: "Sutherland Shire",
  engadine: "Sutherland Shire",
  menai: "Sutherland Shire",
  parramatta: "West",
  westmead: "West",
  blacktown: "West",
  penrith: "West",
  auburn: "West",
  lidcombe: "West",
  seven: "West",
  "seven hills": "West",
  wentworthville: "West",
  merrylands: "West",
  liverpool: "South West",
  campbelltown: "South West",
  casula: "South West",
  prestons: "South West",
  cabramatta: "South West",
  leppington: "South West",
  "edmondson park": "South West",
  "castle hill": "Hills",
  "baulkham hills": "Hills",
  norwest: "Hills",
  kellyville: "Hills",
  "rouse hill": "Hills",
  cherrybrook: "Hills",
  "west pennant hills": "Hills",
  "pennant hills": "Hills",
  "north rocks": "Hills",
  "the ponds": "Hills",
};

const state = {
  search: "",
  region: "all",
  bean: "all",
  sort: "featured",
  suburb: "all",
  visibleLimit: PAGE_SIZE,
};

const baseCafes = Array.isArray(window.CAFE_DATA) ? window.CAFE_DATA : [];
const dataRefreshDate = window.CAFE_DATA_UPDATED_AT || "2026-07-27";

const searchInput = document.querySelector("#search-input");
const locationFilter = document.querySelector("#location-filter");
const beanFilter = document.querySelector("#bean-filter");
const sortFilter = document.querySelector("#sort-filter");
const suburbChips = document.querySelector("#suburb-chips");
const resultsGrid = document.querySelector("#results-grid");
const resultsSummary = document.querySelector("#results-summary");
const visibleCount = document.querySelector("#visible-count");
const verifiedPriceCount = document.querySelector("#verified-price-count");
const beanCount = document.querySelector("#bean-count");
const clearFilters = document.querySelector("#clear-filters");
const checkedDate = document.querySelector("#checked-date");
const loadMoreButton = document.querySelector("#load-more");
const installAppButton = document.querySelector("#install-app");
const spotlightGrid = document.querySelector("#suburb-spotlights");
const suggestForm = document.querySelector("#suggest-form");
const suggestStatus = document.querySelector("#suggest-status");
const resultsHead = document.querySelector(".results-head");
const cardTemplate = document.querySelector("#card-template");
let deferredInstallPrompt = null;

function currency(value) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 2,
  }).format(value);
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanWebsiteUrl(url) {
  const raw = String(url || "").trim();

  if (!raw) {
    return null;
  }

  const lowered = raw.toLowerCase();
  if (lowered === "https://na" || lowered === "http://na" || lowered === "na" || lowered === "n/a") {
    return null;
  }

  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }

  return `https://${raw.replace(/^\/+/, "")}`;
}

function toFiveStar(score) {
  if (typeof score !== "number" || Number.isNaN(score) || score <= 0) {
    return null;
  }

  return Number((score / 2).toFixed(1));
}

function inferBeanBrand(record) {
  const haystack = ` ${normalizeText([record.name, record.websiteUrl, record.beanhunterUrl].join(" "))} `;

  for (const brand of beanBrandAliases) {
    if (brand.matches.some((entry) => haystack.includes(` ${normalizeText(entry)} `))) {
      return brand.name;
    }
  }

  return null;
}

function classifyRegion(cafe) {
  if (cafe.region) {
    return cafe.region;
  }

  const suburbKey = normalizeText(cafe.suburb);
  if (suburbRegionOverrides[suburbKey]) {
    return suburbRegionOverrides[suburbKey];
  }

  const postcode = Number(cafe.postcode);
  if (postcode >= 2085 && postcode <= 2108) {
    return "Northern Beaches";
  }
  if (postcode >= 2224 && postcode <= 2234) {
    return "Sutherland Shire";
  }
  if ((postcode >= 2153 && postcode <= 2156) || postcode === 2768 || postcode === 2769) {
    return "Hills";
  }
  if (postcode >= 2170 && postcode <= 2570) {
    return "South West";
  }
  if (postcode >= 2000 && postcode <= 2010) {
    return "City";
  }
  if (postcode >= 2011 && postcode <= 2036) {
    return "East";
  }
  if ((postcode >= 2037 && postcode <= 2050) || (postcode >= 2130 && postcode <= 2140)) {
    return "Inner West";
  }
  if (postcode >= 2060 && postcode <= 2121) {
    return "North";
  }
  if ((postcode >= 2141 && postcode <= 2179) || (postcode >= 2745 && postcode <= 2770)) {
    return "West";
  }
  if ((postcode >= 2015 && postcode <= 2020) || (postcode >= 2200 && postcode <= 2223)) {
    return "South";
  }

  if (typeof cafe.lat === "number" && typeof cafe.lng === "number") {
    if (cafe.lat > -33.885 && cafe.lng >= 151.195 && cafe.lng <= 151.235) {
      return "City";
    }
    if (cafe.lat > -33.86 && cafe.lng > 151.22) {
      return "Northern Beaches";
    }
    if (cafe.lat > -33.88) {
      return "North";
    }
    if (cafe.lng < 151.03 && cafe.lat < -33.92) {
      return "South West";
    }
    if (cafe.lng < 151.02) {
      return "West";
    }
    if (cafe.lng > 151.23) {
      return "East";
    }
    if (cafe.lat < -33.98) {
      return "South";
    }
  }

  return "Other Sydney";
}

function buildDirectionsUrl(cafe) {
  const destination = [cafe.street, cafe.suburb, "NSW", cafe.postcode].filter(Boolean).join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function buildLocationLine(cafe) {
  return [cafe.street, cafe.suburb, cafe.postcode ? `NSW ${cafe.postcode}` : ""].filter(Boolean).join(" • ");
}

function buildSearchTerms(cafe) {
  return [
    cafe.name,
    cafe.suburb,
    cafe.street,
    cafe.postcode,
    cafe.region,
    cafe.beanBrand,
    cafe.beanName,
    cafe.beanOrigin,
    cafe.description,
    ...(cafe.searchTerms || []),
  ].filter(Boolean);
}

function createBaseDescription(cafe) {
  if (cafe.lattePrice !== null && cafe.beanBrandListed) {
    return `${cafe.region} cafe with a verified latte price, named beans, and quick website plus directions links.`;
  }

  if (cafe.lattePrice !== null) {
    return `${cafe.region} cafe with a verified latte price and quick website plus directions links.`;
  }

  if (cafe.beanBrandListed) {
    return `${cafe.region} cafe where the beans are named publicly, even if the latte price still needs verifying.`;
  }

  return `${cafe.region} cafe in ${cafe.suburb} with review, website, and directions data ready for a pre-visit check.`;
}

function topSignal(cafe) {
  if (cafe.lattePrice !== null) {
    return `Latte ${currency(cafe.lattePrice)}`;
  }

  if (cafe.reviewScore !== null) {
    return `Review ${cafe.reviewScore.toFixed(1)}/5`;
  }

  return "Price pending";
}

function reviewSummary(cafe) {
  if (cafe.reviewScore === null) {
    return "No public review score is linked yet.";
  }

  if (cafe.reviewSource === "Google Maps") {
    return `${cafe.reviewScore.toFixed(1)} / 5 on Google Maps.`;
  }

  if (cafe.reviewSource && cafe.reviewSource !== "Beanhunter") {
    const countLabel = cafe.reviewCount > 0 ? ` from ${cafe.reviewCount} reviews` : "";
    return `${cafe.reviewScore.toFixed(1)} / 5 on ${cafe.reviewSource}${countLabel}.`;
  }

  if (cafe.reviewCount > 0) {
    return `${cafe.reviewScore.toFixed(1)} / 5 community rating from ${cafe.reviewCount} Beanhunter reviews.`;
  }

  return `${cafe.reviewScore.toFixed(1)} / 5 community rating.`;
}

function createBaseCafe(record) {
  const override = verifiedOverrides[record.id] || {};
  const websiteUrl = cleanWebsiteUrl(override.websiteUrl || record.website);
  const beanBrand = override.beanBrand || inferBeanBrand({
    ...record,
    websiteUrl,
  });
  const reviewScore = override.reviewScore ?? toFiveStar(record.totalScore);
  const region = classifyRegion({
    suburb: record.suburb,
    postcode: record.postcode,
    lat: record.lat,
    lng: record.lng,
  });
  const cafe = {
    id: record.id,
    name: record.name,
    street: record.street,
    suburb: record.suburb,
    postcode: record.postcode,
    region,
    lat: record.lat,
    lng: record.lng,
    lattePrice: typeof override.lattePrice === "number" ? override.lattePrice : null,
    priceLabel: typeof override.lattePrice === "number" ? currency(override.lattePrice) : "Not publicly verified",
    priceNote: override.priceNote || "No public latte price link is attached yet.",
    beanBrand,
    beanBrandListed: Boolean(beanBrand),
    beanName:
      override.beanName ||
      (beanBrand ? `${beanBrand} beans are named through cafe or roaster branding.` : "Not publicly named yet"),
    beanOrigin:
      override.beanOrigin ||
      (beanBrand
        ? "The bean brand is public, but the current latte origin is not pinned down publicly."
        : "Not publicly listed yet."),
    originListed: Boolean(override.originListed),
    websiteUrl: websiteUrl || record.beanhunterUrl,
    websiteLabel: websiteUrl ? "Website" : "Profile",
    hasOfficialWebsite: Boolean(websiteUrl),
    profileUrl: record.beanhunterUrl,
    directionsUrl: buildDirectionsUrl(record),
    menuUrl: override.menuUrl || null,
    reviewScore,
    reviewCount: record.reviewCount || 0,
    reviewSource: override.reviewSource || "Beanhunter",
    description: override.description || "",
    checkedDate: override.checkedDate || formatDate(dataRefreshDate),
    searchTerms: override.searchTerms || [],
  };

  cafe.description = cafe.description || createBaseDescription(cafe);
  cafe.searchTerms = buildSearchTerms(cafe);
  return cafe;
}

function createManualCafe(record) {
  const websiteUrl = cleanWebsiteUrl(record.websiteUrl);
  const fallbackLink = record.menuUrl || buildDirectionsUrl(record);
  const cafe = {
    ...record,
    lattePrice: typeof record.lattePrice === "number" ? record.lattePrice : null,
    priceLabel: typeof record.lattePrice === "number" ? currency(record.lattePrice) : "Not publicly verified",
    beanBrandListed: Boolean(record.beanBrand),
    websiteUrl: websiteUrl || fallbackLink,
    websiteLabel: websiteUrl ? "Website" : record.menuUrl ? "Menu" : "Directions",
    hasOfficialWebsite: Boolean(websiteUrl),
    profileUrl: null,
    directionsUrl: buildDirectionsUrl(record),
    reviewScore: typeof record.reviewScore === "number" ? record.reviewScore : null,
    reviewCount: record.reviewCount || 0,
    reviewSource: record.reviewSource || null,
  };

  cafe.searchTerms = buildSearchTerms(cafe);
  return cafe;
}

function canonicalKey(cafe) {
  return normalizeText([cafe.name, cafe.suburb, cafe.street].join(" "));
}

function dedupePriority(cafe) {
  return (
    (cafe.lattePrice !== null ? 500 : 0) +
    (cafe.beanBrandListed ? 150 : 0) +
    (cafe.hasOfficialWebsite ? 60 : 0) +
    (cafe.reviewScore || 0) * 10 +
    Math.min(cafe.reviewCount || 0, 50)
  );
}

function buildCafeDirectory() {
  const byKey = new Map();

  [...baseCafes.map(createBaseCafe), ...manualCafes.map(createManualCafe)].forEach((cafe) => {
    const key = canonicalKey(cafe);
    const existing = byKey.get(key);

    if (!existing || dedupePriority(cafe) > dedupePriority(existing)) {
      byKey.set(key, cafe);
    }
  });

  return Array.from(byKey.values());
}

const cafes = buildCafeDirectory();

function searchIndex(cafe) {
  return normalizeText(buildSearchTerms(cafe).join(" "));
}

function matchesSearch(cafe, term) {
  if (!term) {
    return true;
  }

  const normalizedTerm = normalizeText(term);
  const tokens = normalizedTerm.split(" ").filter(Boolean);
  const index = searchIndex(cafe);

  return tokens.every((token) => index.includes(token));
}

function matchesRegion(cafe, region) {
  if (region === "all") {
    return true;
  }

  return cafe.region === region;
}

function matchesBean(cafe, bean) {
  if (bean === "all") {
    return true;
  }

  if (bean === "unknown") {
    return !cafe.beanBrandListed;
  }

  return cafe.beanBrand === bean;
}

function matchesSuburb(cafe, suburb) {
  if (suburb === "all") {
    return true;
  }

  return cafe.suburb === suburb;
}

function featuredScore(cafe) {
  return (
    (cafe.lattePrice !== null ? 1000 : 0) +
    (cafe.beanBrandListed ? 250 : 0) +
    (cafe.hasOfficialWebsite ? 100 : 0) +
    (cafe.reviewScore || 0) * 30 +
    Math.min(cafe.reviewCount || 0, 100)
  );
}

function sortCafes(items, mode) {
  const list = [...items];

  if (mode === "review-desc") {
    return list.sort(
      (a, b) =>
        (b.reviewScore ?? -1) - (a.reviewScore ?? -1) ||
        (b.reviewCount ?? 0) - (a.reviewCount ?? 0) ||
        a.name.localeCompare(b.name),
    );
  }

  if (mode === "price-asc") {
    return list.sort((a, b) => {
      if (a.lattePrice === null && b.lattePrice === null) {
        return a.name.localeCompare(b.name);
      }
      if (a.lattePrice === null) {
        return 1;
      }
      if (b.lattePrice === null) {
        return -1;
      }
      return a.lattePrice - b.lattePrice || a.name.localeCompare(b.name);
    });
  }

  if (mode === "price-desc") {
    return list.sort((a, b) => {
      if (a.lattePrice === null && b.lattePrice === null) {
        return a.name.localeCompare(b.name);
      }
      if (a.lattePrice === null) {
        return 1;
      }
      if (b.lattePrice === null) {
        return -1;
      }
      return b.lattePrice - a.lattePrice || a.name.localeCompare(b.name);
    });
  }

  if (mode === "name-asc") {
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }

  return list.sort((a, b) => featuredScore(b) - featuredScore(a) || a.name.localeCompare(b.name));
}

function populateBeanFilter() {
  const counts = cafes.reduce((accumulator, cafe) => {
    const key = cafe.beanBrand || "unknown";
    accumulator.set(key, (accumulator.get(key) || 0) + 1);
    return accumulator;
  }, new Map());

  const preferredOrder = beanBrandAliases.map((brand) => brand.name).filter((name) => counts.has(name));
  const remaining = Array.from(counts.keys())
    .filter((key) => key !== "unknown" && !preferredOrder.includes(key))
    .sort((left, right) => left.localeCompare(right));
  const options = [...preferredOrder, ...remaining, ...(counts.has("unknown") ? ["unknown"] : [])];

  beanFilter.innerHTML = '<option value="all">All beans</option>';

  options.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent =
      value === "unknown" ? `Beans not named yet (${counts.get(value)})` : `${value} (${counts.get(value)})`;
    beanFilter.appendChild(option);
  });
}

function renderSuburbChips() {
  const values = ["all", ...quickSuburbs];

  if (state.suburb !== "all" && !values.includes(state.suburb)) {
    values.push(state.suburb);
  }

  suburbChips.innerHTML = "";

  values.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = value === "all" ? "All suburbs" : value;

    if (state.suburb === value) {
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => {
      setSuburbFilter(value);
    });

    suburbChips.appendChild(button);
  });
}

function setSuburbFilter(value, options = {}) {
  state.suburb = value;
  state.visibleLimit = PAGE_SIZE;

  if (options.resetSearch) {
    state.search = "";
    searchInput.value = "";
  }

  if (options.resetSecondaryFilters) {
    state.region = "all";
    state.bean = "all";
    locationFilter.value = "all";
    beanFilter.value = "all";
  }

  renderSuburbChips();
  render();

  if (options.scroll && resultsHead && typeof resultsHead.scrollIntoView === "function") {
    resultsHead.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function suburbItems(suburb) {
  return cafes.filter((cafe) => cafe.suburb === suburb);
}

function mostCommonBeanBrand(items) {
  const counts = new Map();

  items
    .filter((cafe) => cafe.beanBrandListed)
    .forEach((cafe) => counts.set(cafe.beanBrand, (counts.get(cafe.beanBrand) || 0) + 1));

  const ranked = Array.from(counts.entries()).sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]));
  return ranked[0]?.[0] || null;
}

function spotlightStats(suburb) {
  const items = suburbItems(suburb);
  const verified = items.filter((cafe) => cafe.lattePrice !== null);
  const cheapest = verified.length > 0 ? Math.min(...verified.map((cafe) => cafe.lattePrice)) : null;
  const topBean = mostCommonBeanBrand(items);

  return {
    total: items.length,
    verifiedPrices: verified.length,
    cheapest,
    topBean,
  };
}

function renderSpotlights() {
  if (!spotlightGrid) {
    return;
  }

  spotlightGrid.innerHTML = "";

  suburbSpotlights.forEach((spotlight) => {
    const stats = spotlightStats(spotlight.suburb);
    const card = document.createElement("article");
    card.className = "spotlight-card";

    if (state.suburb === spotlight.suburb) {
      card.classList.add("is-active");
    }

    card.innerHTML = `
      <div class="spotlight-topline">
        <span class="spotlight-tag">Suburb guide</span>
        <span class="spotlight-count">${stats.total} cafes</span>
      </div>
      <div>
        <h3>${spotlight.suburb}</h3>
        <p>${spotlight.copy}</p>
      </div>
      <div class="spotlight-stats">
        <span>${stats.verifiedPrices} latte prices</span>
        <span>${stats.cheapest !== null ? `from ${currency(stats.cheapest)}` : "price checks growing"}</span>
        <span>${stats.topBean ? `${stats.topBean} leads` : "bean data growing"}</span>
      </div>
      <button class="spotlight-button" type="button">View ${spotlight.suburb}</button>
    `;

    card.querySelector(".spotlight-button").addEventListener("click", () => {
      setSuburbFilter(spotlight.suburb, {
        resetSearch: true,
        resetSecondaryFilters: true,
        scroll: true,
      });
    });

    spotlightGrid.appendChild(card);
  });
}

function badge(text, tone) {
  const pill = document.createElement("span");
  pill.className = `badge ${tone}`;
  pill.textContent = text;
  return pill;
}

function renderCard(cafe) {
  const fragment = cardTemplate.content.cloneNode(true);

  fragment.querySelector(".card-area").textContent = cafe.region;
  fragment.querySelector(".card-price").textContent = topSignal(cafe);
  fragment.querySelector(".card-name").textContent = cafe.name;
  fragment.querySelector(".card-suburb").textContent = buildLocationLine(cafe);
  fragment.querySelector(".card-description").textContent = cafe.description;
  fragment.querySelector(".detail-price").textContent =
    cafe.lattePrice !== null ? `${currency(cafe.lattePrice)} (${cafe.priceNote})` : cafe.priceNote;
  fragment.querySelector(".detail-bean").textContent = cafe.beanName;
  fragment.querySelector(".detail-origin").textContent = cafe.beanOrigin;
  fragment.querySelector(".detail-review").textContent = reviewSummary(cafe);
  fragment.querySelector(".source-date").textContent = `Last checked: ${cafe.checkedDate}`;

  const menuLink = fragment.querySelector(".menu-link");
  if (cafe.menuUrl) {
    menuLink.href = cafe.menuUrl;
  } else {
    menuLink.remove();
  }

  const websiteLink = fragment.querySelector(".website-link");
  websiteLink.href = cafe.websiteUrl;
  websiteLink.textContent = cafe.websiteLabel;

  const directionsLink = fragment.querySelector(".directions-link");
  directionsLink.href = cafe.directionsUrl;

  const badgeRow = fragment.querySelector(".badge-row");
  badgeRow.appendChild(badge(cafe.lattePrice !== null ? "Latte verified" : "Latte still unverified", "exact"));
  badgeRow.appendChild(
    badge(cafe.beanBrandListed ? `${cafe.beanBrand} beans` : "Beans not named", cafe.beanBrandListed ? "listed" : "hidden"),
  );
  badgeRow.appendChild(badge(cafe.hasOfficialWebsite ? "Official website" : "Directory profile", "exact"));

  return fragment;
}

function renderEmptyState() {
  resultsGrid.innerHTML = `
    <div class="empty-state">
      <h3>No cafes match those filters.</h3>
      <p>Try clearing the suburb chip, widening the location area, or searching nearby spots like <strong>Epping</strong>, <strong>Surry Hills</strong>, <strong>Parramatta</strong>, or <strong>Manly</strong>.</p>
    </div>
  `;
  loadMoreButton.hidden = true;
}

function renderStats(items) {
  visibleCount.textContent = String(items.length);
  verifiedPriceCount.textContent = String(items.filter((cafe) => cafe.lattePrice !== null).length);
  beanCount.textContent = String(items.filter((cafe) => cafe.beanBrandListed).length);
}

function renderSummary(items) {
  if (items.length === 0) {
    resultsSummary.textContent = "No matches right now.";
    return;
  }

  const showing = Math.min(items.length, state.visibleLimit);
  const verifiedLattePrices = items.filter((cafe) => cafe.lattePrice !== null).length;
  const namedBeans = items.filter((cafe) => cafe.beanBrandListed).length;

  resultsSummary.textContent = `Showing ${showing} of ${items.length} cafes. ${verifiedLattePrices} have a verified latte price and ${namedBeans} publicly name the beans.`;
}

function renderLoadMore(total) {
  if (total <= state.visibleLimit) {
    loadMoreButton.hidden = true;
    return;
  }

  const remaining = total - state.visibleLimit;
  loadMoreButton.hidden = false;
  loadMoreButton.textContent = `Show ${Math.min(PAGE_SIZE, remaining)} more cafes`;
}

function render() {
  const filtered = cafes.filter((cafe) => {
    return (
      matchesSearch(cafe, state.search) &&
      matchesRegion(cafe, state.region) &&
      matchesBean(cafe, state.bean) &&
      matchesSuburb(cafe, state.suburb)
    );
  });

  const sorted = sortCafes(filtered, state.sort);
  const visibleItems = sorted.slice(0, state.visibleLimit);

  renderStats(sorted);
  renderSummary(sorted);
  renderSpotlights();
  resultsGrid.innerHTML = "";

  if (sorted.length === 0) {
    renderEmptyState();
    return;
  }

  const fragment = document.createDocumentFragment();
  visibleItems.forEach((cafe) => {
    fragment.appendChild(renderCard(cafe));
  });
  resultsGrid.appendChild(fragment);
  renderLoadMore(sorted.length);
}

function resetFilters() {
  state.search = "";
  state.region = "all";
  state.bean = "all";
  state.sort = "featured";
  state.suburb = "all";
  state.visibleLimit = PAGE_SIZE;

  searchInput.value = "";
  locationFilter.value = "all";
  beanFilter.value = "all";
  sortFilter.value = "featured";
  renderSuburbChips();
  render();
}

function applySearchTerm(value) {
  state.search = String(value || "").trim();

  if (state.search && state.suburb !== "all") {
    state.suburb = "all";
    renderSuburbChips();
  }

  state.visibleLimit = PAGE_SIZE;
  render();
}

function setupSuggestionForm() {
  if (!suggestForm || !suggestStatus) {
    return;
  }

  suggestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(suggestForm);
    const type = formData.get("type") || "Suggest a cafe";
    const cafe = String(formData.get("cafe") || "").trim();
    const suburb = String(formData.get("suburb") || "").trim();
    const link = String(formData.get("link") || "").trim();
    const notes = String(formData.get("notes") || "").trim();
    const subject = `${type}: ${cafe} (${suburb})`;
    const body = [
      `${type}`,
      "",
      `Cafe: ${cafe}`,
      `Suburb: ${suburb}`,
      `Link: ${link || "No link provided"}`,
      "",
      "Details:",
      notes,
    ].join("\n");

    window.location.href = `mailto:${SUBMISSION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    suggestStatus.textContent = "Email draft opened. If it did not appear, copy the details into your usual email app and send them through.";
    suggestForm.reset();
  });
}

function setupInstallPrompt() {
  if (!installAppButton) {
    return;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installAppButton.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installAppButton.hidden = true;
  });

  installAppButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      return;
    }

    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } finally {
      deferredInstallPrompt = null;
      installAppButton.hidden = true;
    }
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || window.location.protocol === "file:") {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}

function init() {
  checkedDate.textContent = formatDate(dataRefreshDate);
  populateBeanFilter();
  renderSuburbChips();
  render();
  setupInstallPrompt();
  setupSuggestionForm();
  registerServiceWorker();

  searchInput.addEventListener("input", (event) => {
    applySearchTerm(event.target.value);
  });

  searchInput.addEventListener("search", (event) => {
    applySearchTerm(event.target.value);
  });

  searchInput.addEventListener("change", (event) => {
    applySearchTerm(event.target.value);
  });

  locationFilter.addEventListener("change", (event) => {
    state.region = event.target.value;
    state.visibleLimit = PAGE_SIZE;
    render();
  });

  beanFilter.addEventListener("change", (event) => {
    state.bean = event.target.value;
    state.visibleLimit = PAGE_SIZE;
    render();
  });

  sortFilter.addEventListener("change", (event) => {
    state.sort = event.target.value;
    state.visibleLimit = PAGE_SIZE;
    render();
  });

  clearFilters.addEventListener("click", resetFilters);

  loadMoreButton.addEventListener("click", () => {
    state.visibleLimit += PAGE_SIZE;
    render();
  });
}

init();
