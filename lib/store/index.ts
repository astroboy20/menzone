import { configureStore } from '@reduxjs/toolkit'
import { appSlice } from '@/lib/store/app-slice'
import { supabaseApi } from '@/lib/supabase/api'

export function makeStore() {
  return configureStore({
    reducer: {
      app: appSlice.reducer,
      [supabaseApi.reducerPath]: supabaseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(supabaseApi.middleware),
  })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
