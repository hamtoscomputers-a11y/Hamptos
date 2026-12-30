/**
 * What a brand page shows before any product list: the brand's own product
 * lines, then one section per product category (Ikshama, 26 Dec 2026: brand
 * details first, then the categories, then a button to all products).
 *
 * Specifications are copied from the product pages on this site, which were
 * checked against the manufacturers' own pages, or read from the model number
 * where the maker writes it there. No prices, stock levels or warranty terms.
 *
 * The build stops if a pictured product is not in its section, or if a product
 * of the brand is in no section at all.
 */
export interface BrandSection {
  /** Anchor on the brand page and tab on /brand/<slug>/products. */
  id: string
  title: string
  /** Plural noun for tiles, tabs and buttons: "access points". */
  short: string
  /** "hub/sub" categories, or a whole "hub", whose products belong here. */
  cats: string[]
  /** Categories left out again, for "switches that are not PoE". */
  except?: string[]
  text: string[]
  /** What to compare before asking for a price. */
  checks: [string, string][]
  /** Paths of two or three products pictured; of three, the large one first. */
  picks: string[]
}

export interface BrandDetails {
  /** The maker's product lines and what each one is for. */
  lines: [name: string, text: string][]
  /** Call to action between the categories. */
  help: { title: string; text: string }
  sections: BrandSection[]
}

export const BRAND_DETAILS: Record<string, BrandDetails> = {
  "tp-link": {
    lines: [
      ["Omada", "Business switches, access points and gateways, run from one controller."],
      ["Festa", "A smaller cloud-managed range for shops and single offices."],
      ["Archer and Deco", "Wi-Fi routers and mesh kits for homes."],
      ["VIGI", "Wired and 4G cameras with their own recorders."],
      ["Tapo", "Wi-Fi cameras, plugs, lights and robot vacuums, set up from a phone."],
    ],
    help: {
      title: "Building a full Omada network?",
      text: "Send the floor plan or a room count. We will list the gateway, switches and access points, check the PoE wattage and price it as one order.",
    },
    sections: [
      {
        id: "switches",
        title: "TP-Link network switches",
        short: "network switches",
        cats: ["network-switches"],
        text: [
          "The range starts at a five-port desktop switch and ends at stackable Layer 3 models with 10G ports. Most offices need something in the middle: 8, 16 or 24 Gigabit ports with PoE for the cameras and access points.",
          "Switches in the Omada range show up in the same controller as Omada access points. Unmanaged TL-SG and LS models never will, so settle that question before you compare port counts.",
        ],
        checks: [
          ["PoE budget", "The SG2210MP shares 150 W between 8 ports. The SG3428MP has 384 W for 24."],
          ["Uplinks", "SFP slots run at 1G. For 10G to the server room, look for SFP+ in the specification."],
          ["Noise", "Fanless models such as the SG2218P can sit in the room with people."],
        ],
        picks: [
          "/product/tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe",
          "/product/tplink-tl-sg2210mp-jetstream-10-port-gigabit-smart-switch-with-8-port-poe",
          "/brand/tp-link/tl-sg108e",
        ],
      },
      {
        id: "access-points",
        title: "Omada access points, controllers and bridges",
        short: "access points and controllers",
        cats: ["wireless/access-points", "wireless/controllers", "wireless/wireless-bridges"],
        text: [
          "Omada access points come as ceiling units, wall plates for hotel rooms and weatherproof models for yards. The EAP650 suits offices: AX3000 Wi-Fi 6, up to 2402 Mbps on 5 GHz, powered by an 802.3at switch port.",
          "To manage more than a few of them, add a controller. The OC200 is a pocket-size unit for small sites and the OC300 goes in a rack. Neither carries a licence fee. Bridge kits link a second building when digging a trench is not an option.",
        ],
        checks: [
          ["Where it hangs", "The EAP655-Wall fits a wall box. The EAP650-Outdoor has an IP68 housing and comes with pole and wall mounts."],
          ["Distance", "The EAP211 bridge kit is rated for links up to 1 km, the EAP215 kit for up to 5 km."],
        ],
        picks: ["/brand/tp-link/eap650", "/brand/tp-link/oc200", "/brand/tp-link/eap215-bridge-kit"],
      },
      {
        id: "gateways",
        title: "Omada gateways and VPN routers",
        short: "gateways and VPN routers",
        cats: ["routers-firewalls/routers", "routers-firewalls/gateways"],
        text: [
          "An Omada gateway joins two or more internet lines, connects branches over VPN and keeps guest traffic away from the office. The ER605 takes up to three lines and accepts a 4G dongle as backup.",
          "The ER7206 adds an SFP port and up to five lines. For a head office there is the rackmount ER8411, with two 10G SFP+ ports and dual redundant power.",
        ],
        checks: [
          ["Internet lines", "Count the lines you have now, plus a mobile backup."],
          ["Wi-Fi built in", "The ER706W includes Wi-Fi 6, which can save an access point in a small branch."],
        ],
        picks: ["/brand/tp-link/er7206", "/brand/tp-link/er605", "/brand/tp-link/er8411"],
      },
      {
        id: "wifi-routers",
        title: "Archer Wi-Fi routers and 4G/5G routers",
        short: "Wi-Fi and mobile routers",
        cats: ["routers-firewalls/wifi-routers", "routers-firewalls/mobile-routers"],
        text: [
          "Archer routers cover homes, home offices and small shops. TP-Link rates the Archer AX55 (AX3000 Wi-Fi 6, Gigabit on every port) for a three-bedroom home. Concrete walls bring that down.",
          "No fibre at the site yet? The MR and NX models take a SIM card instead: MR for 4G, NX for 5G. Outdoor versions mount on the wall facing the mast.",
        ],
        checks: [
          ["SIM or cable", "Archer AX, BE and C models need a line from your provider. MR and NX models need only a SIM with data."],
          ["Your plan's speed", "Above 100 Mbps, check that the internet port is Gigabit."],
        ],
        picks: ["/brand/tp-link/archer-ax55", "/brand/tp-link/archer-nx205", "/brand/tp-link/archer-mr600"],
      },
      {
        id: "home-wifi",
        title: "Deco mesh, range extenders and Wi-Fi adapters",
        short: "mesh kits, extenders and adapters",
        cats: ["wireless/mesh-wifi", "wireless/range-extenders", "wireless/wifi-adapters"],
        text: [
          "When one router does not reach the far bedroom, there are two ways to fix it. A Deco mesh kit replaces the Wi-Fi with several units sharing one network name. A range extender repeats the router you already own and costs less.",
          "The Deco X50 has three Gigabit ports on every unit, which helps when a TV or desktop needs a cable. For a PC with no Wi-Fi of its own, a USB adapter such as the Archer TX20U does the job.",
        ],
        checks: [
          ["Cable between units", "Deco units linked by Ethernet keep their speed. Linked over the air, some of it goes on the link."],
          ["Pack size", "Deco kits are sold in different unit counts. Tell us how many floors and rooms you have."],
        ],
        picks: ["/brand/tp-link/deco-x50", "/brand/tp-link/re715x", "/brand/tp-link/archer-tx20u"],
      },
      {
        id: "cameras",
        title: "VIGI and Tapo cameras and recorders",
        short: "cameras and recorders",
        cats: ["smart-home-security/security-cameras", "smart-home-security/video-recorders", "smart-home-security/camera-accessories"],
        text: [
          "Two camera families for two kinds of job. VIGI is the one for businesses: PoE bullet, dome and turret cameras that record to a VIGI NVR. The VIGI C340, for example, is a 4MP bullet with full-colour night vision to 30 m and an IP67 housing.",
          "Tapo cameras run on Wi-Fi and save to a microSD card, so a shop or house needs no recorder at all. The Tapo C500 pans and tilts outdoors and takes cards up to 512 GB.",
        ],
        checks: [
          ["Channels", "A recorder with 8 channels takes 8 cameras. Leave room for the ones you will add."],
          ["Power", "Some VIGI recorders have PoE ports built in. With the others you need a PoE switch."],
          ["No mains nearby", "Solar panels and 4G cameras cover gates, farms and building sites."],
        ],
        picks: ["/brand/tp-link/vigi-c340", "/brand/tp-link/tapo-c500", "/brand/tp-link/vigi-nvr1008h"],
      },
      {
        id: "smart-home",
        title: "Tapo smart home and robot vacuums",
        short: "smart home products",
        cats: ["smart-home-security/smart-home-devices", "smart-home-security/robot-vacuums"],
        text: [
          "Smart plugs, bulbs, light strips, door locks and sensors, all in the Tapo app. The Tapo P115 plug also measures what the appliance uses, and switches loads up to 3680 W.",
          "The robot vacuums sweep and mop. Dust bags, mop cloths and charging bases are listed with them, so you can order spares in the same request.",
        ],
        checks: [
          ["Hub or no hub", "Plugs and bulbs join your Wi-Fi directly. Tapo sensors and buttons need a hub such as the H100."],
          ["Lamp fitting and plug type", "Tell us the bulb base and the socket type used in your country."],
        ],
        picks: ["/brand/tp-link/tapo-rv30-max-plus", "/brand/tp-link/tapo-p115", "/brand/tp-link/tapo-h100"],
      },
      {
        id: "accessories",
        title: "Fibre modules, PoE injectors and adapters",
        short: "networking accessories",
        cats: ["networking-accessories"],
        text: [
          "The small parts that hold up an installation when they are missing. SFP modules and media converters carry the network over fibre, injectors power one device where the switch has no PoE, and USB adapters give a thin laptop its network port back.",
          "The SM311LS runs up to 20 km on single-mode fibre. The POE160S injector supplies up to 30 W to a single access point or camera.",
        ],
        checks: [
          ["Fibre type", "Single-mode and multi-mode modules are not interchangeable. Check what is in the ground first."],
          ["Both ends", "A fibre link needs a module at each end, so order them in pairs."],
        ],
        picks: ["/brand/tp-link/sm311ls", "/brand/tp-link/poe160s", "/brand/tp-link/mc220l"],
      },
    ],
  },

  ubiquiti: {
    lines: [
      ["UniFi", "Access points, switches, gateways and cameras for offices, hotels and schools, all in one app."],
      ["EdgeMAX", "EdgeRouter and EdgeSwitch, for engineers who configure each device directly."],
      ["airMAX", "Outdoor 5 GHz radios that link buildings and towers."],
      ["UISP", "Routers and power equipment for internet service providers."],
    ],
    help: {
      title: "Planning a UniFi network?",
      text: "Tell us the number of rooms and floors, and how many cameras or phones you have to power. We will match the gateway, the PoE switch and the access points, and send one price.",
    },
    sections: [
      {
        id: "access-points",
        title: "UniFi Wi-Fi access points",
        short: "access points",
        cats: ["wireless/access-points"],
        text: [
          "UniFi access points mount on the ceiling, a wall or a pole and take power and data over one cable. The U6+ is the usual starting point for offices, clinics and flats. It draws 9 W from a standard PoE port.",
          "Go to Wi-Fi 7 when the building is full of new laptops and phones. The U7-Pro adds the 6 GHz band and a 2.5 GbE port, and Ubiquiti rates it for more than 300 clients. The U7-Outdoor is sealed to IPX6 for gardens, yards and gates.",
        ],
        checks: [
          ["PoE type", "The U6+, U6-Pro and U7-Lite run on standard PoE. The U7-Pro and U7-Outdoor need PoE+."],
          ["Controller", "Access points are set up through a UniFi gateway or a UniFi Network server. Budget for one if you are starting fresh."],
        ],
        picks: ["/brand/ubiquiti/u6-plus", "/brand/ubiquiti/u7-pro", "/brand/ubiquiti/u7-outdoor"],
      },
      {
        id: "gateways",
        title: "UniFi gateways and EdgeRouters",
        short: "gateways and routers",
        cats: ["routers-firewalls"],
        text: [
          "The gateway sits between your internet line and everything else. It is the router and firewall, and on most models it also runs the UniFi software. A Cloud Gateway Ultra handles 1 Gbps with intrusion prevention on and suits a single office.",
          "Bigger sites move to the Dream Machine line. The UDM-Pro and UDM-SE inspect 3.5 Gbps and have a bay for camera recordings, and the Pro Max reaches 5 Gbps. Prefer plain routing without UniFi? The EdgeRouter X has five Gigabit ports and draws 5 W at most.",
        ],
        checks: [
          ["Internet speed", "Compare your line with the IDS/IPS figure, not the headline routing speed."],
          ["Cameras", "Only gateways with a drive bay record UniFi cameras."],
          ["Existing controller", "The UXG-Lite and UXG-Pro are gateways only. They need a UniFi controller elsewhere."],
        ],
        picks: [
          "/product/ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance",
          "/brand/ubiquiti/ucg-ultra",
          "/product/ubiquiti-er-x-edgerouter-x",
        ],
      },
      {
        id: "switches",
        title: "UniFi and EdgeSwitch network switches",
        short: "network switches",
        cats: ["network-switches"],
        text: [
          "Ubiquiti sells the same port count at several levels, and the names tell you which is which. Lite and Standard are Layer 2 Gigabit switches. Pro adds Layer 3 and 10G SFP+ uplinks. Pro Max and Enterprise bring 2.5 GbE ports for Wi-Fi 7 access points.",
          "EdgeSwitch models sit outside UniFi and are configured one by one, which some service providers prefer.",
        ],
        checks: [
          ["Watts, not ports", "The Switch 24 PoE has 95 W to share. The Pro 24 PoE has 400 W."],
          ["PoE ports", "On the Lite 8 PoE only four of the eight ports supply power."],
          ["Uplinks", "To join two or more switches at 10G, look at the UniFi Aggregation switch with eight SFP+ ports."],
        ],
        picks: [
          "/product/ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe",
          "/product/ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe",
          "/product/ubiquiti-usw-aggregation-unifi-switch-aggregation",
        ],
      },
      {
        id: "wireless-bridges",
        title: "Wireless bridges and airMAX radios",
        short: "wireless bridges",
        cats: ["wireless/wireless-bridges"],
        text: [
          "A bridge carries the network to a guard house, a second block or a tower without a trench. The UniFi Building Bridge uses 60 GHz for links up to 500 m, with a 5 GHz backup radio, and is managed next to your access points.",
          "For longer links, airMAX dishes work at 5 GHz. The LiteBeam 5AC Gen2 has a 23 dBi dish and the PowerBeam 5AC Gen2 has 25 dBi.",
        ],
        checks: [
          ["Line of sight", "Both ends must see each other. Trees and new buildings in the path will hurt the link."],
          ["Quantity", "A link needs a radio at each end. Tell us if you want a pair or a single spare."],
        ],
        picks: ["/brand/ubiquiti/ubb", "/brand/ubiquiti/lbe-5ac-gen2", "/brand/ubiquiti/pbe-5ac-gen2"],
      },
      {
        id: "accessories",
        title: "PoE adapters, SFP modules and cables",
        short: "accessories",
        cats: ["networking-accessories"],
        text: [
          "One access point and no PoE switch? The 30 W U-PoE+ adapter powers it from a wall socket. In the rack, a direct attach cable is the simplest way to join two switches at 10G, and it comes in 0.5, 1 and 3 m lengths.",
          "For fibre, the 10G multi-mode module reaches 300 m on OM3 cable. There is also an SFP+ to RJ45 module that runs at 1, 2.5, 5 or 10 Gbps over copper.",
        ],
        checks: [
          ["Passive or standard PoE", "airMAX and EdgeMAX gear often uses 24 V passive PoE. UniFi access points use 802.3af or 802.3at. Do not mix the adapters."],
        ],
        picks: ["/brand/ubiquiti/u-poe-plus", "/brand/ubiquiti/uacc-dac-sfp10", "/brand/ubiquiti/uacc-cm-rj45-mg"],
      },
    ],
  },

  mikrotik: {
    lines: [
      ["Cloud Core Router (CCR)", "Rack routers for ISPs, data rooms and busy head offices."],
      ["RouterBOARD (RB)", "Small routers for branches, homes and wireless sites."],
      ["Cloud Router Switch (CRS)", "Switches that also run RouterOS, from Gigabit to 100G ports."],
      ["Cloud Smart Switch (CSS)", "Simpler managed switches that run SwOS."],
    ],
    help: {
      title: "Not sure which MikroTik fits the traffic?",
      text: "Give us the internet speed, the number of users and any VPN or queue rules you run today. We will suggest a router and a switch, and price the quantity you need.",
    },
    sections: [
      {
        id: "routers",
        title: "MikroTik routers",
        short: "routers",
        cats: ["routers-firewalls/routers"],
        text: [
          "Every MikroTik router runs RouterOS, so a configuration you know from a small RouterBOARD carries over to a Cloud Core Router. What changes is the hardware behind it.",
          "The RB750r2 has five ports and suits a small branch. The hAP lite and the RB951 models add Wi-Fi for a home or a one-room office. The RB1100AHx4 is a 1U rack router for a larger office. At an ISP edge, the CCR2004-1G-12S+2XS gives you twelve 10G SFP+ ports and two 25G SFP28 ports.",
        ],
        checks: [
          ["Port types", "In CCR2004-16G-2S+, 16G is sixteen Gigabit copper ports and 2S+ is two 10G SFP+ slots."],
          ["Who will set it up", "RouterOS gives an engineer full control. It is not a plug-and-play home router."],
        ],
        picks: [
          "/product/mikrotik-ccr2004-16g-2spc-cloud-core-router-88e6191",
          "/product/mikrotik-rb750r2-5-port-router",
          "/product/mikrotik-rb1100dx4-rb1100ahx4-dude-edition-powerful-1u-rackmount-router",
        ],
      },
      {
        id: "cloud-router-switches",
        title: "Cloud Router Switches",
        short: "Cloud Router Switches",
        cats: ["network-switches/cloud-router-switches"],
        text: [
          "The CRS range runs from small desktop units to 100G rack switches. The CRS317-1G-16S+ puts sixteen SFP+ slots in one rack unit, and the CRS326-24G-2S+ is the everyday 24-port Gigabit model with two 10G uplinks.",
          "For cameras and access points, look for a P in the port code. The CRS328-24P-4S+ feeds 24 PoE ports and has four SFP+ uplinks.",
        ],
        checks: [
          ["Reading the name", "G is Gigabit copper, P is PoE output, S is SFP, S+ is SFP+ at 10G and XQ is 100G QSFP28."],
          ["IN, RM or OUT", "IN is a desktop case, RM a rack case and OUT a weatherproof one for poles and walls."],
          ["Routing on a switch", "CRS models can route, but heavy firewall and VPN work belongs on a CCR."],
        ],
        picks: [
          "/product/mikrotik-crs328-24p-4srm-24-port-gigabit-ethernet-router",
          "/product/mikrotik-crs317-1g-16srm-cloud-router-switch",
          "/product/mikrotik-crs326-24g-2srm-cloud-router-switch",
        ],
      },
      {
        id: "smart-switches",
        title: "Smart switches and outdoor Wi-Fi",
        short: "smart switches and outdoor Wi-Fi",
        cats: ["network-switches/managed-switches", "network-switches/poe-switches", "wireless/access-points", "networking-accessories/other-accessories"],
        text: [
          "CSS switches do VLANs and port control without the full RouterOS. The CSS326-24G-2S+ is the rack model with 24 Gigabit ports, and the CSS610-8P-2S+ powers eight devices from a small case.",
          "The mANTBox 52 15s is here too. It is an outdoor base station with a 15 dBi sector antenna built in, for a yard, a campus or a small wireless ISP.",
        ],
        checks: [
          ["RouterOS needed?", "CSS switches run SwOS only. If you plan to script or route on the switch, choose a CRS."],
          ["PoE output", "Only models with a P in the port code supply power."],
        ],
        picks: [
          "/product/mikrotik-css326-24g-2srm-24-port-gigabit-ethernet-switch",
          "/product/mikrotik-css610-8p-2sin-8x-gigabit-poe-out-ports-switch",
          "/product/mikrotik-rbd22ugs-5hpacd2hnd-15s-base-station-mantbox-52-15s",
        ],
      },
    ],
  },

  huawei: {
    lines: [
      ["eKitEngine", "The S110, S220, S310 and similar switches for small and medium offices."],
      ["CloudEngine", "Campus switches such as the S5735 for larger networks."],
      ["HiSecEngine USG", "Next-generation firewalls, from a desktop unit upwards."],
      ["AC and S380", "Wireless controllers and multi-service gateways."],
    ],
    help: {
      title: "Have a Huawei bill of materials?",
      text: "Send it with the part numbers. We will check the host units, licences and accessories against each other and quote the full list.",
    },
    sections: [
      {
        id: "poe-switches",
        title: "Huawei PoE switches",
        short: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "These switches power cameras, phones and access points on 8, 16, 24 or 48 Gigabit ports. The S310-24P4X is a good reference point: 24 PoE+ ports, a 400 W budget and four 10GE uplinks in a case only 220 mm deep.",
          "On that model the ports stay powered while the switch restarts for a software upgrade, so phones and cameras do not drop out.",
        ],
        checks: [
          ["P, LP or T", "P and LP models supply PoE+, with LP on the lower budget. T models have no PoE."],
          ["The last letters", "4S means four 1G SFP uplinks and 4X means four 10G SFP+."],
          ["2.5G ports", "PN models include 2.5G copper ports for faster access points."],
        ],
        picks: [
          "/product/huawei-s310-24p4x-cloudengine-series-24-port-poe-gigabit-switch-98012382",
          "/product/huawei-s110-8p2st-8-port-gigabit-poe-switch-98012269",
          "/product/huawei-s220-48p4x-48-port-poe-gigabit-switch-98012378",
        ],
      },
      {
        id: "managed-switches",
        title: "Huawei access and core switches",
        short: "access and core switches",
        cats: ["network-switches/managed-switches", "network-switches/core-aggregation-switches"],
        except: ["network-switches/poe-switches"],
        text: [
          "For desks, servers and links between floors, a switch without PoE costs less and runs cooler. The S220-24T4X and S310-24T4X both give you 24 Gigabit ports with four 10G uplinks.",
          "Where fibre arrives from other buildings, choose an ST or S model: the S310-24ST4X has 24 SFP ports. At the centre, the S620-24T16X8Y2CZ combines copper, 10GE and faster fibre ports in one core switch.",
        ],
        checks: [
          ["Copper or fibre", "T is copper RJ45. S or ST is SFP, and the modules are ordered separately."],
          ["Room to grow", "If you expect a 10G server later, take the 4X version now."],
        ],
        picks: [
          "/product/huawei-s310-24t4x-gigabit-ethernet-switch-98012381",
          "/product/huawei-s310-24st4x-24-sfp-ports-switch-98012532",
          "/product/huawei-s220-24t4x-gigabit-ethernet-switch",
        ],
      },
      {
        id: "firewalls",
        title: "Huawei USG firewalls",
        short: "firewalls",
        cats: ["routers-firewalls/firewalls"],
        text: [
          "The USG6000E-S03 is a desktop firewall that Huawei rates for around 400 users. It passes 5 Gbit/s as a plain firewall and 650 Mbit/s with application control, intrusion prevention and antivirus all switched on. Size it by the second number.",
          "It also terminates up to 2,000 IPsec tunnels, so one unit at head office can take in many branches.",
        ],
        checks: [
          ["Part number", "The same model name appears with several part numbers. 02355YXH is the S03 unit itself with AC power. Send us the code from your tender so we quote the right item."],
          ["Subscriptions", "Security updates run on a time licence. Say how many years you want covered."],
        ],
        picks: [
          "/product/huawei-usg6000e-s03-ekitengine-firewall-switch-02355yxh",
          "/product/huawei-usg6000e-s13-ac-ekitengine-switch-02355yxm",
          "/product/huawei-usg6000e-s13-ekitengine-switch-advanced-network-security-and-performance",
        ],
      },
      {
        id: "gateways",
        title: "Gateways and wireless controllers",
        short: "gateways and controllers",
        cats: ["routers-firewalls/gateways", "wireless/controllers"],
        text: [
          "The S380 gateways are multi-service units for a shop or small office, in two sizes: S380-L4T1T and S380-S8P2T.",
          "The AC650-128AP is for sites with many Huawei access points. One desktop box manages up to 128 of them and 1,024 users, which covers a school or a mid-sized hotel. It works with Huawei access points from 802.11n up to 802.11be, mixed on one network.",
        ],
        checks: [
          ["Access point brand", "The AC650 manages Huawei access points only."],
          ["Growth", "Count the access points you will have in two years, then compare that with 128."],
        ],
        picks: [
          "/product/huawei-ac650-128ap-wireless-access-controller-02355ncg",
          "/product/huawei-s380-s8p2t-multi-service-gateway-98012180",
          "/product/huawei-ekitengine-s380-l4t1t-multi-service-gateway",
        ],
      },
    ],
  },

  "d-link": {
    lines: [
      ["DGS and DES switches", "DGS models are Gigabit. DES models are 10/100."],
      ["DGS-1210 and DGS-1100", "Smart managed switches with a web interface and VLANs."],
      ["DGS-3130 and DGS-3630", "Stackable switches for the centre of the network."],
      ["DAP and Nuclias", "Business access points, and D-Link's network management."],
    ],
    help: {
      title: "Replacing old D-Link switches?",
      text: "Send us the model numbers on the labels. We will suggest the current equivalent with the same ports or better, and price the whole swap.",
    },
    sections: [
      {
        id: "poe-switches",
        title: "D-Link PoE switches",
        short: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "D-Link makes PoE switches for two jobs. The F series and DSS models are built for CCTV, several with a long-range mode for cameras at the far end of a yard. The DGS-1210 series is for offices that want VLANs and a web page to manage them.",
          "In the DGS-1210 line, the 28P has 193 W for its 24 PoE ports. The 28MP has the same ports and 370 W.",
        ],
        checks: [
          ["Camera count", "Allow one port per camera, a spare or two, and an uplink to the recorder."],
          ["10/100 or Gigabit", "A single camera is fine on 10/100. The uplink should be Gigabit."],
        ],
        picks: [
          "/product/d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch",
          "/product/d-link-dgs-f1016p-16-port-gigabit-unmanaged-poe-switch-2-sfp",
          "/brand/d-link/dgs-1100-08pv2",
        ],
      },
      {
        id: "switches",
        title: "D-Link switches without PoE",
        short: "desktop, smart and core switches",
        cats: ["network-switches"],
        except: ["network-switches/poe-switches"],
        text: [
          "For a few desks, the five-port DGS-105 or DGS-1005A works out of the box with nothing to configure. The DGS-1024C and DGS-1016C do the same job for a whole room.",
          "In the main cabinet, the DGS-3130 models stack, so several units are managed as one. The DGS-3630-28SC is a Layer 3 fibre switch that brings the floors together.",
        ],
        checks: [
          ["Managed or not", "An unmanaged switch cannot separate guests, cameras and office traffic. If you need that, start at the DGS-1210."],
          ["Port count", "Count the wall sockets in use, then go one size up."],
        ],
        picks: [
          "/product/d-link-dgs-3130-30ts-lite-layer-3-stackable-managed-gigabit-switch",
          "/product/d-link-dgs-1024c-24-port-gigabit-unmanaged-switch",
          "/product/d-link-dgs-105-5-port-gigabit-unmanaged-desktop-switch",
        ],
      },
      {
        id: "access-points",
        title: "D-Link access points and wireless bridge",
        short: "access points and bridges",
        cats: ["wireless"],
        text: [
          "The DAP-X3060 is the fastest of the group: AX3000 Wi-Fi 6 with a 2.5 GbE port. The DAP-X2810 (AX1800) covers ordinary offices, and both can be managed from D-Link's Nuclias Connect software.",
          "Outdoors, the DAP-3666 has an IP68 housing and works from -30 to 60 °C. The DAP-3712 is a point-to-point bridge rated for links up to 20 km.",
        ],
        checks: [
          ["Old and new together", "Wi-Fi 6 access points still serve older phones and laptops."],
          ["Power", "The access points run on PoE. Check that your switch has ports and watts to spare."],
        ],
        picks: ["/brand/d-link/dap-x3060", "/brand/d-link/dap-3666", "/brand/d-link/dap-3712"],
      },
      {
        id: "routers",
        title: "D-Link routers, gateways and phone systems",
        short: "routers and phone systems",
        cats: ["routers-firewalls", "ip-telephony"],
        text: [
          "The DSR-250V2 is a VPN router for a small company: two internet lines, a 950 Mbps firewall and up to 75 VPN tunnels. The DBG-2000 is the gateway for networks run from the Nuclias cloud.",
          "D-Link also makes office telephony. The DVX-3000 is an IP PBX, and the DVG-6008S gateway connects eight analogue phone lines to a VoIP system.",
        ],
        checks: [
          ["Home or office", "The DIR-3040 is a tri-band home router. For branch VPNs choose the DSR-250V2."],
          ["Phone lines", "Tell us if your provider delivers SIP, analogue lines or a PRI. The PBX needs the matching interface."],
        ],
        picks: [
          "/brand/d-link/dsr-250v2",
          "/product/d-link-dbg-2000-nuclias-cloud-sd-wan-security-gateway",
          "/product/d-link-dvx-3000-ip-pbx-system",
        ],
      },
      {
        id: "accessories",
        title: "D-Link fibre modules and accessories",
        short: "fibre modules and accessories",
        cats: ["networking-accessories"],
        text: [
          "Three modules cover most D-Link fibre links. The DEM-311GT is Gigabit on multi-mode fibre up to 550 m. The DEM-310GT does 10 km on single-mode, and the DEM-432XT does 10 km at 10G.",
          "The DPE-301GI adds PoE+ to a single cable, up to 30 W, when you have one access point and no PoE switch.",
        ],
        checks: [["Slot speed", "A 10G module needs an SFP+ slot. In a 1G SFP slot, order the Gigabit version."]],
        picks: ["/brand/d-link/dem-310gt", "/brand/d-link/dem-432xt", "/brand/d-link/dpe-301gi"],
      },
    ],
  },

  grandstream: {
    lines: [
      ["GRP", "Desk phones, from a two-line model to a 7-inch touchscreen."],
      ["UCM", "IP PBX units that run the phone system on your own site."],
      ["GWN", "Switches, access points and routers, managed from GWN.Cloud."],
      ["GCC", "Router, firewall, switch and PBX in one box for small offices."],
    ],
    help: {
      title: "Moving your office to IP phones?",
      text: "Tell us how many people need a phone, how many lines come in, and if there is a reception desk. We will put the PBX, phones and PoE switch on one quotation.",
    },
    sections: [
      {
        id: "ip-phones",
        title: "Grandstream IP phones and door systems",
        short: "IP phones and intercoms",
        cats: ["ip-telephony"],
        except: ["ip-telephony/ip-pbx-voip-gateways"],
        text: [
          "An office usually needs two models: a basic one for desks, such as the two-line GRP2602P, and a larger one for reception. The GRP2615 has ten lines and 40 speed-dial keys that show who is on a call. At the top is the GRP2670, with a 7-inch touchscreen.",
          "Staff who walk around get a cordless DP720 handset. One DP750 base takes five of them. The range also has a door intercom with camera and card reader (GDS3710), a paging speaker and a USB headset.",
        ],
        checks: [
          ["Power", "The desk phones here take PoE. Without a PoE switch, ask for power adapters."],
          ["PC port", "If the computer plugs into the phone, choose a Gigabit model. The GRP2602P and GRP2612P have 10/100 ports."],
        ],
        picks: ["/brand/grandstream/grp2615", "/brand/grandstream/grp2602p", "/brand/grandstream/dp720"],
      },
      {
        id: "ip-pbx",
        title: "UCM IP PBX and analogue adapters",
        short: "IP PBX and adapters",
        cats: ["ip-telephony/ip-pbx-voip-gateways"],
        text: [
          "The PBX connects the phones to each other and to the outside lines. The UCM6302A handles up to 500 users and 75 calls at the same moment. The UCM6304A doubles both.",
          "Old analogue phones and fax machines can stay. The HT802 adapter connects two of them to the new system.",
        ],
        checks: [
          ["Calls at once", "Not everyone is on the phone together. Size by the busiest hour, not by headcount."],
          ["Analogue lines", "Each FXO port takes one line from the phone company: two on the UCM6302A, four on the UCM6304A."],
        ],
        picks: ["/brand/grandstream/ucm6304a", "/brand/grandstream/ucm6302a", "/brand/grandstream/ht802"],
      },
      {
        id: "switches",
        title: "GWN network switches",
        short: "network switches",
        cats: ["network-switches"],
        text: [
          "GWN switches start with the five-port GWN7700 for a desk. The GWN7800 series is managed and comes with 8, 16 or 24 ports, and a P at the end of the name means PoE: the GWN7803P delivers 370 W over 24 ports.",
          "The GWN7821P has eight 2.5G PoE ports and two 10G uplinks for Wi-Fi 6 access points. The GWN7830 models collect the other switches at the centre of the building.",
        ],
        checks: [
          ["Phones and access points together", "Add up the watts of both before you choose between the 8, 16 and 24-port models."],
          ["Management", "GWN7700 models are unmanaged. Voice VLANs need a managed model."],
        ],
        picks: [
          "/product/grandstream-gwn7803p-enterprise-layer-2-managed-network-switch",
          "/brand/grandstream/gwn7821p",
          "/product/grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch",
        ],
      },
      {
        id: "access-points",
        title: "GWN Wi-Fi access points",
        short: "access points",
        cats: ["wireless/access-points"],
        text: [
          "The GWN7660 can run the show for a small site: its built-in controller manages up to 50 access points, so you do not buy a separate one. Halls and busy floors call for the GWN7664, rated for up to 750 clients.",
          "For grounds and car parks, the GWN7660LR covers up to 250 m and the GWN7664ELR up to 300 m. The GWN7604 is made for hotel rooms. It mounts on the wall and has a small switch for the room's phone and TV.",
        ],
        checks: [
          ["Range on paper", "Outdoor figures assume a clear view. Walls and trees shorten them."],
          ["Uplink", "The GWN7664 has a 2.5G port. Pair it with a 2.5G switch to get the benefit."],
        ],
        picks: ["/brand/grandstream/gwn7664", "/brand/grandstream/gwn7660", "/brand/grandstream/gwn7660lr"],
      },
      {
        id: "routers",
        title: "Routers and all-in-one GCC units",
        short: "routers and all-in-one units",
        cats: ["routers-firewalls"],
        text: [
          "The GCC6011 replaces a router, a firewall, a small PoE switch and a phone system. Its PBX covers 24 users and 8 calls at once as delivered, and can be upgraded.",
          "If the phones are handled elsewhere, the GWN7003 is a VPN router with nine Gigabit ports and a controller for 150 GWN access points. The GWN7062 is a smaller Wi-Fi 6 router.",
        ],
        checks: [
          ["One box or several", "An all-in-one is easier to look after. Separate units are easier to replace one at a time."],
          ["Users", "Above 24 extensions, compare the upgrade with a UCM unit."],
        ],
        picks: ["/product/grandstream-gcc6011-built-in-ippbx", "/brand/grandstream/gwn7003", "/brand/grandstream/gwn7062"],
      },
    ],
  },

  hikvision: {
    lines: [
      ["DS-3E05 and DS-3E03", "Unmanaged PoE switches. Plug in the cameras and they work."],
      ["DS-3E15 and DS-3E13", "Smart PoE switches you can check from a browser or an app."],
      ["DS-3E25 and DS-3E37", "Fully managed and fibre core switches for large sites."],
    ],
    help: {
      title: "Know the cameras but not the switch?",
      text: "Send the camera models and how far each one is from the recorder. We will work out the ports, the watts and the uplink for you.",
    },
    sections: [
      {
        id: "poe-switches",
        title: "Hikvision PoE switches for cameras",
        short: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "One cable per camera, carrying power and video. Hikvision makes these switches with 4, 8, 16, 24 and 48 camera ports, in Gigabit and in cheaper 10/100 versions.",
          "A PTZ or a camera with a heater can need more than PoE+ gives. For those, the DS-3E0505HP-E has one Hi-PoE port that supplies up to 60 W. Its long-range mode reaches 300 m on two of the ports.",
        ],
        checks: [
          ["HP in the name", "HP models have at least one high-power port. P models stay at standard PoE levels."],
          ["Shared budget", "The DS-3E0505HP-E has 60 W in total, so one hungry camera can use all of it."],
          ["Outdoor cabinet", "The DS-3T0510HP-E/HS is the version for harsh conditions."],
        ],
        picks: [
          "/product/hikvision-ds-3e0526p-em-24-port-gigabit-unmanaged-poe-switch-301801428",
          "/product/hikvision-ds-3e0505hp-e-4-port-gigabit-unmanaged-poe-switch",
          "/product/hikvision-ds-3e0510p-em-8-port-gigabit-unmanaged-poe-switch",
        ],
      },
      {
        id: "smart-switches",
        title: "Hikvision smart PoE switches",
        short: "smart PoE switches",
        cats: ["network-switches/smart-switches"],
        text: [
          "When a camera freezes at a site two hours away, a smart switch saves the drive. The DS-3E1326P-EI/M works with Hik-Partner Pro and HikCentral, so an installer can look at the site from the office.",
          "It has 24 PoE ports, a 230 W budget and two Gigabit uplinks. VLANs keep the camera traffic apart from the office network.",
        ],
        checks: [
          ["EI or SI", "Both are smart models. Tell us which app or platform the site uses and we will confirm the match."],
          ["Watts per camera", "With all 24 ports in use, 230 W leaves about 9.5 W for each."],
        ],
        picks: [
          "/product/hikvision-ds-3e1326p-eim-24-port-fast-ethernet-smart-poe-switch",
          "/product/hikvision-ds-3e1510p-ei-8-port-gigabit-smart-poe-switch",
          "/product/hikvision-ds-3e1518p-eim-16-port-gigabit-smart-poe-switch",
        ],
      },
      {
        id: "switches",
        title: "Core switches, desktop models and the NVR",
        short: "core switches, desktop models and the NVR",
        cats: ["network-switches", "smart-home-security/video-recorders"],
        except: ["network-switches/poe-switches", "network-switches/smart-switches"],
        text: [
          "The control room needs switches too. Small desktop models connect monitors and workstations, and the DS-3E2528 is a managed 28-port Gigabit switch for the rack.",
          "On large sites, fibre from each building meets at a core switch. The DS-3E3728F-H has 24 SFP ports and four 10G uplinks, and routes between VLANs itself. The DS-9664NI-M8 recorder takes up to 64 IP cameras and holds eight disks.",
        ],
        checks: [
          ["No PoE", "None of these power a camera. Pair them with a PoE switch at the edge."],
          ["Second power supply", "The DS-3E3728F-H has two power module slots for sites that cannot go down."],
        ],
        picks: [
          "/product/hikvision-ds-3e3728f-h-28-port-fiber-core-switch",
          "/product/hikvision-ds-3e2528-28-port-gigabit-full-managed-switch",
          "/product/hikvision-ds-3e0508d-e-8-port-gigabit-unmanaged-desktop-switch",
        ],
      },
    ],
  },

  dahua: {
    lines: [
      ["PFS series", "PoE switches for camera sites, with 4 to 24 powered ports."],
      ["CS series", "Cloud-managed PoE switches for sites you look after remotely."],
    ],
    help: {
      title: "Fitting out a camera site?",
      text: "Send the number of cameras and the distance to the furthest one. We will pick the switch size and price it, with other models on request.",
    },
    sections: [
      {
        id: "poe-switches",
        title: "Dahua PoE switches",
        short: "PoE switches",
        cats: ["network-switches/poe-switches"],
        except: ["network-switches/managed-switches"],
        text: [
          "Dahua's PFS switches power the cameras and carry the video on the same cable. There are models for 4, 8, 16 and 24 cameras, so a single shop and a warehouse are both covered.",
          "The model number does most of the explaining. In PFS4226-24ET-360, 24 is the number of PoE ports, ET means they run at 10/100 and 360 is the power budget in watts.",
        ],
        checks: [
          ["Watts per camera", "Divide the budget by the cameras. The PFS3010-8ET-96 has 96 W for eight, or 12 W each."],
          ["Gigabit ports", "GT in the name means Gigabit PoE ports, as on the PFS3010-8GT-65."],
        ],
        picks: [
          "/product/dahua-dh-pfs4226-24et-360-24-port-poe-switch",
          "/product/dahua-dh-pfs3010-8et-96-10-port-unmanaged-desktop-switch-with-8-port-poe",
          "/product/dahua-dh-pfs3005-4et-60-4-port-poe-switch",
        ],
      },
      {
        id: "cloud-switches",
        title: "Dahua cloud-managed switches",
        short: "cloud-managed switches",
        cats: ["network-switches/managed-switches"],
        text: [
          "The CS4006-4ET-60 powers four cameras and the CS4010-8ET-110 powers eight. Both can be managed over the internet, which is useful when an installer looks after many small sites.",
          "They are desktop units. A shelf near the recorder is enough.",
        ],
        checks: [
          ["Power budget", "60 W on the four-port model and 110 W on the eight-port model, shared between the PoE ports."],
          ["Internet at the site", "Remote management needs a live connection, so plan for a line or a 4G router."],
        ],
        picks: [
          "/product/dahua-cs4010-8et-110-10-port-cloud-managed-desktop-switch-with-8-port-poe",
          "/product/dahua-cs4006-4et-60-6-port-cloud-managed-desktop-switch-with-4-port-poe",
        ],
      },
    ],
  },

  "ruijie-reyee": {
    lines: [
      ["RAP access points", "Wi-Fi 5, 6 and 7 for ceilings, wall boxes and outdoors."],
      ["ES switches", "Small and mid-size PoE switches with tools for CCTV."],
      ["EG routers", "Cloud-managed routers for up to 400 users, some with PoE."],
      ["AirMetro and EST", "Wireless bridges between buildings, towers and gates."],
    ],
    help: {
      title: "Need a Reyee list checked?",
      text: "Send the floor plan or the camera count and we'll suggest models and quote for the full list.",
    },
    sections: [
      {
        id: "access-points",
        title: "Reyee access points",
        short: "access points",
        cats: ["wireless/access-points"],
        text: [
          "The RAP2200(E) and RAP2200(F) are dual-band Wi-Fi 5 ceiling units for offices and small hotels. For new installs, most people now pick Wi-Fi 6: the RAP2260(G) (AX1800) for classrooms and offices, the RAP2266 (AX3000) where you need up to 512 clients per AP, and the RAP2260(H) (AX6000, dual 2.5G ports) for halls and lecture theatres. The RAP72Pro brings Wi-Fi 7 (BE5000) to a ceiling AP. Hotel rooms and dorms suit the RAP1200(F), which mounts on a standard wall junction box.",
          "Outdoors, the RAP62-OD (AX3000, IP65) and RAP72Pro-OD (Wi-Fi 7, IP65) mount on a wall or pole. The RAP6262(G) and RAP6260(H) are IP68 omni units for campuses, resorts and car parks.",
        ],
        checks: [
          ["People per room", "For 20 to 60 users per room, the RAP2260(G) covers most offices."],
          ["Power", "The RAP2260(H) needs PoE+ or PoE++. Smaller models run on standard PoE."],
        ],
        picks: ["/brand/ruijie-reyee/rg-rap2260g", "/brand/ruijie-reyee/rg-rap62-od", "/brand/ruijie-reyee/rg-rap1200f"],
      },
      {
        id: "poe-switches",
        title: "PoE switches for CCTV and Wi-Fi",
        short: "network switches",
        cats: ["network-switches"],
        text: [
          "Reyee's smart PoE switches (RG-ES205GC-P up to RG-ES228GS-P) spot IP cameras and NVRs on their ports, raise an alarm when a camera drops offline, and let you reboot a single port from your phone. Extend mode pushes data and power up to 250 m on a port, at 10 Mbps.",
          "The ES110GS-P-L and ES118GS-P-L are unmanaged options with 8 and 16 PoE+ ports. For a desk with no PoE, there's the ES05G-L 5-port Gigabit switch.",
        ],
        checks: [
          ["PoE budget", "54 W on the 5-port ES205GC-P, 120 W on the 9-port ES209GC-P and 370 W on the 28-port ES228GS-P."],
          ["Camera tools", "Camera detection and port reboot work on the smart models only."],
        ],
        picks: ["/brand/ruijie-reyee/rg-es228gs-p", "/brand/ruijie-reyee/rg-es209gc-p", "/brand/ruijie-reyee/rg-es205gc-p"],
      },
      {
        id: "routers",
        title: "Cloud-managed routers",
        short: "routers",
        cats: ["routers-firewalls"],
        text: [
          "The EG105G-V3 is a 5-port Gigabit router for up to 100 users. Its PoE twin, the EG105G-P-V3, powers 4 devices. The EG210G-P-V3 has 10 ports, 8 with PoE, and is rated for 200 users.",
          "For bigger offices, the EG305GH-P-E handles 350 users and 64 VPN tunnels, and the EG406XS adds 2.5G ports, a 10G SFP+ port and 400 users.",
        ],
        checks: [
          ["A switch you may not need", "With a PoE router, a small office can power its access points without a separate switch."],
          ["Users", "Count phones as well as laptops. Each one is a user to the router."],
        ],
        picks: ["/brand/ruijie-reyee/rg-eg210g-p-v3", "/brand/ruijie-reyee/rg-eg105g-p-v3", "/brand/ruijie-reyee/rg-eg406xs"],
      },
      {
        id: "wireless-bridges",
        title: "Wireless bridges and PoE injector",
        short: "bridges and PoE injector",
        cats: ["wireless/wireless-bridges", "networking-accessories"],
        text: [
          "The AirMetro460G is a 5 GHz CPE with a 23 dBi antenna, rated for point-to-point links up to 15 km. The AirMetro550G-B base station serves up to 32 CPEs. For a camera on a gate or lift shaft, the EST310 V2 kit comes as a pre-paired pair and covers about 1 km.",
          "The RG-POE-AF15 is a passive 52 V injector for powering a single Reyee device where the switch has no PoE.",
        ],
        checks: [
          ["Clear view", "Both ends of a bridge must see each other. Check for trees and new buildings."],
          ["One link or many", "The EST310 is a pair for one link. For several sites back to one mast, start from the AirMetro550G-B."],
        ],
        picks: ["/brand/ruijie-reyee/rg-est310-v2", "/brand/ruijie-reyee/rg-airmetro460g", "/brand/ruijie-reyee/rg-poe-af15"],
      },
    ],
  },
}
