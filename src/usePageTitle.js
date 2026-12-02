import { useEffect } from 'react'

// Sets the browser tab title and meta description for each page (helps Google search).
export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} | Madhur Computers, Lakhimpur Kheri`
      : 'Madhur Computers | NIELIT Accredited Computer Centre, Lakhimpur Kheri'
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}
