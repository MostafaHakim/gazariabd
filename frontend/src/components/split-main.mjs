// ব্যবহার: Main.jsx যে ফোল্ডারে আছে সেখান থেকে  ->  node split-main.mjs
import fs from "node:fs";

const src = fs.readFileSync("Main.jsx", "utf8").replace(/\r\n/g, "\n");
const mainAt = src.indexOf("const Main = ");
if (mainAt < 0) throw new Error("const Main পাওয়া যায়নি");
const head = src.slice(0, mainAt);
const body = src.slice(mainAt);

// উপরের import ও const আলাদা করা
const blocks = head
  .split(/^(?=import |const |\/\/|\/\*)/m)
  .filter((b) => /^(import|const) /.test(b));
const imports = blocks.filter((b) => b.startsWith("import "));
const consts = blocks.filter(
  (b) => b.startsWith("const ") && !/^const (heroSlides|HERO_)/.test(b),
);
const constNames = consts.map((b) => b.match(/^const (\w+)/)[1]);
const used = (name, code) => new RegExp(`\\b${name}\\b`).test(code);

// যে import যেখানে লাগে শুধু সেটাই
const importsFor = (code, deeper) =>
  imports
    .map((imp) => {
      const m = imp.match(/^import\s+([\s\S]*?)\s+from\s+["'](.+?)["']/);
      if (!m) return "";
      let [, spec, from] = m;
      if (deeper && from.startsWith("../")) from = "../" + from;
      if (deeper && from.startsWith("./")) from = "../" + from.slice(2);
      const def = spec.match(/^\w+/)?.[0];
      const named = (spec.match(/\{([\s\S]*)\}/)?.[1] || "")
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s && used(s, code));
      const parts = [];
      if (def && used(def, code)) parts.push(def);
      if (named.length) parts.push(`{ ${named.join(", ")} }`);
      return parts.length ? `import ${parts.join(", ")} from "${from}";\n` : "";
    })
    .join("");

fs.mkdirSync("sections", { recursive: true });

const sharedCode = consts.join("").trim();
fs.writeFileSync(
  "sections/shared.jsx",
  `${importsFor(sharedCode, true)}\n${sharedCode.replace(/^const /gm, "export const ")}\n`,
);

// state গুলো যার যার সেকশনে যাবে
const between = (a, ends) => {
  const i = body.indexOf(a);
  if (i < 0) throw new Error(`পাওয়া যায়নি: ${a}`);
  const js = ends.map((e) => body.indexOf(e, i + 1)).filter((n) => n > 0);
  return body.slice(i, Math.min(...js)).trimEnd();
};
const logic = {
  Certificates: between("// Certificate lightbox", ["// CSR slider"]),
  Csr: between("// CSR slider", ["// ===", "\n  return (\n"]),
};

const names = {
  ABOUT: "About",
  PRODUCTS: "Products",
  "SISTER CONCERN": "SisterConcern",
  "SERVICES / CAPABILITIES": "Capabilities",
  "MISSION & VISION": "MissionVision",
  CERTIFICATES: "Certificates",
  "CSR ACTIVITIES": "Csr",
  PARTNERS: "Partners",
  "WHY CHOOSE US": "WhyChooseUs",
  CTA: "Contact",
};

const parts = body
  .slice(0, body.lastIndexOf("</main>"))
  .split(/\{\/\* =+ (.+?) =+ \*\/\}/);

const made = [];
for (let i = 1; i < parts.length; i += 2) {
  const name = names[parts[i].trim()];
  if (!name) continue; // HERO বাদ, ওটা Hero.jsx এ আছে
  const jsx = parts[i + 1].trim();
  const state = logic[name] ? `  ${logic[name]}\n\n` : "";
  const code = state + jsx;
  const shared = constNames.filter((n) => used(n, code));
  const sharedImport = shared.length
    ? `import { ${shared.join(", ")} } from "./shared";\n`
    : "";
  fs.writeFileSync(
    `sections/${name}.jsx`,
    `${importsFor(code, true)}${sharedImport}
const ${name} = () => {
${state}  return (
    <>
      ${jsx}
    </>
  );
};

export default ${name};
`,
  );
  made.push(name);
}

fs.writeFileSync(
  "Main.new.jsx",
  `import HeroSection from "./Hero";
${made.map((n) => `import ${n} from "./sections/${n}";`).join("\n")}

const Main = () => (
  <main className="overflow-x-hidden">
    <HeroSection />
${made.map((n) => `    <${n} />`).join("\n")}
  </main>
);

export default Main;
`,
);
console.log(`তৈরি হয়েছে: ${made.length}টা সেকশন, shared.jsx, Main.new.jsx`);
