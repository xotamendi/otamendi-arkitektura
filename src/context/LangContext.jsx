import { createContext, useContext, useState } from 'react'

const translations = {
  eu: {
    nav: {
      servicios: 'Zerbitzuak',
      proyectos: 'Proiektuak',
      nosotros: 'Gu',
      contacto: 'Kontaktua',
      cta: 'Kontaktatu',
    },
    hero: {
      tag: 'Donostia · Gipuzkoa',
      title: 'Espazio bat sortzen dugu,',
      titleAccent: 'zure etorkizunerako.',
      subtitle: 'Arkitektura proiektuak, eraikin-errehabilitazioa eta berrikuntza Euskadin. Kalitatezko irtenbideak, konfiantzazko tratua.',
      cta1: 'Proiektuak ikusi',
      cta2: 'Kontaktatu',
    },
    servicios: {
      tag: 'Zerbitzuak',
      title: 'Zer eskaintzen dugu',
      items: [
        { title: 'Arkitektura Proiektuak', desc: 'Eraikuntza berri eta birgaitze proiektuen diseinu eta garapen integrala, baimen eta lizentzia guztiekin.' },
        { title: 'SATE Fatxada Errehabilitazioa', desc: 'Eraikinen kanpoko isolamendua eta fatxaden birgaitze energetikoa SATE sistemaren bidez.' },
        { title: 'Estalkiak eta Teilatuak', desc: 'Estalkien eraisketa, konponketa eta berritze lanak, iragazgaiztasun eta isolamendu bermeekin.' },
        { title: 'ITE — Eraikinen Ikuskapen Teknikoa', desc: 'Eraikinen egoera egiturala ebaluatzeko ikuskapen teknikoak, txosten ofizialak barne.' },
        { title: 'Berrikuntzak eta Reformak', desc: 'Bizitegi eta merkataritza lokalen barneko eta kanpoko berrikuntzak, proiektu txikietatik handietara.' },
      ],
    },
    proyectos: {
      tag: 'Proiektuak',
      title: 'Gure lanak',
      subtitle: 'Egindako proiektuen lagin bat.',
      vermas: 'Guztiak ikusi',
    },
    nosotros: {
      tag: 'Gu',
      title: 'Arkitektura,\nkonfiantzaz.',
      p1: 'OTAMENDI ARKITEKTURA Donostian kokatutako arkitektura estudioa da, eraikin-errehabilitazioan eta arkitektura proiektuetan espezializatua Euskal Herrian.',
      p2: 'Gure ikuspegi teknikoa eta bezeroekiko hartu-emana konbinatzen ditugu kalitate handiko irtenbideak eskaintzeko, proiektu txikienetatik handienera.',
      stats: [
        { value: '15+', label: 'Urte esperientzia' },
        { value: '200+', label: 'Proiektu amaituta' },
        { value: '100%', label: 'Bezero asebeteta' },
      ],
    },
    contacto: {
      tag: 'Kontaktua',
      title: 'Hitz egin dezagun',
      subtitle: 'Proiektu bat duzu buruan? Jarri harremanetan eta 24 ordutan erantzungo dizugu.',
      nombre: 'Izena',
      email: 'Emaila',
      mensaje: 'Mezua',
      placeholder_nombre: 'Zure izena',
      placeholder_mensaje: 'Kontaiguzu zure proiektua...',
      enviar: 'Bidali',
      enviado: 'Mezua bidali da! Laster jarriko gara harremanetan.',
      info: [
        { label: 'Helbidea', value: 'Donostia-San Sebastián, Gipuzkoa' },
        { label: 'Emaila', value: 'info@otamendi.eus' },
        { label: 'Telefonoa', value: '+34 943 000 000' },
      ],
    },
    footer: {
      copy: 'Eskubide guztiak erreserbatuta.',
    },
  },
  es: {
    nav: {
      servicios: 'Servicios',
      proyectos: 'Proyectos',
      nosotros: 'Nosotros',
      contacto: 'Contacto',
      cta: 'Contactar',
    },
    hero: {
      tag: 'Donostia · Gipuzkoa',
      title: 'Creamos espacios,',
      titleAccent: 'pensados para tu futuro.',
      subtitle: 'Proyectos de arquitectura, rehabilitación de edificios y reformas en Euskadi. Soluciones de calidad, trato de confianza.',
      cta1: 'Ver proyectos',
      cta2: 'Contactar',
    },
    servicios: {
      tag: 'Servicios',
      title: 'Qué ofrecemos',
      items: [
        { title: 'Proyectos de Arquitectura', desc: 'Diseño y desarrollo integral de proyectos de obra nueva y rehabilitación, incluyendo todos los permisos y licencias.' },
        { title: 'Rehabilitación de Fachadas SATE', desc: 'Aislamiento exterior y rehabilitación energética de fachadas mediante el sistema SATE.' },
        { title: 'Cubiertas y Tejados', desc: 'Demolición, reparación y renovación de cubiertas con garantías de impermeabilización y aislamiento.' },
        { title: 'ITE — Inspección Técnica de Edificios', desc: 'Inspecciones técnicas para evaluar el estado estructural de los edificios, con informe oficial incluido.' },
        { title: 'Reformas y Renovaciones', desc: 'Reformas interiores y exteriores de viviendas y locales comerciales, desde pequeñas intervenciones hasta proyectos completos.' },
      ],
    },
    proyectos: {
      tag: 'Proyectos',
      title: 'Nuestro trabajo',
      subtitle: 'Una muestra de los proyectos realizados.',
      vermas: 'Ver todos',
    },
    nosotros: {
      tag: 'Nosotros',
      title: 'Arquitectura,\ncon confianza.',
      p1: 'OTAMENDI ARKITEKTURA es un estudio de arquitectura con sede en Donostia, especializado en rehabilitación de edificios y proyectos de arquitectura en Euskadi.',
      p2: 'Combinamos rigor técnico y trato cercano para ofrecer soluciones de alta calidad, desde el proyecto más pequeño hasta el más ambicioso.',
      stats: [
        { value: '15+', label: 'Años de experiencia' },
        { value: '200+', label: 'Proyectos completados' },
        { value: '100%', label: 'Clientes satisfechos' },
      ],
    },
    contacto: {
      tag: 'Contacto',
      title: 'Hablemos',
      subtitle: '¿Tienes un proyecto en mente? Escríbenos y te respondemos en 24 horas.',
      nombre: 'Nombre',
      email: 'Email',
      mensaje: 'Mensaje',
      placeholder_nombre: 'Tu nombre',
      placeholder_mensaje: 'Cuéntanos tu proyecto...',
      enviar: 'Enviar',
      enviado: '¡Mensaje enviado! Nos pondremos en contacto pronto.',
      info: [
        { label: 'Dirección', value: 'Donostia-San Sebastián, Gipuzkoa' },
        { label: 'Email', value: 'info@otamendi.eus' },
        { label: 'Teléfono', value: '+34 943 000 000' },
      ],
    },
    footer: {
      copy: 'Todos los derechos reservados.',
    },
  },
}

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState('es')
  const t = translations[lang]
  const toggle = () => setLang((l) => (l === 'es' ? 'eu' : 'es'))
  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
