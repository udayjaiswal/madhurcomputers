import Icon from './Icon'
import { site, telHref } from '../data/site'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="tb-info">
          <a href={telHref(site.phones[0])}><Icon name="phone" />{site.phones[0]}</a>
          <a className="hide-sm" href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a>
          <span className="hide-sm"><Icon name="pin" />{site.shortAddress}</span>
        </div>
        <SocialLinks className="tb-social" />
      </div>
    </div>
  )
}

export function SocialLinks({ className }) {
  return (
    <div className={className}>
      <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
      <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
      <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon name="youtube" /></a>
    </div>
  )
}
