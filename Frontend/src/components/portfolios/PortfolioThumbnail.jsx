import { useState } from 'react'
import StarIcon from '../layout/StarIcon.jsx'

// Shows the saved thumbnail, or a drawn sketch of the template if there is none.
export default function PortfolioThumbnail({ url, templateName }) {
  const [failedUrl, setFailedUrl] = useState(null)

  if (url && url !== failedUrl) {
    return (
      <div className="thumb">
        <img src={url} alt="" onError={() => setFailedUrl(url)} />
      </div>
    )
  }

  return (
    <div className={`thumb thumb--${String(templateName).toLowerCase()}`} aria-hidden="true">
      <div className="thumb__sheet">
        <span className="thumb__bar thumb__bar--title" />
        <span className="thumb__bar" />
        <span className="thumb__bar thumb__bar--short" />
        <span className="thumb__blocks">
          <i />
          <i />
          <i />
        </span>
      </div>
      <StarIcon className="thumb__star" />
    </div>
  )
}
