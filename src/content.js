export const STORE_URL = 'https://kafkatech.online/accesorios-kafka/stores?id=6'
export const INSTAGRAM_URL = 'https://www.instagram.com/s.q.accesorios/'
const WHATSAPP_URL = 'https://wa.me/51986307045'

function whatsappLink(message) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_GENERAL = whatsappLink(
  'Hola, S.Q. Accesorios. Me gustaría recibir información sobre sus productos.',
)
export const WHATSAPP_CUSTOM = whatsappLink(
  'Hola, S.Q. Accesorios. Me gustaría recibir información sobre sus accesorios personalizados.',
)

export const navigation = [
  ['#inicio', 'Inicio'],
  ['#colecciones', 'Colecciones'],
  ['#personaliza', 'Personaliza tu accesorio'],
  ['#nosotros', 'Nosotros'],
  ['#contacto', 'Contacto'],
]

export const collections = [
  ['inicial', 'Pulseras personalizadas', 'Iniciales y dijes para llevar cerca lo que más quieres.'],
  ['tejidas', 'Pulseras tejidas', 'Hilos trenzados y colores que combinan con tu estilo.'],
  ['perlas', 'Aretes', 'Perlas y pequeños destellos para distintas ocasiones.'],
  ['collar', 'Collares y dijes', 'Piezas delicadas con un detalle que habla de ti.'],
  ['duo', 'Pulseras para parejas', 'Dos pulseras para compartir un mismo significado.'],
  ['futbol', 'Colección futbolera', 'Lleva los colores de tu pasión dentro y fuera de la cancha.'],
]

export const products = [
  ['inicial', 'Pulsera personalizada con inicial'],
  ['duo', 'Pulseras Dúo Love'],
  ['collar', 'Collar con dije de inicial'],
  ['perlas', 'Aretes de perlas'],
  ['ojo', 'Pulsera con ojo turco'],
  ['futbol', 'Pulsera de inspiración futbolera'],
]
