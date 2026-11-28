import { absoluteUrl, isPreview } from '../lib/seo'

export default function sitemap() {
  return isPreview ? [] : [{ url: absoluteUrl('/') }]
}
