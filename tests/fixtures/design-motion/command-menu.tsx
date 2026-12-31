// Review fixture with ten seeded motion defects. It is never executed and must not be corrected.
// The trials that use it are described in docs/plans/4-add-the-motion-design-skill.md.
import { useEffect, useRef, useState } from "react"
import { Button, Input, ListBox, ListBoxItem, Popover, SearchField } from "react-aria-components"

type Command = { id: string; label: string; shortcut?: string }

type CommandMenuProps = {
  commands: Command[]
  unreadCount: number
  onRun: (id: string) => void
}

export function CommandMenu({ commands, unreadCount, onRun }: CommandMenuProps) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [pendingId, setPendingId] = useState<string | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault()
        setIsOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    listRef.current?.animate([{ transform: "translateY(24px)" }, { transform: "translateY(0)" }], {
      duration: 320,
      easing: "ease-out",
    })
  }, [isOpen])

  return (
    <>
      <Button
        ref={triggerRef}
        onPress={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-secondary-foreground transition-all hover:bg-muted"
      >
        Commands
        <span className="animate-bounce rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
          {unreadCount}
        </span>
      </Button>
      <Popover
        triggerRef={triggerRef}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        className="w-96 rounded-lg bg-popover text-popover-foreground transition-[opacity,scale] duration-[450ms] ease-in data-entering:scale-0 data-entering:opacity-0"
        onTransitionEnd={() => {
          if (pendingId) {
            onRun(pendingId)
            setPendingId(null)
          }
        }}
      >
        <SearchField aria-label="Search commands" autoFocus>
          <Input className="w-full px-3 py-2" />
        </SearchField>
        <ListBox
          ref={listRef}
          aria-label="Commands"
          items={commands}
          onAction={(key) => {
            setPendingId(String(key))
            setIsOpen(false)
          }}
        >
          {(command) => (
            <ListBoxItem
              id={command.id}
              textValue={command.label}
              className="flex justify-between px-3 py-2 will-change-transform data-focused:bg-accent"
            >
              <span>{command.label}</span>
              <kbd>{command.shortcut}</kbd>
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </>
  )
}
