import { readFileSync } from "node:fs";
import path from "node:path";
import { PortfolioMarkup } from "@/components/portfolio-markup";

export default function Home() {
  const html = readFileSync(path.join(process.cwd(), "app/portfolio-markup.html"), "utf8");
  return <PortfolioMarkup html={html} />;
}
