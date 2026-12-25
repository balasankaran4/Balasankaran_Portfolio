import { existsSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const resumeFile = new URL('./public/resume/BALASANKARAN_Resume_new.pdf', import.meta.url)

export default defineConfig({
  plugins: [react()],
  define: {
    __HAS_RESUME__: existsSync(resumeFile) && readFileSync(resumeFile).subarray(0, 5).toString() === '%PDF-',
  },
})
