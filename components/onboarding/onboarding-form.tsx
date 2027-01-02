'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, Lock, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { IdentityCard } from '@/components/onboarding/username-generator'
import { SectorSelect } from '@/components/onboarding/sector-select'
import { useApp } from '@/components/app/app-provider'
import type { AppDispatch } from '@/lib/store'
import { supabaseApi } from '@/lib/supabase/api'
import { generateAccessCode } from '@/lib/access-code'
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
  ageRange: 'Select an age range.',
  sector: 'Select a sector.',
  careerLevel: 'Select a career level.',
  experience: 'Select your experience.',
  mentorship: 'Select an option.',
}

function FieldHeader({ id, label }: { id: string; label: string }) {
  return (
    <label htmlFor={id} className="block text-sm font-bold text-foreground">
      {label}
    </label>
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
  const dispatch = useDispatch<AppDispatch>()
  const { registerAccount } = useApp()

  const [ageRange, setAgeRange] = React.useState('')
  const [sector, setSector] = React.useState('')
  const [careerLevel, setCareerLevel] = React.useState<CareerLevel | ''>('')
  const [experience, setExperience] = React.useState('')
  const [mentorship, setMentorship] = React.useState<MentorshipPreference | ''>('')
  const [username, setUsername] = React.useState('')
  const [accessCode, setAccessCode] = React.useState('')
  const [errors, setErrors] = React.useState<Partial<Record<FieldName, string>>>({})
  const [submitting, setSubmitting] = React.useState(false)

  // Generate the first handle + code on the client so the server render stays stable.
  React.useEffect(() => {
    setUsername(generateUsername())
    setAccessCode(generateAccessCode())
  }, [])

  const regenerate = React.useCallback(() => {
    setUsername(generateUsername())
    setAccessCode(generateAccessCode())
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
      username,
      ageRange,
      sector,
      careerLevel: careerLevel as CareerLevel,
      experience,
      mentorship: mentorship as MentorshipPreference,
      joinedAt: new Date().toISOString(),
    }

    const taken = await dispatch(supabaseApi.endpoints.checkUsername.initiate(username))
      .unwrap()
      .catch(() => false)
    if (taken) {
      regenerate()
      setSubmitting(false)
      toast.error('That username was just taken — a new one is ready.')
      return
    }

    try {
      await registerAccount(profile, accessCode)
      toast.success(`Welcome, ${profile.username}`)
      router.push('/feed')
    } catch (error) {
      setSubmitting(false)
      toast.error(error instanceof Error ? error.message : 'Could not create your account.')
    }
  }

  return (
    <div className="w-full max-w-[640px]">
      <h1 className="mb-6 text-3xl leading-tight font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
        Welcome to Menzone
      </h1>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-3xl border border-border bg-background p-5 sm:p-8"
      >

        <div className="flex flex-col gap-7">
          {/* Age range */}
          <fieldset aria-describedby={errors.ageRange ? 'age-range-error' : undefined}>
            <legend className="mb-2 w-full">
              <FieldHeader id={FIELD_IDS.ageRange} label="Age range" />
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
              <FieldHeader id={FIELD_IDS.sector} label="Sector" />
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
              <FieldHeader id={FIELD_IDS.experience} label="Years of experience" />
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
                  <SelectValue placeholder="Select…" />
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
              <FieldHeader id={FIELD_IDS.careerLevel} label="Career level" />
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {CAREER_LEVELS.map((level, index) => (
                <label
                  key={level.value}
                  className={cn(
                    'relative flex cursor-pointer rounded-xl border border-border bg-background p-3.5 transition-colors hover:bg-surface focus-within:ring-3 focus-within:ring-ring/40',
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
                  <span className="flex w-full items-center justify-between gap-2">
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
              <FieldHeader id={FIELD_IDS.mentorship} label="Mentorship" />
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
                  <span className="min-w-0 text-sm font-bold text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
            <div className="mt-2">
              <FieldError id="mentorship-error" message={errors.mentorship} />
            </div>
          </fieldset>

          {/* Identity */}
          {username ? (
            <IdentityCard username={username} accessCode={accessCode} onRegenerate={regenerate} />
          ) : (
            <div className="flex h-[7.5rem] items-center justify-center rounded-2xl border border-border bg-surface text-muted-foreground">
              <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
              <span className="sr-only">Generating username</span>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Button
            type="submit"
            disabled={submitting || !username || !accessCode}
            className="h-12 w-full rounded-full text-[0.95rem] font-semibold"
          >
            {submitting ? (
              <>
                <Spinner data-icon="inline-start" />
                Creating…
              </>
            ) : (
              'Join Menzone'
            )}
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Lock aria-hidden="true" className="size-3.5 text-primary" />
            Never shown on your posts
          </p>
        </div>
      </form>
    </div>
  )
}
