import type { ReactNode } from "react";
import { BsMicrosoft } from "react-icons/bs";
import { SiAutocad, SiAutodesk, SiAutodeskrevit, SiSketchup } from "react-icons/si";
import { TbArrowsJoin, TbBrandAdobePhotoshop, TbBuilding, TbChecklist, TbCloudDataConnection, TbCube, TbLayersLinked, TbScan, TbVectorBezier } from "react-icons/tb";

const ProductBadge = ({ children, color }: { children: string; color: string }) => <span aria-hidden="true" className="flex h-11 min-w-11 items-center justify-center rounded-lg px-2 text-lg font-black tracking-tight text-white shadow-lg" style={{ backgroundColor: color }}>{children}</span>;

const iconMap: Record<string, ReactNode> = {
  "autodesk revit": <SiAutodeskrevit aria-hidden="true" size={48} color="#56a5dc" />,
  navisworks: <ProductBadge color="#67a94f">NW</ProductBadge>,
  autocad: <SiAutocad aria-hidden="true" size={48} color="#e51050" />,
  "autodesk construction cloud": <SiAutodesk aria-hidden="true" size={48} color="#35a8e0" />,
  "bim 360": <TbCloudDataConnection aria-hidden="true" size={48} color="#35a8e0" />,
  "bluebeam revu": <ProductBadge color="#1473e6">BB</ProductBadge>,
  "recap (point cloud)": <TbScan aria-hidden="true" size={48} color="#8fd14f" />,
  sketchup: <SiSketchup aria-hidden="true" size={48} color="#e72b2d" />,
  enscape: <ProductBadge color="#f07b32">EN</ProductBadge>,
  photoshop: <TbBrandAdobePhotoshop aria-hidden="true" size={48} color="#31a8ff" />,
  "microsoft office": <BsMicrosoft aria-hidden="true" size={44} color="#f25022" />,
  "bim execution plans": <TbBuilding aria-hidden="true" size={48} color="#fb7185" />,
  "lod / loin": <TbLayersLinked aria-hidden="true" size={48} color="#a78bfa" />,
  cobie: <TbVectorBezier aria-hidden="true" size={48} color="#fbbf24" />,
  "clash detection": <TbArrowsJoin aria-hidden="true" size={48} color="#f97316" />,
  "qa / qc": <TbChecklist aria-hidden="true" size={48} color="#34d399" />,
};

export default function Looplogo({ skills }: { skills: string[] }) {
  if (!skills.length) return <p className="text-neutral-500">Skills will appear here.</p>;
  return <div className="skills-marquee overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 via-[#171717] to-neutral-900 p-4 sm:p-6">
    <div className="skills-marquee-track flex w-max">
      {[false, true].map((duplicate) => <ul key={String(duplicate)} className="flex gap-3 pr-3" aria-label={duplicate ? undefined : "BIM and CAD skills"} aria-hidden={duplicate || undefined}>
        {skills.map((skill) => <li key={`${duplicate}-${skill}`} className="group flex h-32 w-44 shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-5 text-center transition hover:-translate-y-1 hover:border-red-400/40 hover:bg-white/[0.07] sm:w-48">
          <span className="transition duration-300 group-hover:scale-110">{iconMap[skill.toLowerCase()] ?? <TbCube aria-hidden="true" size={48} color="#fb7185" />}</span>
          <span className="text-sm font-semibold leading-5 text-neutral-300">{skill}</span>
        </li>)}
      </ul>)}
    </div>
  </div>;
}
