'use client'

import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SECTORS } from '@/lib/onboarding-config'
import { cn } from '@/lib/utils'

export function SectorSelect({
  id,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  invalid?: boolean
  describedBy?: string
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        render={
          <Button
            type="button"
            variant="outline"
            aria-haspopup="listbox"
            aria-expanded={open}
            className={cn(
              'h-11 w-full justify-between rounded-xl border-input bg-background px-3.5 text-left text-sm font-medium text-foreground hover:bg-surface',
              invalid && 'border-destructive ring-3 ring-destructive/20'
            )}
          />
        }
      >
        <span className={cn('truncate', !value && 'font-normal text-muted-foreground')}>
          {value || 'Search for your sector'}
        </span>
        <ChevronsUpDown aria-hidden="true" className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-(--anchor-width) min-w-64 overflow-hidden p-0">
        <Command>
          <CommandInput placeholder="Search sectors…" />
          <CommandList>
            <CommandEmpty>No sector found. Try “Other”.</CommandEmpty>
            <CommandGroup>
              {SECTORS.map((sector) => (
                <CommandItem
                  key={sector}
                  value={sector}
                  onSelect={() => {
                    onChange(sector)
                    setOpen(false)
                  }}
                >
                  <Check
                    aria-hidden="true"
                    className={cn(
                      'size-4 text-primary',
                      value === sector ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  {sector}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
