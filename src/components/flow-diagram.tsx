import type { Flow, FlowNode } from "@/data/projects";
import {
  Boxes,
  ChartNoAxesColumn,
  CodeXml,
  FileSearch,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  PlugZap,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TabletSmartphone,
  Tag,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<FlowNode["icon"], LucideIcon> = {
  store: ShoppingBag,
  plug: PlugZap,
  people: UsersRound,
  boxes: Boxes,
  workflow: Workflow,
  tag: Tag,
  search: FileSearch,
  repeat: RefreshCw,
  megaphone: Megaphone,
  shopper: MessageCircle,
  agent: Sparkles,
  reply: MessagesSquare,
  phone: Smartphone,
  tablet: TabletSmartphone,
  code: CodeXml,
  chart: ChartNoAxesColumn,
};

const TILE = 84;
const PILL = { width: 236, height: 62 };

type Layout = "wide" | "tall";

/** Box around a node's tile, in the middle of which the lines meet it. */
function bounds(node: FlowNode, layout: Layout) {
  const [x, y] = node[layout];
  return node.kind === "pill"
    ? { left: x, right: x + PILL.width, top: y - PILL.height / 2, bottom: y + PILL.height / 2, x: x + PILL.width / 2, y }
    : { left: x - TILE / 2, right: x + TILE / 2, top: y - TILE / 2, bottom: y + TILE / 2 + 62, x, y };
}

function route(a: FlowNode, b: FlowNode, layout: Layout) {
  const from = bounds(a, layout);
  const to = bounds(b, layout);
  // A tree of pills under its parent, on phones.
  if (layout === "tall" && b.kind === "pill") {
    const trunk = to.left - 34;
    return `M${from.x} ${from.bottom}V${from.bottom + 8}Q${from.x} ${from.bottom + 22} ${from.x - 14} ${from.bottom + 22}H${trunk + 14}Q${trunk} ${from.bottom + 22} ${trunk} ${from.bottom + 36}V${to.y - 14}Q${trunk} ${to.y} ${trunk + 14} ${to.y}H${to.left}`;
  }
  if (Math.abs(from.x - to.x) > Math.abs(from.y - to.y)) {
    const forward = to.x > from.x;
    const start = forward ? from.right : from.left;
    const end = forward ? to.left : to.right;
    const bend = (end - start) / 2;
    return `M${start} ${from.y}C${start + bend} ${from.y} ${end - bend} ${to.y} ${end} ${to.y}`;
  }
  const down = to.y > from.y;
  const start = down ? from.bottom : from.top;
  const end = down ? to.top : to.bottom;
  const bend = (end - start) / 2;
  return `M${from.x} ${start}C${from.x} ${start + bend} ${to.x} ${end - bend} ${to.x} ${end}`;
}

function Canvas({ flow, layout, id }: { flow: Flow; layout: Layout; id: string }) {
  const [width, height] = flow.size[layout];
  const find = (key: string) => flow.nodes.find((node) => node.id === key)!;
  return (
    <svg className={layout === "wide" ? "flow-wide" : "flow-tall"} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={flow.alt}>
      <defs>
        <pattern id={`${id}-${layout}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1.1" fill="#ffffff" fillOpacity="0.17" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-${layout})`} />
      {flow.links.map(([from, to, kind], i) => {
        const d = route(find(from), find(to), layout);
        return (
          <g key={`${from}-${to}`} fill="none" strokeLinecap="round">
            <path d={d} stroke="#ffffff" strokeOpacity="0.32" strokeWidth="2.5" strokeDasharray={kind === "tool" ? "2 8" : undefined} />
            <path
              d={d}
              pathLength={100}
              className={kind === "both" || kind === "tool" ? "flow-pulse flow-pulse-both" : "flow-pulse"}
              style={{ animationDelay: `${i * -0.55}s` }}
            />
          </g>
        );
      })}
      {flow.nodes.map((node) => {
        const Icon = ICONS[node.icon];
        const [x, y] = node[layout];
        if (node.kind === "pill")
          return (
            <g key={node.id}>
              <rect x={x} y={y - PILL.height / 2} width={PILL.width} height={PILL.height} rx="18" fill="#1c2130" stroke="#ffffff" strokeOpacity="0.16" />
              <rect x={x + 9} y={y - 22} width="44" height="44" rx="12" fill={node.color} />
              <Icon x={x + 20} y={y - 11} width={22} height={22} color={node.dark ? "#0e1118" : "#ffffff"} />
              <text x={x + 68} y={y + 6.5} className="flow-title">
                {node.title}
              </text>
            </g>
          );
        return (
          <g key={node.id}>
            <rect x={x - TILE / 2} y={y - TILE / 2} width={TILE} height={TILE} rx={node.kind === "round" ? TILE / 2 : 24} fill={node.color} />
            <rect x={x - TILE / 2 + 1} y={y - TILE / 2 + 1} width={TILE - 2} height={TILE - 2} rx={node.kind === "round" ? TILE / 2 : 23} fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2" />
            <Icon x={x - 18} y={y - 18} width={36} height={36} strokeWidth={1.9} color={node.dark ? "#0e1118" : "#ffffff"} />
            <text x={x} y={y + TILE / 2 + 27} textAnchor="middle" className="flow-title">
              {node.title}
            </text>
            <text x={x} y={y + TILE / 2 + 50} textAnchor="middle" className="flow-note">
              {node.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** A workflow drawn the way it looks in a workflow editor, with data moving. */
export function FlowDiagram({ flow, id }: { flow: Flow; id: string }) {
  return (
    <div className="flow">
      <Canvas flow={flow} layout="wide" id={id} />
      <Canvas flow={flow} layout="tall" id={id} />
    </div>
  );
}
