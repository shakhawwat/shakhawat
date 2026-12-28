export default function GlassButton({ href, onClick, variant = 'glass', icon: Icon, children, external, className = '', ...rest }) {
  const cls = `glass-btn ${variant === 'primary' ? 'glass-btn-primary' : ''} ${className}`
  const content = (<>{Icon && <Icon size={18} aria-hidden="true" />}{children}</>)
  if (href) {
    const ext = external ?? /^https?:/.test(href)
    return <a className={cls} href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{content}</a>
  }
  return <button type="button" className={cls} onClick={onClick} {...rest}>{content}</button>
}
