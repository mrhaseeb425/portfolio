import { useEffect, useState } from 'react'
import { ArrowDownToLine } from 'lucide-react'

let cvAvailabilityRequest

function checkCvAvailability() {
  if (!cvAvailabilityRequest) {
    cvAvailabilityRequest = fetch('/assets/Abdul-Haseeb-CV.pdf', { method: 'HEAD' })
      .then((response) => response.ok && response.headers.get('content-type')?.includes('application/pdf'))
      .catch((error) => {
        console.error('Unable to check whether the CV PDF is available.', error)
        return null
      })
  }

  return cvAvailabilityRequest
}

export default function CvAction({ compact = false }) {
  const [cvStatus, setCvStatus] = useState('checking')

  useEffect(() => {
    let isMounted = true
    checkCvAvailability().then((isAvailable) => {
      if (isMounted) {
        setCvStatus(isAvailable === null ? 'error' : isAvailable ? 'available' : 'missing')
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  const cvAvailable = cvStatus === 'available'
  const className = `button button-outline${compact ? ' button-small' : ''}${cvAvailable ? '' : ' is-unavailable'}`
  const label = cvAvailable ? 'Download CV' : cvStatus === 'checking' ? 'Checking CV…' : 'CV unavailable'
  const unavailableTitle = cvStatus === 'error'
    ? 'Could not verify the PDF. Confirm public/assets/Abdul-Haseeb-CV.pdf is available and reload.'
    : 'Add your final PDF at public/assets/Abdul-Haseeb-CV.pdf'

  if (cvAvailable) {
    return (
      <a className={className} href="/assets/Abdul-Haseeb-CV.pdf" download="Abdul-Haseeb-CV.pdf">
        <ArrowDownToLine size={15} aria-hidden="true" />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <button
      className={className}
      type="button"
      disabled
      title={unavailableTitle}
      aria-label={`${label}. ${unavailableTitle}`}
    >
      <ArrowDownToLine size={15} aria-hidden="true" />
      <span>{label}</span>
    </button>
  )
}
