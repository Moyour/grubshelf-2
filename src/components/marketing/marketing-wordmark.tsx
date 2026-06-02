import { MARKETING_WORDMARK_MINT_SRC } from "@/lib/marketing-brand";

type MarketingWordmarkProps = {
  height?: number;
};

export function MarketingWordmark({ height = 28 }: MarketingWordmarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG wordmark; static path from /public
    <img
      src={MARKETING_WORDMARK_MINT_SRC}
      alt="grubshelf"
      width={Math.round(height * 3)}
      height={height}
      style={{ height, width: "auto", display: "block" }}
    />
  );
}
