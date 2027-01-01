'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, Lock, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { MenzoneSymbol } from '@/components/brand/menzone-logo'
import { IdentityCard } from '@/components/onboarding/username-generator'
import { SectorSelect } from '@/components/onboarding/sector-select'
import { persistProfile, useApp } from '@/components/app/app-provider'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import {
  AGE_RANGES,
  CAREER_LEVELS,
  EXPERIENCE_OPTIONS,
  MENTORSHIP_OPTIONS,
} from '@/lib/onboarding-config'
import { SEED_AUTHORS } from '@/lib/mock-data'
import type { AnonymousProfile, CareerLevel, MentorshipPreference } from '@/lib/types'
import { generateUsername } from '@/lib/username-generator'
import { cn } from '@/lib/utils'

type FieldName = 'ageRange' | 'sector' | 'careerLevel' | 'experience' | 'mentorship'

const FIELD_IDS: Record<FieldName, string> = {
  ageRange: 'age-range',
  sector: 'sector',
  careerLevel: 'career-level',
  experience: 'experience',
  mentorship: 'mentorship',
}

const ERROR_MESSAGES: Record<FieldName, string> = {
  ageRange: 'Choose an age range so we can keep the community appropriate.',
  sector: 'Select the sector that fits you best.',
  careerLevel: 'Pick the option that sounds most like you.',
  experience: 'Choose how long you have been working.',
  mentorship: 'Let us know what you are open to right now.',
}

function FieldHeader({
  id,
  label,
  hint,
}: {
  id: string
  label: string
  hint?: string
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <label htmlFor={id} className="text-sm font-bold text-foreground">
        {label}
        <span aria-hidden="true" className="ml-0.5 text-gold">
          *
        </span>
      </label>
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="flex items-start gap-1.5 text-xs font-medium text-destructive">
      <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
      {message}
    </p>
  )
}

export function OnboardingForm() {
  const router = useRouter()
  const { completeOnboarding, hydrated } = useApp()

  const [ageRange, setAgeRange] = React.useState('')
  const [sector, setSector] = React.useState('')
  const [careerLevel, setCareerLevel] = React.useState<CareerLevel | ''>('')
  const [experience, setExperience] = React.useState('')
  const [mentorship, setMentorship] = React.useState<MentorshipPreference | ''>('')
  const [username, setUsername] = React.useState('')
  const [errors, setErrors] = React.useState<Partial<Record<FieldName, string>>>({})
  const [submitting, setSubmitting] = React.useState(false)

  // Generate the first handle on the client so the server-rendered card stays stable.
  React.useEffect(() => {
    setUsername(generateUsername(SEED_AUTHORS))
  }, [])

  const regenerate = React.useCallback(() => {
    setUsername(generateUsername(SEED_AUTHORS))
  }, [])

  function clearError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function validate() {
    const next: Partial<Record<FieldName, string>> = {}
    if (!ageRange) next.ageRange = ERROR_MESSAGES.ageRange
    if (!sector) next.sector = ERROR_MESSAGES.sector
    if (!careerLevel) next.careerLevel = ERROR_MESSAGES.careerLevel
    if (!experience) next.experience = ERROR_MESSAGES.experience
    if (!mentorship) next.mentorship = ERROR_MESSAGES.mentorship
    return next
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = (Object.keys(FIELD_IDS) as FieldName[]).find((field) => nextErrors[field])
      if (firstField) {
        document.getElementById(FIELD_IDS[firstField])?.focus()
      }
      return
    }

    setSubmitting(true)
    const profile: AnonymousProfile = {
      username: username || generateUsername(SEED_AUTHORS),
      ageRange,
      sector,
      careerLevel: careerLevel as CareerLevel,
      experience,
      mentorship: mentorship as MentorshipPreference,
      joinedAt: new Date().toISOString(),
    }

    // Short pause so the loading state is visible while the identity is created.
    await new Promise((resolve) => setTimeout(resolve, 700))

    completeOnboarding(profile)
    persistProfile(profile)
    toast.success(`You're in, ${profile.username}.`, {
      description: 'Your identity is set up. Welcome to the Zone.',
    })
    router.push('/feed')
  }

  return (
    <div className="w-full max-w-[640px]">
      <div className="mb-6 flex flex-col items-center text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-border bg-background">
          <MenzoneSymbol className="size-8" />
        </span>
        <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
          Welcome to Menzone.
        </h1>
        <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
          Let&apos;s get to know a little about you. No real names required. Your voice matters more
          than your identity.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-background p-5 sm:p-8"
        aria-label="Create your Menzone identity"
      >
        <div className="mb-6 flex items-start gap-2.5 rounded-xl bg-surface px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <p>
            Everything below stays private. It is never shown on your posts, comments or profile
            card. Only your generated username is visible to the community.
          </p>
        </div>

        <div className="flex flex-col gap-7">
          {/* Age range */}
          <fieldset aria-describedby={errors.ageRange ? 'age-range-error' : undefined}>
            <legend className="mb-2 w-full">
              <FieldHeader id={FIELD_IDS.ageRange} label="Age range" hint="Required · Private" />
            </legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {AGE_RANGES.map((range) => (
                <label
                  key={range}
                  className={cn(
                    'cursor-pointer rounded-full border border-border bg-background text-center transition-colors hover:bg-surface focus-within:ring-3 focus-within:ring-ring/40',
                    ageRange === range && 'border-primary bg-primary text-primary-foreground hover:bg-primary',
                    errors.ageRange && !ageRange && 'border-destructive/60'
                  )}
                >
                  <input
                    id={range === AGE_RANGES[0] ? FIELD_IDS.ageRange : undefined}
                    type="radio"
                    name="ageRange"
                    value={range}
                    checked={ageRange === range}
                    onChange={() => {
                      setAgeRange(range)
                      clearError('ageRange')
                    }}
                    className="peer sr-only"
                  />
                  <span className="block px-2 py-2 text-[0.8rem] font-semibold sm:text-xs">
                    {range}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-2">
              <FieldError id="age-range-error" message={errors.ageRange} />
            </div>
          </fieldset>

          {/* Sector + experience */}
          <div className="grid gap-7 sm:grid-cols-2 sm:gap-5">
            <div className="flex flex-col gap-2">
              <FieldHeader id={FIELD_IDS.sector} label="Sector" hint="Required · Private" />
              <SectorSelect
                id={FIELD_IDS.sector}
                value={sector}
                onChange={(value) => {
                  setSector(value)
                  clearError('sector')
                }}
                invalid={Boolean(errors.sector)}
                describedBy={errors.sector ? 'sector-error' : undefined}
              />
              <FieldError id="sector-error" message={errors.sector} />
            </div>

            <div className="flex flex-col gap-2">
              <FieldHeader
                id={FIELD_IDS.experience}
                label="Years of experience"
                hint="Required · Private"
              />
              <Select
                value={experience || null}
                onValueChange={(value) => {
                  setExperience(value as string)
                  clearError('experience')
                }}
              >
                <SelectTrigger
                  id={FIELD_IDS.experience}
                  aria-invalid={Boolean(errors.experience) || undefined}
                  aria-describedby={errors.experience ? 'experience-error' : undefined}
                  className={cn(
                    'h-11! w-full rounded-xl border-input bg-background px-3.5 text-left text-sm font-medium',
                    !experience && 'text-muted-foreground'
                  )}
                >
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {EXPERIENCE_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError id="experience-error" message={errors.experience} />
            </div>
          </div>

          {/* Career level */}
          <fieldset aria-describedby={errors.careerLevel ? 'career-level-error' : undefined}>
            <legend className="mb-2 w-full">
              <FieldHeader id={FIELD_IDS.careerLevel} label="Career level" hint="Required · Private" />
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {CAREER_LEVELS.map((level, index) => (
                <label
                  key={level.value}
                  className={cn(
                    'relative flex cursor-pointer flex-col gap-1 rounded-xl border border-border bg-background p-3.5 transition-colors hover:bg-surface focus-within:ring-3 focus-within:ring-ring/40',
                    careerLevel === level.value && 'border-primary bg-primary/[0.04] ring-1 ring-primary',
                    errors.careerLevel && !careerLevel && 'border-destructive/60'
                  )}
                >
                  <input
                    id={index === 0 ? FIELD_IDS.careerLevel : undefined}
                    type="radio"
                    name="careerLevel"
                    value={level.value}
                    checked={careerLevel === level.value}
                    onChange={() => {
                      setCareerLevel(level.value)
                      clearError('careerLevel')
                    }}
                    className="peer sr-only"
                  />
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-foreground">{level.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-4 shrink-0 items-center justify-center rounded-full border',
                        careerLevel === level.value
                          ? 'border-primary bg-primary'
                          : 'border-input bg-background'
                      )}
                    >
                      {careerLevel === level.value ? (
                        <span className="size-1.5 rounded-full bg-primary-foreground" />
                      ) : null}
                    </span>
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {level.description}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-2">
              <FieldError id="career-level-error" message={errors.careerLevel} />
            </div>
          </fieldset>

          {/* Mentorship */}
          <fieldset aria-describedby={errors.mentorship ? 'mentorship-error' : undefined}>
            <legend className="mb-2 w-full">
              <FieldHeader
                id={FIELD_IDS.mentorship}
                label="What kind of mentorship are you open to?"
                hint="Required · Private"
              />
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {MENTORSHIP_OPTIONS.map((option, index) => (
                <label
                  key={option.value}
                  className={cn(
                    'relative flex cursor-pointer gap-3 rounded-xl border border-border bg-background p-3.5 transition-colors hover:bg-surface focus-within:ring-3 focus-within:ring-ring/40',
                    mentorship === option.value &&
                      'border-primary bg-primary/[0.04] ring-1 ring-primary',
                    errors.mentorship && !mentorship && 'border-destructive/60'
                  )}
                >
                  <input
                    id={index === 0 ? FIELD_IDS.mentorship : undefined}
                    type="radio"
                    name="mentorship"
                    value={option.value}
                    checked={mentorship === option.value}
                    onChange={() => {
                      setMentorship(option.value)
                      clearError('mentorship')
                    }}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border',
                      mentorship === option.value
                        ? 'border-primary bg-primary'
                        : 'border-input bg-background'
                    )}
                  >
                    {mentorship === option.value ? (
                      <span className="size-1.5 rounded-full bg-primary-foreground" />
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-foreground">{option.label}</span>
                    {option.description ? (
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                        {option.description}
                      </span>
                    ) : null}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-2">
              <FieldError id="mentorship-error" message={errors.mentorship} />
            </div>
          </fieldset>

          {/* Identity */}
          {username ? (
            <IdentityCard username={username} onRegenerate={regenerate} />
          ) : (
            <div className="flex h-[9.5rem] items-center justify-center rounded-2xl border border-border bg-surface text-sm text-muted-foreground">
              <RefreshCw aria-hidden="true" className="mr-2 size-4 animate-spin" />
              Generating your username…
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Button
            type="submit"
            disabled={submitting || !hydrated || !username}
            className="h-12 w-full rounded-full text-[0.95rem] font-semibold"
          >
            {submitting ? (
              <>
                <Spinner data-icon="inline-start" />
                Creating your identity…
              </>
            ) : (
              'Enter the Zone'
            )}
          </Button>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            By joining you agree to our community guidelines: speak honestly, respect everyone and
            protect each other&apos;s privacy.
          </p>
        </div>
      </form>
    </div>
  )
}
