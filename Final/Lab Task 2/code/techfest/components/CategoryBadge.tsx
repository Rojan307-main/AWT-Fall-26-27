const badgeColors: Record<string, string> = {
  Coding: "bg-purple-100 text-purple-700",
  Workshop: "bg-teal-100 text-teal-700",
  Showcase: "bg-orange-100 text-orange-700",
};

export default function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColors[category]}`}>{category}</span>
  )
}