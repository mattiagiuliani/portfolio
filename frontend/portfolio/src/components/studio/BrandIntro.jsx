import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import StudioIntro from './StudioIntro'

export default async function BrandIntro() {
  // The unchanged original is embedded in the static HTML: the opening never
  // waits for a third-party request, a video, or the project photographs.
  const logo = await readFile(join(process.cwd(), 'public/brand/mg-logo.webp'))
  return (
    <StudioIntro
      logoSrc={`data:image/webp;base64,${logo.toString('base64')}`}
    />
  )
}
