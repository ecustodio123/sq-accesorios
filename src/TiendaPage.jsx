import React from 'react'
import { CommerceStore, isValidWhatsAppPhone } from '@ecustodio123/kafka-commerce'
import '@ecustodio123/kafka-commerce/styles.css'
import { supabase, storeId } from './supabase'
import { WHATSAPP_GENERAL } from './content'
import './tienda.css'

const phone = import.meta.env.VITE_WHATSAPP_PHONE?.trim()
const storeName = import.meta.env.VITE_STORE_NAME?.trim() || 'S.Q. Accesorios'
const theme = {
  primary: 'var(--color-primary)',
  primaryText: 'var(--color-white)',
  background: 'var(--color-paper)',
  surface: 'var(--color-rose-light)',
  text: 'var(--color-ink)',
  mutedText: 'var(--color-soft-ink)',
  border: 'var(--color-border)',
  radius: '10px',
  fontFamily: 'var(--font-body)',
}

export default function TiendaPage() {
  const container = React.useRef(null)

  // The announcement scrolls away while the header stays pinned.
  React.useLayoutEffect(() => {
    const header = document.querySelector('.site-header')
    const root = container.current
    if (!header || !root) return

    function updateOffset() {
      root.style.setProperty('--kafka-commerce-host-header-offset', `${header.getBoundingClientRect().bottom}px`)
    }

    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(header)
    window.addEventListener('scroll', updateOffset, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateOffset)
    }
  }, [])

  if (!supabase || !phone || !isValidWhatsAppPhone(phone)) {
    return (
      <section className="container section section-head" role="status">
        <h1>Tienda virtual</h1>
        <p>El catálogo no está disponible en este momento. Puedes pedir por WhatsApp.</p>
        <a className="button button--primary" href={WHATSAPP_GENERAL}>Consultar por WhatsApp</a>
      </section>
    )
  }

  return (
    <div className="tienda" ref={container}>
      <CommerceStore
        supabase={supabase}
        storeId={storeId}
        storeName={storeName}
        navigationMode="embedded"
        layout="sections"
        checkout={{ type: 'whatsapp', phone }}
        features={{ search: true, filters: true, cart: true }}
        theme={theme}
      />
    </div>
  )
}
