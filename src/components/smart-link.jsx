// External URLs open in a new tab without giving the target page access to
// window.opener or the referrer; everything else is a normal same-tab link.
export function SmartLink({ href, children, ...props }) {
  const isExternal = /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
    </a>
  )
}
