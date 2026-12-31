import { Button as AriaButton } from "react-aria-components";
import { Trash2 } from "lucide-react";

export type Invoice = { id: string; customer: string; amount: string; logo: string };

type Props = { invoice: Invoice; onOpen: (id: string) => void; onDelete: (id: string) => void };

export function InvoiceRow({ invoice, onOpen, onDelete }: Props) {
  return (
    <li className="flex items-center gap-3 border-b border-border py-2">
      <img src={invoice.logo} width={32} height={32} className="rounded-full" />
      <AriaButton
        onPress={() => onOpen(invoice.id)}
        className="flex-1 rounded-md text-start outline-none data-focus-visible:ring-2 data-focus-visible:ring-ring"
      >
        {invoice.customer}
      </AriaButton>
      <span className="tabular-nums">{invoice.amount}</span>
      <AriaButton
        aria-label={`Delete the invoice for ${invoice.customer}`}
        onPress={() => onDelete(invoice.id)}
        className="grid size-9 place-items-center rounded-md outline-none data-focus-visible:ring-2 data-focus-visible:ring-ring"
      >
        <Trash2 aria-hidden className="size-4" />
      </AriaButton>
    </li>
  );
}
