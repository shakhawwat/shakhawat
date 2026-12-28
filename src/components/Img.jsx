import { useState } from 'react'
import { assetPath } from '../utils/assetPath'

// Lazy image with explicit dimensions; renders nothing visible if the file is missing.
export default function Img({ src, alt, width = 1280, height = 800, eager = false, className = '', fallback = null, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return fallback
  return <img src={assetPath(src)} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={className} {...rest} />
}
