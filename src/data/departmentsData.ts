import type { Department, DeploymentStep, LaunchCheckItem } from "@/types";

export const DEPARTMENTS: Department[] = [
  { id: "plumbing", name: "Plumbing & Piping", tagline: "Pipes, fittings, drainage & water systems", icon: "Droplets", description: "From burst pipes to full bathroom installs. Residential and commercial plumbing across all estates.", hourlyRate: 800, emergencyRate: 1200, subServices: ["Leak detection & repair", "Bathroom installation", "Geyser & water heater", "Drainage & sewer unblocking", "Pipe fitting & welding", "Water tank & masonry"], tools: ["Pipe wrench", "Plunger", "Teflon tape", "Pipe cutter", "Drain snake"], tvetFocus: "Kabete N.P. Plumbing Level 6", active: true, customFeeRate: 8 },
  { id: "electrical", name: "Electrical & Wiring", tagline: "Wiring, switches, safety & installs", icon: "Zap", description: "Certified electricians for safe wiring, appliance installs and troubleshooting. EPRA-aligned practices.", hourlyRate: 900, emergencyRate: 1400, subServices: ["Full house wiring", "Switch & socket install", "Fault tracing & repair", "DB board upgrade", "Lighting design", "Appliance installation"], tools: ["Multimeter", "Test pen", "Wire stripper", "Cable", "Insulation tape"], tvetFocus: "Nairobi TTI Electrical Diploma", active: true, customFeeRate: 9 },
  { id: "carpentry", name: "Carpentry & Joinery", tagline: "Furniture, cabinets & woodwork", icon: "Hammer", description: "Custom furniture, kitchen cabinets and interior joinery built to measure.", hourlyRate: 850, emergencyRate: 1200, subServices: ["Custom furniture", "Cabinet installation", "Kitchen fittings", "Door & window fitting", "Wood repair", "Veneer finishing"], tools: ["Circular saw", "Chisel set", "Plane", "Clamps", "Sanding block"], tvetFocus: "Mombasa TTI Carpentry", active: true, customFeeRate: 8 },
  { id: "masonry", name: "Masonry, Concrete & Brickwork", tagline: "Walls, concrete, plastering", icon: "Building2", description: "Structural masonry, foundations, plastering and concrete finishing for extensions and repairs.", hourlyRate: 750, emergencyRate: 1100, subServices: ["Wall construction", "Concrete pouring", "Plastering", "Foundation work", "Paving blocks", "Column & beam work"], tools: ["Trowel", "Spirit level", "Plumb line", "Float", "Concrete mixer"], tvetFocus: "TVET Masonry Certificate", active: true, customFeeRate: 7 },
  { id: "welding", name: "Welding & Metal Fabrication", tagline: "Gates, railings & metalwork", icon: "Factory", description: "Structural and decorative metal fabrication, gates, railings and steel doors.", hourlyRate: 1100, emergencyRate: 1600, subServices: ["Gate fabrication", "Railing & balustrade", "Steel doors & windows", "Structural welding", "Furnace repair", "Metal furniture"], tools: ["Arc welder", "Grinder", "Angle meter", "Cutting torch", "C-clamps"], tvetFocus: "Nairobi TTI Welding Diploma", active: true, customFeeRate: 10 },
  { id: "painting", name: "Painting & Surface Decorating", tagline: "Interior, exterior & finishes", icon: "PaintRoller", description: "Professional painting and decorative wall finishing for homes and businesses.", hourlyRate: 600, emergencyRate: 900, subServices: ["Interior painting", "Exterior painting", "Spray painting", "Wallpaper install", "Texture & decor", "Waterproofing paint"], tools: ["Paint roller", "Brushes", "Masking tape", "Sandpaper", "Ladder"], tvetFocus: "Painting Level 4", active: true, customFeeRate: 6 },
  { id: "appliance", name: "Appliance & Electronics Repair", tagline: "Repair appliances fast", icon: "WashingMachine", description: "Repair of fridges, TVs, microwaves, and small electronics at your home.", hourlyRate: 800, emergencyRate: 1200, subServices: ["Fridge repair", "TV repair", "Microwave repair", "Washing machine", "Cooker repair", "Small electronics"], tools: ["Screwdriver set", "Multimeter", "Soldering iron", "Desoldering pump", "Heat gun"], tvetFocus: "Electronics Technology", active: true, customFeeRate: 8 },
  { id: "roofing", name: "Roofing & Waterproofing", tagline: "Roofs that last, zero leaks", icon: "CloudSun", description: "Roof installation, repair, gutter work and waterproofing for flat and pitched roofs.", hourlyRate: 850, emergencyRate: 1300, subServices: ["Roof installation", "Leak repair", "Gutter & downpipe", "Waterproofing", "Roof ventilation", "Ceiling leakage fix"], tools: ["Roofing hammer", "Snips", "Caulking gun", "Level", "Sealant"], tvetFocus: "Roofing & Construction", active: true, customFeeRate: 8 },
  { id: "tiling", name: "Tiling & Flooring Specialist", tagline: "Floor, wall & bathroom tiles", icon: "Brush", description: "Precision tiling for floors, walls, bathrooms and kitchens with clean finishes.", hourlyRate: 750, emergencyRate: 1100, subServices: ["Floor tiling", "Wall tiling", "Bathroom tiling", "Kitchen backsplash", "Grouting", "Tile repair"], tools: ["Tile cutter", "Notched trowel", "Spacer", "Grout float", "Level"], tvetFocus: "Tiling Diploma", active: true, customFeeRate: 7 },
  { id: "solar", name: "Solar & Backup Power Setup", tagline: "Solar install, inverters & batteries", icon: "Sun", description: "Solar panel installation, inverters, battery banks and backup power for homes and kiosks.", hourlyRate: 1200, emergencyRate: 1800, subServices: ["Solar panel install", "Inverter setup", "Battery bank", "Hybrid backup power", "Solar water pump", "System maintenance"], tools: ["Multimeter", "Crimping tool", "Drill", "Solar panels", "Cable"], tvetFocus: "Renewable Energy TVET", active: true, customFeeRate: 11 },
  { id: "automotive", name: "Automotive & Small Engine Repair", tagline: "Cars, bikes & small engines", icon: "Car", description: "Mechanical repair for cars, motorcycles and small engines including generators.", hourlyRate: 950, emergencyRate: 1400, subServices: ["Engine diagnostics", "Brake repair", "Transmission service", "Small engine repair", "Motorbike service", "Battery & alternator"], tools: ["Socket set", "Jack", "OBD scanner", "Torque wrench", "Oil filter wrench"], tvetFocus: "Automotive Technology", active: true, customFeeRate: 9 },
  { id: "landscaping", name: "Landscaping & Groundskeeping", tagline: "Gardens, lawns & outdoor spaces", icon: "ShoppingCart", description: "Garden design, lawn care, hedge trimming and outdoor space maintenance.", hourlyRate: 650, emergencyRate: 900, subServices: ["Garden design", "Lawn installation", "Hedge trimming", "Fence & gate install", "Horticulture care", "Outdoor lighting"], tools: ["Lawn mower", "Shears", "Spade", "Rake", "Garden hose"], tvetFocus: "Landscape & Horticulture", active: true, customFeeRate: 6 },
  { id: "tailoring", name: "Tailoring & Upholstery", tagline: "Sewing, repairs & sofa re-cover", icon: "Scissors", description: "Custom tailoring, clothing alterations and sofa/upholstery re-covering.", hourlyRate: 600, emergencyRate: 850, subServices: ["Custom tailoring", "Alterations", "Sofa re-covering", "Curtain & drapery", "Repair & hemming", "Leather repair"], tools: ["Sewing machine", "Scissors", "Tape measure", "Thread set", "Pins"], tvetFocus: "Fashion & Tailoring", active: true, customFeeRate: 6 },
  { id: "cleaning", name: "House Cleaning & Sanitization", tagline: "Deep clean, disinfect & organize", icon: "ShieldCheck", description: "Residential and office deep cleaning, sanitization and post-renovation cleanup.", hourlyRate: 500, emergencyRate: 800, subServices: ["Deep cleaning", "Sanitization", "Post-renovation clean", "Carpet shampoo", "Window cleaning", "Office cleaning"], tools: ["Vacuum", "Mop set", "Disinfectant", "Microfiber cloths", "Scrub brushes"], tvetFocus: "Cleaning & Sanitation", active: true, customFeeRate: 5 },
];

export const DEPLOYMENT_STEPS: DeploymentStep[] = [
  {
    id: "push1",
    title: "Push code to GitHub",
    description: "Create a private GitHub repo and push the project, replacing the sample README with your own pitch.",
    platform: "vercel",
    code: `git init
git add .
git commit -m "Init Mtaani Skills"
git branch -M main
git remote add origin https://github.com/you/mtaani-skills.git
git push -u origin main`,
  },
  {
    id: "push2",
    title: "Create a Netlify site",
    description: "Link your repo or drag-drop the dist folder from the dashboard.",
    platform: "netlify",
    code: `bun run build
# dist/ is your upload folder`,
  },
  { id: "vc1", title: "Import project to Vercel", description: "From vercel.com Dashboard, click Add New > Project and select your GitHub repo for Mtaani Skills.", platform: "vercel" },
  { id: "vc2", title: "Configure environment variables", description: "In Vercel Settings > Environment Variables, add your Supabase URL and anon key if connecting a database.", platform: "vercel" },
  { id: "vc3", title: "Deploy & get live URL", description: "Vercel auto-deploys on every push. Your site is instantly live on a *.vercel.app URL.", platform: "vercel" },
  { id: "nt1", title: "Connect GitHub to Netlify", description: "Netlify > Add New Site > Import an Existing Project, then authorize GitHub and pick the repo.", platform: "netlify" },
  { id: "nt2", title: "Set build command", description: "Build command: bun run build. Publish directory: dist.", platform: "netlify" },
  { id: "dm1", title: "Buy your .co.ke domain", description: "Purchased on Hostinger, Truehost, Kenya Web Experts, or a KeNIC-registered local registrar.", platform: "domain" },
  { id: "dm2", title: "Add domain to Vercel/Netlify", description: "In your hosting dashboard, add mtaaniskills.co.ke as a custom domain for the deployed project.", platform: "domain" },
  { id: "dm3", title: "Point nameservers / DNS", description: "Add an A record to the host IP (e.g. 76.76.21.21 for Vercel) and CNAME www to your vercel.app URL.", platform: "domain" },
  { id: "mp1", title: "Create Daraja sandbox account", description: "Register on developer.safaricom.co.ke and create an M-PESA sandbox app for test credentials.", platform: "mpesa" },
  {
    id: "mp2",
    title: "Get consumer key & secret",
    description: "Under your sandbox app you get Consumer Key and Consumer Secret used for OAuth token generation.",
    platform: "mpesa",
    code: `curl -u "CONSUMER_KEY:CONSUMER_SECRET" "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"`,
  },
  {
    id: "mp3",
    title: "Configure STK Push endpoint",
    description: "POST to /mpesa/stkpush/v1/processrequest with your business shortcode, passkey and callback URL.",
    platform: "mpesa",
    code: `POST https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest
{
  "BusinessShortCode": "174379",
  "TransactionType": "CustomerPayBillOnline",
  "Amount": "1500",
  "CallBackURL": "https://mtaaniskills.co.ke/api/mpesa/callback"
}`,
  },
  { id: "mp4", title: "Expose callback URL", description: "Your deployed app must expose a public HTTPS endpoint that Daraja can call when payment completes.", platform: "mpesa" },
  { id: "mp5", title: "Run sandbox simulation test", description: "Use the Daraja sandbox simulator with a test number to confirm the full STK push flow works before go-live.", platform: "mpesa" },
];

export const LAUNCH_CHECKLIST: LaunchCheckItem[] = [
  { id: "lc1", label: "SSL certificate active (https green padlock)", category: "Security", done: false },
  { id: "lc2", label: "Test site on mobile, tablet and desktop", category: "Responsive", done: false },
  { id: "lc3", label: "Admin panel can toggle departments & fee rates", category: "Admin", done: false },
  { id: "lc4", label: "Place at least 2 sample bookings end to end", category: "Bookings", done: false },
  { id: "lc5", label: "Confirm M-Pesa STK push sandbox success response", category: "Payments", done: false },
  { id: "lc6", label: "Verify reviews & escrow release flow works", category: "Payments", done: false },
  { id: "lc7", label: "Set up custom .co.ke domain in production", category: "Domain", done: false },
  { id: "lc8", label: "Add meta description & social share image", category: "SEO", done: false },
  { id: "lc9", label: "Create admin & test customer emails", category: "Accounts", done: false },
  { id: "lc10", label: "Back up production database", category: "Security", done: false },
];

export const CITIES = ["Nairobi", "Mombasa", "Nakuru", "Eldoret", "Kisumu", "Thika"];

export const DEPARTMENT_ICON: Record<string, string> = {
  Droplets: "w-5 h-5 text-emerald-600",
  Zap: "w-5 h-5 text-amber-500",
  Hammer: "w-5 h-5 text-slate-600",
  Building2: "w-5 h-5 text-slate-600",
  Factory: "w-5 h-5 text-stone-600",
  PaintRoller: "w-5 h-5 text-rose-500",
  WashingMachine: "w-5 h-5 text-cyan-600",
  CloudSun: "w-5 h-5 text-sky-500",
  Brush: "w-5 h-5 text-violet-500",
  Sun: "w-5 h-5 text-amber-500",
  Car: "w-5 h-5 text-slate-700",
  ShoppingCart: "w-5 h-5 text-green-600",
  Scissors: "w-5 h-5 text-pink-500",
  ShieldCheck: "w-5 h-5 text-emerald-500",
};