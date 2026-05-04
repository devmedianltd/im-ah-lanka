import Row from "../ui/Row";
import type { Colors } from "../../types";
import CONFIG from "../../config/defaults";

type Props = {
  colors: Colors;
  notes: string;
  subtotal: number;
  tax: number;
  total: number;
  taxPct: number | string;
  discount: number | string;
  currencyFmt: (n: number) => string;
};

export default function TotalsPanel({
  colors,
  subtotal,
  tax,
  total,
  taxPct,
  discount,
  currencyFmt,
}: Props) {
  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div></div>
        <div className="ml-auto w-full max-w-xs">
          <div className="space-y-2" style={{ fontSize: 13 }}>
            <Row
              label="Subtotal"
              value={currencyFmt(subtotal)}
              color={colors}
            />
            <Row
              label={`Tax (${taxPct || 0}%)`}
              value={currencyFmt(tax)}
              color={colors}
            />
            <Row
              label="Lease Amount"
              value={`- ${currencyFmt(Number(discount) || 0)}`}
              color={colors}
            />
            <div
              style={{ borderTop: `1px solid ${colors.line}`, paddingTop: 8 }}
            >
              <div className="flex items-center justify-between">
                <strong>Total</strong>
                <strong>{currencyFmt(total)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
