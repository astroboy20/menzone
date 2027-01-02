import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AnonymousProfile, AppSettings } from '@/lib/types'
import type { ComposerSeed } from '@/lib/store/types'

interface AppSliceState {
  userId: string | null
  /** True once the initial Supabase session check has completed. */
  authReady: boolean
  profile: AnonymousProfile | null
  settings: AppSettings
  composerOpen: boolean
  composerSeed: ComposerSeed | null
}

const initialState: AppSliceState = {
  userId: null,
  authReady: false,
  profile: null,
  settings: { showMemberSince: true, reduceMotion: false },
  composerOpen: false,
  composerSeed: null,
}

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<string | null>) {
      state.userId = action.payload
      state.authReady = true
      if (!action.payload) state.profile = null
    },
    setProfile(state, action: PayloadAction<AnonymousProfile | null>) {
      state.profile = action.payload
    },
    setSettings(state, action: PayloadAction<Partial<AppSettings>>) {
      Object.assign(state.settings, action.payload)
    },
    openComposer(state, action: PayloadAction<ComposerSeed | null>) {
      state.composerSeed = action.payload ?? null
      state.composerOpen = true
    },
    closeComposer(state) {
      state.composerOpen = false
    },
  },
})

export const { setSession, setProfile, setSettings, openComposer, closeComposer } =
  appSlice.actions
