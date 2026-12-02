import { LOGO_SRC, LOGO_ZOOM } from '../config'

export default function Logo({ className = '', alt = 'MKN logo' }) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ${className}`}>
      <img
        src={LOGO_SRC}
        alt={alt}
        className="h-full w-full object-cover"
        style={{ transform: `scale(${LOGO_ZOOM})` }}
      />
    </span>
  )
}
