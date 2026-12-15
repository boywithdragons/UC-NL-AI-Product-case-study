/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_ERROR_REPORT_ENDPOINT?: string
  readonly VITE_ENABLE_ERROR_SIMULATION?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}
