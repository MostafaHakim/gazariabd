/* ============================================================
   SISTER CONCERNS - একটা জায়গা থেকেই সব কোম্পানির পেইজ তৈরি হয়

   TODO: লেখাগুলো (intro, about, services, process, highlights)
   কোম্পানির নাম আর ইন্ডাস্ট্রি দেখে সাধারণভাবে লেখা হয়েছে।
   লাইভ করার আগে প্রতিটা কোম্পানির আসল তথ্য দিয়ে বদলে নিন।

   নতুন কোম্পানি যোগ করতে: নিচে একটা অবজেক্ট বসান আর
   Main.jsx এর sisterBanners এ একই slug দিন। পেইজ নিজে তৈরি হবে।

   icon: Concern.jsx এর ICONS ম্যাপের যেকোনো নাম
   accent: লোগোর মূল রঙ (সাজসজ্জার জন্য)
   accentDark: সাদা ব্যাকগ্রাউন্ডে লেখার জন্য গাঢ় রঙ
============================================================ */

import SisImage01 from "../assets/sis01.webp";
import SisImage02 from "../assets/sis02.webp";
import SisImage03 from "../assets/sis03.webp";
import SisImage04 from "../assets/sis04.webp";
import SisImage05 from "../assets/sis05.webp";
import SisImage06 from "../assets/sis06.webp";
import SisImage07 from "../assets/sis07.webp";
import SisImage08 from "../assets/sis08.webp";

const LOCATION = "Narayanganj, Bangladesh";

export const CONCERNS = [
  /* ---------------- 1. ACCESSORIES ---------------- */
  {
    slug: "gazaria-accessories",
    name: "Gazaria Accessories Limited",
    short: "Accessories",
    category: "Garment Accessories",
    logo: SisImage01,
    accent: "#1B9A4B",
    accentDark: "#0F6B33",
    tagline: "Trims and accessories that finish every garment properly.",
    intro:
      "Gazaria Accessories Limited makes garment accessories for RMG brands, built to each buyer's specification and delivered on time.",
    about: [
      "A garment is only as good as its smallest parts. Gazaria Accessories Limited supplies the trims that RMG brands need, made to match the buyer's sample, colour and quality standard.",
      "As part of Gazaria Group, we work next to our sister concerns in Narayanganj, so accessories, elastic and packaging can be planned together for one order.",
    ],
    services: [
      {
        icon: "Layers",
        title: "Garment trims",
        text: "Accessories developed to the buyer's own specification and approved sample.",
      },
      {
        icon: "Palette",
        title: "Colour matching",
        text: "Careful matching to the shade and finish the brand has approved.",
      },
      {
        icon: "ShieldCheck",
        title: "Quality checks",
        text: "Every batch is checked before it leaves the factory.",
      },
      {
        icon: "Handshake",
        title: "One-group supply",
        text: "Order with our sister concerns and receive everything from one group.",
      },
    ],
    process: [
      {
        title: "Brief",
        text: "You share the sample, specification and quantity.",
      },
      {
        title: "Development",
        text: "Our team makes a sample for your approval.",
      },
      { title: "Production", text: "Bulk production on modern machinery." },
      {
        title: "Delivery",
        text: "Checked, packed and delivered by the agreed date.",
      },
    ],
    highlights: [
      "Made to the buyer's specification",
      "Eco-friendly standards followed",
      "Supplied from our own premises",
    ],
    location: {
      address: LOCATION,
      coords: [23.640197279834332, 90.53105528344611],
    },
  },

  /* ---------------- 2. LOGISTICS ---------------- */
  {
    slug: "gazaria-logistics",
    name: "Gazaria Logistics",
    short: "Logistics",
    category: "Transport & Logistics",
    logo: SisImage02,
    accent: "#F26A21",
    accentDark: "#B94A0E",
    tagline: "Moving the group's goods, and yours, safely and on schedule.",
    intro:
      "Gazaria Logistics moves raw materials and finished goods for the group and its customers, with a focus on reliable, on-time delivery.",
    about: [
      "Production only counts when the goods arrive. Gazaria Logistics connects our factories, suppliers and buyers so that materials come in and finished orders go out without delay.",
      "Because we serve the whole group, we understand the deadlines of garment and accessories orders and plan transport around them.",
    ],
    services: [
      {
        icon: "Truck",
        title: "Road transport",
        text: "Dependable vehicles for materials and finished goods.",
      },
      {
        icon: "Route",
        title: "Route planning",
        text: "Planned trips that keep delivery dates on track.",
      },
      {
        icon: "Warehouse",
        title: "Handling and storage",
        text: "Careful loading, unloading and short-term storage.",
      },
      {
        icon: "Timer",
        title: "On-time delivery",
        text: "We plan backwards from your delivery date.",
      },
    ],
    process: [
      {
        title: "Request",
        text: "Tell us what to move, from where and by when.",
      },
      { title: "Plan", text: "We arrange the vehicle and the route." },
      { title: "Move", text: "Goods are loaded, secured and dispatched." },
      { title: "Confirm", text: "Delivery is confirmed with you on arrival." },
    ],
    highlights: [
      "Built around factory deadlines",
      "Serves the whole Gazaria group",
      "Careful handling of every load",
    ],
    location: { address: LOCATION },
  },

  /* ---------------- 3. MEGABOX ---------------- */
  {
    slug: "megabox",
    name: "MegaBox Limited",
    short: "MegaBox",
    category: "Packaging & Manufacturing",
    logo: SisImage03,
    accent: "#F2B91E",
    accentDark: "#8A6500",
    tagline: "Strong, clean packaging made for garment exports.",
    intro:
      "MegaBox Limited manufactures packaging that protects garments and accessories from the factory floor to the buyer's door.",
    about: [
      "Good packaging protects the product and presents the brand. MegaBox Limited makes boxes and packaging to the size, strength and print the order needs.",
      "Located in Narayanganj close to our sister concerns, MegaBox can match packaging to production, so cartons are ready when the goods are.",
    ],
    services: [
      {
        icon: "Package",
        title: "Cartons and boxes",
        text: "Made to the size and strength your shipment needs.",
      },
      {
        icon: "Ruler",
        title: "Custom sizing",
        text: "Packaging designed around your product, not the other way round.",
      },
      {
        icon: "Palette",
        title: "Printing",
        text: "Brand marks and shipping details printed clearly.",
      },
      {
        icon: "Boxes",
        title: "Bulk supply",
        text: "Steady supply for large and repeat orders.",
      },
    ],
    process: [
      {
        title: "Specify",
        text: "Share the product size, weight and print needs.",
      },
      { title: "Sample", text: "We make a sample box for approval." },
      { title: "Produce", text: "Bulk production with checks along the line." },
      { title: "Supply", text: "Delivered in time for your packing schedule." },
    ],
    highlights: [
      "Made to your size and strength",
      "Ready in step with production",
      "Printed and finished in-house",
    ],
    location: {
      address: LOCATION,
      coords: [23.64712122751918, 90.53774300655783],
    },
  },

  /* ---------------- 4. FASHION ---------------- */
  {
    slug: "gazaria-fashion",
    name: "Gazaria Fashion Ltd",
    short: "Fashion",
    category: "Garment Manufacturing",
    logo: SisImage04,
    accent: "#B22A2A",
    accentDark: "#8F1D1D",
    tagline: "Garments made with care, from first sample to final shipment.",
    intro:
      "Gazaria Fashion Ltd makes garments for buyers who want consistent quality and dependable delivery from a single partner.",
    about: [
      "Gazaria Fashion Ltd brings design, sewing and finishing together so that a garment is made carefully from the first sample to the last carton.",
      "With elastic, accessories and packaging available from our sister concerns, we can keep key materials close and the supply chain short.",
    ],
    services: [
      {
        icon: "Shirt",
        title: "Garment production",
        text: "Made to the buyer's pattern, fabric and quality standard.",
      },
      {
        icon: "Scissors",
        title: "Cutting and sewing",
        text: "Skilled teams working on modern machinery.",
      },
      {
        icon: "ClipboardCheck",
        title: "Quality control",
        text: "Inspection at each stage, not only at the end.",
      },
      {
        icon: "Handshake",
        title: "Group supply chain",
        text: "Trims and packaging sourced from our own sister concerns.",
      },
    ],
    process: [
      { title: "Sample", text: "Pattern and sample made to your approval." },
      { title: "Cut", text: "Fabric cut and prepared for the line." },
      {
        title: "Sew and finish",
        text: "Sewing, pressing and finishing with checks.",
      },
      { title: "Ship", text: "Packed and shipped to your schedule." },
    ],
    highlights: [
      "Checked at every stage",
      "Trims from our own group",
      "Made to each buyer's standard",
    ],
    location: { address: LOCATION },
  },

  /* ---------------- 5. ELASTIC ---------------- */
  {
    slug: "gazaria-elastic",
    name: "Gazaria Elastic Industries",
    short: "Elastic",
    category: "Elastic Manufacturing",
    logo: SisImage05,
    accent: "#1B9A4B",
    accentDark: "#0F6B33",
    tagline: "Elastic for RMG brands, made in our own factory.",
    intro:
      "Gazaria Elastic Industries makes woven, knitted, jacquard, printed, plush and special elastic on modern machinery, with its own design and development team.",
    about: [
      "Gazaria Elastic Industries makes elastic for RMG brands in our own premises at Narayanganj. A team that designs, develops and produces under one roof keeps every order close to the customer's specification.",
      "Our products follow each brand's eco-friendly requirements, and every order is made until the customer is satisfied.",
    ],
    services: [
      {
        icon: "Layers",
        title: "Woven and knitted elastic",
        text: "Everyday and technical elastic in the widths your garment needs.",
      },
      {
        icon: "Sparkles",
        title: "Jacquard elastic",
        text: "Woven-in patterns and branding for a premium look.",
      },
      {
        icon: "Palette",
        title: "Printed elastic",
        text: "Printed designs and colours to match your collection.",
      },
      {
        icon: "Gauge",
        title: "Plush and special elastic",
        text: "Soft, comfortable and special-purpose elastic made to order.",
      },
    ],
    process: [
      { title: "Enquiry", text: "Send the type, width, colour and quantity." },
      { title: "Develop", text: "Our team develops a sample to match." },
      { title: "Produce", text: "Bulk production on modern machinery." },
      {
        title: "Deliver",
        text: "Checked against your specification and delivered.",
      },
    ],
    highlights: [
      "Six elastic types under one roof",
      "In-house design and development",
      "Follows each brand's eco-friendly standard",
    ],
    location: {
      address: LOCATION,
      coords: [23.64145224680292, 90.53051771004017],
    },
    cta: { label: "See our elastic range", to: "/products" },
  },

  /* ---------------- 6. PRISMA TEXTILE ---------------- */
  {
    slug: "prisma-textile",
    name: "Prisma Textile Ltd",
    short: "Prisma",
    category: "Textile",
    logo: SisImage06,
    accent: "#E5174F",
    accentDark: "#14264F",
    tagline: "Textile production built on quality and consistency.",
    intro:
      "Prisma Textile Ltd produces textiles for the garment industry, with careful quality control and a reliable supply you can plan around.",
    about: [
      "Prisma Textile Ltd focuses on dependable textile production for garment makers who need fabric that behaves the same from the first order to the tenth.",
      "Working within Gazaria Group, we are close to dyeing, accessories and garment making, so fabric and finishing can be coordinated.",
    ],
    services: [
      {
        icon: "Layers",
        title: "Fabric production",
        text: "Fabric made to the construction and weight your garment needs.",
      },
      {
        icon: "FlaskConical",
        title: "Testing",
        text: "Checks on strength, shrinkage and colour fastness.",
      },
      {
        icon: "Droplets",
        title: "Dyeing coordination",
        text: "Works closely with Gazaria Yarn Dyeing for colour work.",
      },
      {
        icon: "Boxes",
        title: "Repeat supply",
        text: "Consistent quality across repeat orders.",
      },
    ],
    process: [
      { title: "Specify", text: "Agree the fabric, weight and colour." },
      { title: "Make", text: "Production with checks along the way." },
      { title: "Test", text: "Quality tests before dispatch." },
      { title: "Supply", text: "Delivered in step with your cutting plan." },
    ],
    highlights: [
      "Consistent across repeat orders",
      "Tested before dispatch",
      "Coordinated with group dyeing",
    ],
    location: { address: LOCATION },
  },

  /* ---------------- 7. RENOVA FASHION ---------------- */
  {
    slug: "renova-fashion",
    name: "Renova Fashion Ltd",
    short: "Renova",
    category: "Fashion & Garments",
    logo: SisImage07,
    accent: "#6B2C91",
    accentDark: "#521F70",
    tagline: "Fresh, well-made fashion for buyers who value detail.",
    intro:
      "Renova Fashion Ltd produces fashion garments with attention to fit, finish and delivery, backed by the supply chain of Gazaria Group.",
    about: [
      "Renova Fashion Ltd makes garments for buyers who care about the details: fit, stitching, finishing and the way a product is presented.",
      "Being part of Gazaria Group means elastic, accessories and packaging come from sister concerns we know and trust.",
    ],
    services: [
      {
        icon: "Shirt",
        title: "Fashion garments",
        text: "Made to the buyer's design and quality standard.",
      },
      {
        icon: "PenTool",
        title: "Sampling",
        text: "Samples developed and refined until they are approved.",
      },
      {
        icon: "Scissors",
        title: "Sewing and finishing",
        text: "Careful stitching, pressing and final finishing.",
      },
      {
        icon: "ClipboardCheck",
        title: "Inspection",
        text: "Every order inspected before it is packed.",
      },
    ],
    process: [
      { title: "Design", text: "Share the design, fabric and quantity." },
      { title: "Sample", text: "We develop and refine the sample." },
      { title: "Produce", text: "Bulk production with inline checks." },
      { title: "Ship", text: "Final inspection, packing and shipment." },
    ],
    highlights: [
      "Attention to fit and finish",
      "Inspected before packing",
      "Materials from sister concerns",
    ],
    location: { address: LOCATION },
  },

  /* ---------------- 8. YARN DYEING ---------------- */
  {
    slug: "gazaria-yarn-dyeing",
    name: "Gazaria Yarn Dyeing",
    short: "Yarn Dyeing",
    category: "Yarn Dyeing",
    logo: SisImage08,
    accent: "#1D3F8C",
    accentDark: "#14264F",
    tagline: "Coloring a better tomorrow.",
    intro:
      "Gazaria Yarn Dyeing colours yarn for the textile and garment industry, with careful shade control and a focus on responsible processing.",
    about: [
      "Colour is the first thing a buyer sees. Gazaria Yarn Dyeing dyes yarn to the shade the brand has approved and checks it for consistency from batch to batch.",
      "Dyed yarn from here supports the rest of the group, from elastic to textile and garments, so colour stays matched across a whole order.",
    ],
    services: [
      {
        icon: "Droplets",
        title: "Yarn dyeing",
        text: "Dyed to the shade and depth the buyer has approved.",
      },
      {
        icon: "Palette",
        title: "Shade matching",
        text: "Lab-dip style matching against your colour reference.",
      },
      {
        icon: "FlaskConical",
        title: "Colour fastness checks",
        text: "Testing so colour holds through wash and wear.",
      },
      {
        icon: "Leaf",
        title: "Responsible processing",
        text: "Processing that respects each brand's environmental requirements.",
      },
    ],
    process: [
      { title: "Reference", text: "Send the shade, swatch or colour code." },
      { title: "Match", text: "A lab sample is made for approval." },
      { title: "Dye", text: "Bulk dyeing with batch checks." },
      { title: "Check", text: "Fastness and shade tested before dispatch." },
    ],
    highlights: [
      "Shade consistent across batches",
      "Supports the whole group's colour needs",
      "Tested for colour fastness",
    ],
    location: { address: LOCATION },
  },
  /* ---------------- 2. LOGISTICS ---------------- */
  {
    slug: "gazaria-logistics",
    name: "Gazaria Logistics",
    short: "Logistics",
    category: "Transport & Logistics",
    logo: SisImage02,
    accent: "#F26A21",
    accentDark: "#B94A0E",
    tagline: "Moving the group's goods, and yours, safely and on schedule.",
    intro:
      "Gazaria Logistics moves raw materials and finished goods for the group and its customers, with a focus on reliable, on-time delivery.",
    about: [
      "Production only counts when the goods arrive. Gazaria Logistics connects our factories, suppliers and buyers so that materials come in and finished orders go out without delay.",
      "Because we serve the whole group, we understand the deadlines of garment and accessories orders and plan transport around them.",
    ],
    services: [
      {
        icon: "Truck",
        title: "Road transport",
        text: "Dependable vehicles for materials and finished goods.",
      },
      {
        icon: "Route",
        title: "Route planning",
        text: "Planned trips that keep delivery dates on track.",
      },
      {
        icon: "Warehouse",
        title: "Handling and storage",
        text: "Careful loading, unloading and short-term storage.",
      },
      {
        icon: "Timer",
        title: "On-time delivery",
        text: "We plan backwards from your delivery date.",
      },
      /* ---------------- 6. PRISMA TEXTILE ---------------- */
      {
        slug: "prisma-textile",
        name: "Prisma Textile Ltd",
        short: "Prisma",
        category: "Textile",
        logo: SisImage06,
        accent: "#E5174F",
        accentDark: "#14264F",
        tagline: "Textile production built on quality and consistency.",
        intro:
          "Prisma Textile Ltd produces textiles for the garment industry, with careful quality control and a reliable supply you can plan around.",
        about: [
          "Prisma Textile Ltd focuses on dependable textile production for garment makers who need fabric that behaves the same from the first order to the tenth.",
          "Working within Gazaria Group, we are close to dyeing, accessories and garment making, so fabric and finishing can be coordinated.",
        ],
        services: [
          {
            icon: "Layers",
            title: "Fabric production",
            text: "Fabric made to the construction and weight your garment needs.",
          },
          {
            icon: "FlaskConical",
            title: "Testing",
            text: "Checks on strength, shrinkage and colour fastness.",
          },
          {
            icon: "Droplets",
            title: "Dyeing coordination",
            text: "Works closely with Gazaria Yarn Dyeing for colour work.",
          },
          {
            icon: "Boxes",
            title: "Repeat supply",
            text: "Consistent quality across repeat orders.",
          },
        ],
        process: [
          { title: "Specify", text: "Agree the fabric, weight and colour." },
          { title: "Make", text: "Production with checks along the way." },
          { title: "Test", text: "Quality tests before dispatch." },
          {
            title: "Supply",
            text: "Delivered in step with your cutting plan.",
          },
        ],
        highlights: [
          "Consistent across repeat orders",
          "Tested before dispatch",
          "Coordinated with group dyeing",
        ],
        location: { address: LOCATION },
      },
    ],
    process: [
      {
        title: "Request",
        text: "Tell us what to move, from where and by when.",
      },
      { title: "Plan", text: "We arrange the vehicle and the route." },
      { title: "Move", text: "Goods are loaded, secured and dispatched." },
      { title: "Confirm", text: "Delivery is confirmed with you on arrival." },
    ],
    highlights: [
      "Built around factory deadlines",
      "Serves the whole Gazaria group",
      "Careful handling of every load",
    ],
    location: { address: LOCATION },
  },
];

export const getConcern = (slug) => CONCERNS.find((c) => c.slug === slug);
