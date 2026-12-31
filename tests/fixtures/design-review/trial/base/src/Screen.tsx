import { useState } from "react";
import { Button } from "./components/Button";
import { InvoiceRow, type Invoice } from "./components/InvoiceRow";

type Props = { invoices: Invoice[]; open: (id: string) => void; remove: (id: string) => Promise<void>; create: () => void };

export function Screen({ invoices, open, remove, create }: Props) {
  const [query, setQuery] = useState("");
  const shown = invoices.filter((invoice) => invoice.customer.toLowerCase().includes(query.toLowerCase()));
  return (
    <main className="mx-auto grid max-w-2xl gap-6 p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Invoices</h1>
        <Button onPress={create}>New invoice</Button>
      </header>
      <label className="grid gap-1 text-sm">
        Search by customer
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-9 rounded-md border border-border px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <ul>
        {shown.map((invoice) => (
          <InvoiceRow key={invoice.id} invoice={invoice} onOpen={open} onDelete={remove} />
        ))}
      </ul>
    </main>
  );
}
