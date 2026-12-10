import * as build from 'esbuild'
import path from 'path'
import { spawn } from 'child_process'

const jsIn = path.resolve('src/_scripts/_main.js')
const jsOut = path.resolve('dist/assets/main.bundle.js')
const cssIn = path.resolve('src/_styles/_main.css')
const cssOut = path.resolve('dist/assets/main.bundle.css')
const isProduction = process.env.NODE_ENV === 'production'

function runTailwind({ watch = false, minify = false }) {
  const args = ['@tailwindcss/cli', '-i', cssIn, '-o', cssOut, '--postcss']
  if (watch) args.push('--watch')
  if (minify) args.push('--minify')
  const child = spawn('npx', args, { stdio: ['ignore', 'inherit', 'inherit'] })

  return new Promise((resolve) => {
    child.once('error', (error) => {
      console.error('Failed to start Tailwind:', error)
      resolve(1)
    })
    child.once('exit', (code) => {
      // A watcher killed by a signal (Ctrl+C) is a normal dev shutdown.
      const interrupted = code === null && watch
      if (!interrupted && code !== 0) {
        console.error(`Tailwind exited with code ${code ?? 'null'}.`)
      }
      resolve(interrupted ? 0 : (code ?? 1))
    })
  })
}

async function buildAll() {
  const ctx = await build.context({
    entryPoints: [jsIn],
    outfile: jsOut,
    minify: isProduction,
    bundle: true,
  })

  if (!isProduction) {
    await ctx.watch()
    runTailwind({ watch: true }).then((exitCode) => {
      if (exitCode !== 0) process.exitCode = exitCode
    })
    return
  }

  try {
    await ctx.rebuild()
  } finally {
    await ctx.dispose()
  }

  const tailwindExitCode = await runTailwind({ minify: true })
  if (tailwindExitCode !== 0) {
    process.exitCode = tailwindExitCode
    return
  }
  console.log('Built for production and disposed context.')
}

buildAll().catch((error) => {
  console.error('An error occurred during the build process:', error)
  process.exitCode = 1
})
