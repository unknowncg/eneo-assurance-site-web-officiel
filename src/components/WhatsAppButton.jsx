import { FaWhatsapp } from 'react-icons/fa'

/**
 * Bouton flottant WhatsApp avec message prérempli (numéro via variables d’environnement).
 */
export default function WhatsAppButton() {
  const numero =
    import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || '242000000000'
  const messageBrut =
    import.meta.env.VITE_WHATSAPP_MESSAGE ||
    'Bonjour Eneo Assurance, je souhaite obtenir des informations.'
  const href = `https://wa.me/${numero}?text=${encodeURIComponent(messageBrut)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="animate-eneo-bounce fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-eneo-navy/25 transition hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-eneo-primary focus-visible:ring-offset-2"
      aria-label="Contacter Eneo Assurance sur WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden />
    </a>
  )
}
