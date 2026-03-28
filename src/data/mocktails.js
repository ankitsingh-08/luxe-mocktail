export const mocktails = [
  {
    id: "crimson-blush",
    name: "THE CRIMSON BLUSH",
    eyebrow: "Signature No. 01",
    tagline:
      "An enchanting, effervescent fusion of tart and sweet, designed to awaken the senses.",
    mood: "Refreshing, vibrant, cooling",
    profile:
      "A sparkling, ruby-hued aperitif balancing Grenadine Syrup, fresh Lime, Muddled Mint Leaves, Soda Water, and Sprite.",
    experience:
      "Sweet complexity leads the opening, sharp lime tang brightens the center, botanical mint cools the mid-palate, and the finish lands crisp and lively over pristine ice.",
    accent: "rgba(159, 18, 57, 0.7)",
    accentSoft: "rgba(244, 114, 182, 0.18)",
    image: "/the-crimson-blush.jpeg",
    panelClass:
      "from-rose-950/70 via-rose-950/35 to-transparent border-rose-400/20",
    glowClass: "shadow-ruby",
    bubbleColor: "rgba(255, 179, 198, 0.3)",
    imageGlow:
      "radial-gradient(circle at center, rgba(220, 38, 38, 0.42), rgba(190, 24, 93, 0.24) 35%, transparent 68%)",
    imageBlend:
      "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18), transparent 20%), radial-gradient(circle at 50% 55%, rgba(255,96,133,0.45), transparent 30%), linear-gradient(160deg, rgba(33,4,8,0.4), rgba(137,16,55,0.72), rgba(255,204,218,0.08))",
    metrics: [
      { label: "Flavor Build", text: "Sweet grenadine, sharp lime, cooling mint" },
      { label: "Finish", text: "Crisp sparkle from soda water and Sprite" },
      { label: "Tone", text: "Refreshing, vibrant, awakening" },
    ],
    story:
      "A sparkling, ruby-hued aperitif that balanced the sweet complexity of Grenadine Syrup with the sharp tang of fresh Lime, juiced and twisted. The botanical depth of muddled Mint Leaves creates a cooling mid-palate, while the lively effervescence of Soda Water and Sprite provides a crisp, refreshing finish, balanced with a hint of artisan Sugar Syrup over pristine ice.",
    ingredients: [
      {
        name: "Grenadine Syrup",
        icon: "PG",
        quantity: "15 ml",
        detail: "Builds the signature ruby color and sweet-tart opening note.",
      },
      {
        name: "Mint Leaves",
        icon: "MT",
        quantity: "10 pcs",
        detail: "Creates the cooling botanical mid-palate and fresh aroma.",
      },
      {
        name: "Lime",
        icon: "LM",
        quantity: "1 pc",
        detail: "Adds sharp citrus tang through both juice and zest twist.",
      },
      {
        name: "Soda Water",
        icon: "SW",
        quantity: "100 ml",
        detail: "Carries the aperitif with a clean, refreshing sparkle.",
      },
      {
        name: "Sprite",
        icon: "SP",
        quantity: "60 ml",
        detail: "Rounds the finish with bright sweetness and lively fizz.",
      },
    ],
  },
  {
    id: "mango-filtrata-analcolico",
    name: "Mango Filtrata Analcolico",
    eyebrow: "Signature No. 02",
    tagline:
      "A luxurious, sun-kissed emulsion that redefines the tropical palate through texture and spice.",
    mood: "Velvety, sunlit, rich",
    profile:
      "Premium Mango Juice and Coconut Milk lifted with Vanilla Ice Cream, Fresh Lime, and Toasted Cumin.",
    experience:
      "A silky tropical opening unfolds into creamy body, vanilla softness, bright lime acidity, and a warm cumin aroma that lingers with elegant depth.",
    accent: "rgba(212, 168, 82, 0.7)",
    accentSoft: "rgba(251, 191, 36, 0.16)",
    image: "/mango-filtrata-analcolico.jpeg",
    panelClass:
      "from-amber-900/70 via-orange-900/30 to-transparent border-amber-300/20",
    glowClass: "shadow-glow",
    bubbleColor: "rgba(255, 216, 145, 0.26)",
    imageGlow:
      "radial-gradient(circle at center, rgba(245, 158, 11, 0.46), rgba(251, 191, 36, 0.22) 36%, transparent 70%)",
    imageBlend:
      "radial-gradient(circle at 35% 25%, rgba(255,250,234,0.22), transparent 18%), radial-gradient(circle at 55% 58%, rgba(255,188,64,0.35), transparent 28%), linear-gradient(160deg, rgba(41,23,3,0.45), rgba(180,123,31,0.72), rgba(255,255,255,0.05))",
    metrics: [
      { label: "Texture", text: "Velvet emulsion with creamy tropical lift" },
      { label: "Balance", text: "Bright lime against ripe mango richness" },
      { label: "Tone", text: "Luxurious, sun-kissed, full-bodied" },
    ],
    story:
      "A sophisticated, full-bodied mocktail featuring a silky base of Premium Mango Juice and Creamy Coconut Milk. This tropical duo is elevated into a rich emulsion using a scoop of Vanilla Ice Cream, creating a signature velvet mouthfeel. The sweetness is expertly balanced with the bright acidity of Fresh Lime and finished with a surprising, earthy aromatic of Hand-Toasted Cumin.",
    ingredients: [
      {
        name: "Mango Juice",
        icon: "MG",
        quantity: "120 ml",
        detail: "Forms the rich tropical core and sunlit fruit body.",
      },
      {
        name: "Coconut Milk",
        icon: "CK",
        quantity: "60 ml",
        detail: "Adds the creamy base that supports the emulsion.",
      },
      {
        name: "Vanilla Ice Cream",
        icon: "VI",
        quantity: "1 scoop",
        detail: "Brings the signature velvet mouthfeel and vanilla roundness.",
      },
      {
        name: "Fresh Lime",
        icon: "LM",
        quantity: "10-15 ml",
        detail: "Cuts through the richness with bright, balancing acidity.",
      },
      {
        name: "Toasted Cumin",
        icon: "CM",
        quantity: "A pinch",
        detail: "Leaves an earthy aromatic finish with gentle complexity.",
      },
    ],
  },
];
