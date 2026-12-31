import { useState } from "react"
import { Switch } from "react-aria-components"
import { Card, CardContent, CardHeader, CardTitle } from "@ledger/ui/components/card"
import { Button } from "@ledger/ui/components/button"
import { Dialog, DialogFooter, DialogTitle } from "@ledger/ui/components/dialog"
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@ledger/ui/components/table"
import { CopyIcon, EyeIcon } from "lucide-react"

type Invoice = { id: string; month: string; amount: string }

type SettingsPanelProps = {
  invoices: Invoice[]
  balance: string
  isConnected: boolean
  onOpenInvoice: (id: string) => void
  onCopyKey: () => void
  onShowKey: () => void
  onSaveName: (name: string) => void
  onDeleteWorkspace: () => void
}

export function SettingsPanel({
  invoices,
  balance,
  isConnected,
  onOpenInvoice,
  onCopyKey,
  onShowKey,
  onSaveName,
  onDeleteWorkspace,
}: SettingsPanelProps) {
  const [name, setName] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  return (
    <div className="flex h-screen flex-col gap-8 bg-background p-6 font-mono text-foreground">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-[#1f2937]">Workspace settings</h1>
        <span className={isConnected ? "size-2 rounded-full bg-success" : "size-2 rounded-full bg-destructive"} />
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Billing</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="max-w-[68ch] leading-none">
            Your plan renews on the first day of each month. Invoices are sent to every billing contact in the
            workspace, and a copy is kept here for seven years.
          </p>

          <Card>
            <CardContent className="flex items-center gap-2">
              <span className="text-base">Balance due</span>
              <span className="ml-4 w-20 truncate text-base tabular-nums">{balance}</span>
            </CardContent>
          </Card>

          <Table aria-label="Invoices" className="text-sm">
            <TableHeader>
              <TableColumn isRowHeader>Month</TableColumn>
              <TableColumn>Amount</TableColumn>
              <TableColumn>Actions</TableColumn>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.month}</TableCell>
                  <TableCell className="text-end tabular-nums">{invoice.amount}</TableCell>
                  <TableCell>
                    <div className="cursor-pointer underline" onClick={() => onOpenInvoice(invoice.id)}>
                      Open invoice
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">General</h2>
        <p id="helper-text" className="text-base text-foreground opacity-60">
          The workspace name appears on invoices and in every invitation you send.
        </p>
        <div className="flex gap-3">
          <input
            className="rounded-md border border-input bg-background px-3 py-2 text-base outline-none"
            placeholder="Workspace name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Button className="w-[132px]" onPress={() => onSaveName(name)}>
            Save name
          </Button>
        </div>
        <Switch className="text-base">Email invoices to billing contacts</Switch>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">API access</h2>
        <p className="text-sm font-light">Keys expire after 90 days without use.</p>
        <p className="text-justify text-base leading-normal">
          Anyone who holds the key can read invoices and change the plan. Store it in a secret manager and replace it
          when a person who had access leaves the workspace.
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={onCopyKey}
            className="size-4 rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CopyIcon className="size-3" />
          </button>
          <button
            type="button"
            aria-label="Show key"
            onClick={onShowKey}
            className="size-4 rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
          >
            <EyeIcon className="size-3" aria-hidden />
          </button>
        </div>
      </section>

      <Button variant="outline" className="self-start" onPress={() => setIsDeleting(true)}>
        Delete workspace
      </Button>
      <Dialog isOpen={isDeleting} onOpenChange={setIsDeleting}>
        <DialogTitle>Are you sure?</DialogTitle>
        <DialogFooter>
          <Button variant="outline" onPress={() => setIsDeleting(false)}>
            No
          </Button>
          <Button variant="destructive" onPress={onDeleteWorkspace}>
            Yes
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}
