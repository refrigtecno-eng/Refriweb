/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  Thermometer, 
  Wind, 
  Settings, 
  PenTool, 
  Briefcase, 
  Building2, 
  Factory, 
  HardHat, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Menu, 
  X,
  Instagram,
  Globe
} from 'lucide-react';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-700 tracking-tight">REFRIGTECNO SRL</span>
                <span className="text-xs text-slate-500 tracking-wider">CLIMATIZACIÓN Y REFRIGERACIÓN</span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('nosotros')} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Nosotros</button>
              <button onClick={() => scrollToSection('servicios')} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Servicios</button>
              <button onClick={() => scrollToSection('sectores')} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Sectores</button>
              <button onClick={() => scrollToSection('mantenimiento')} className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Mantenimiento</button>
              <button onClick={() => scrollToSection('contacto')} className="px-5 py-2.5 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg">
                Contáctanos
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button onClick={toggleMenu} className="p-2 rounded-md text-slate-600 hover:text-blue-600 focus:outline-none">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => scrollToSection('nosotros')} className="block w-full text-left px-3 py-3 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md">Nosotros</button>
              <button onClick={() => scrollToSection('servicios')} className="block w-full text-left px-3 py-3 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md">Servicios</button>
              <button onClick={() => scrollToSection('sectores')} className="block w-full text-left px-3 py-3 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md">Sectores</button>
              <button onClick={() => scrollToSection('mantenimiento')} className="block w-full text-left px-3 py-3 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md">Mantenimiento</button>
              <button onClick={() => scrollToSection('contacto')} className="block w-full text-left px-3 py-3 text-base font-medium text-blue-600 font-bold hover:bg-blue-50 rounded-md">Contáctanos</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Sistema de Ventilación y Aire Acondicionado" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-48">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Tu confort es <span className="text-blue-400">nuestro compromiso</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 font-light">
              Soluciones integrales en climatización, refrigeración y mantenimiento programado para sectores empresarial, comercial e industrial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => scrollToSection('contacto')} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center">
                Solicitar Cotización <Phone className="ml-2 h-5 w-5" />
              </button>
              <button onClick={() => scrollToSection('servicios')} className="px-8 py-4 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Nuestros Servicios
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section id="nosotros" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0">
              <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">QUIÉNES SOMOS</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Expertos en Climatización y Refrigeración</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Refrigtecno SRL es una empresa dominicana especializada en soluciones integrales para los sectores empresarial, comercial, industrial y construcción.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Diseñamos, instalamos y mantenemos sistemas con altos estándares técnicos, garantizando eficiencia energética, seguridad operativa y continuidad en cada proyecto. Combinamos experiencia técnica, responsabilidad profesional y atención personalizada.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg">
                    <ShieldCheck className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-slate-900">Calidad Técnica</h3>
                    <p className="mt-1 text-sm text-slate-500">Procedimientos profesionales y cumplimiento normativo.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-blue-50 rounded-lg">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-slate-900">Responsabilidad</h3>
                    <p className="mt-1 text-sm text-slate-500">Seguridad laboral y desarrollo responsable.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Técnico reparando aire acondicionado" 
                className="relative rounded-2xl shadow-xl w-full object-cover h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sectores */}
      <section id="sectores" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Sectores que Atendemos</h2>
            <p className="mt-4 text-xl text-slate-600">Soluciones especializadas para cada tipo de cliente</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Empresarial', icon: Briefcase, desc: 'Oficinas, instituciones, clínicas y centros educativos.' },
              { name: 'Comercial', icon: Building2, desc: 'Locales, plazas, restaurantes y espacios de alto flujo.' },
              { name: 'Industrial', icon: Factory, desc: 'Operación continua y exigencias técnicas superiores.' },
              { name: 'Construcción', icon: HardHat, desc: 'Acompañamiento técnico desde la fase inicial.' },
            ].map((sector, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                  <sector.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{sector.name}</h3>
                <p className="text-slate-500">{sector.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Soluciones Integrales */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">NUESTROS SERVICIOS</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Soluciones Integrales</h2>
            <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
              Desde la instalación hasta el mantenimiento continuo y la optimización del rendimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Instalación de Sistemas', desc: 'Climatización y refrigeración profesional.' },
              { title: 'Mantenimiento Preventivo', desc: 'Evita fallas y prolonga la vida útil.' },
              { title: 'Mantenimiento Correctivo', desc: 'Solución rápida a averías.' },
              { title: 'Diagnóstico Especializado', desc: 'Detección precisa de problemas.' },
              { title: 'Venta de Equipos', desc: 'Suministro de las mejores marcas.' },
              { title: 'Traslado y Reinstalación', desc: 'Movimiento seguro de sus equipos.' },
            ].map((item, idx) => (
              <div key={idx} className="flex p-6 bg-slate-50 rounded-xl border border-slate-100">
                <CheckCircle className="flex-shrink-0 h-6 w-6 text-green-500 mt-1" />
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-blue-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6">Enfoque Profesional</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">+Vida</div>
                  <p className="text-blue-100">Mayor vida útil de los equipos</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">-Fallas</div>
                  <p className="text-blue-100">Reducción de fallas inesperadas</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">Ahorro</div>
                  <p className="text-blue-100">Optimización del consumo energético</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-400 mb-2">24/7</div>
                  <p className="text-blue-100">Continuidad operativa garantizada</p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-blue-800 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-600 rounded-full opacity-50 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Servicios por Sector Detallados */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {/* Empresarial & Comercial */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-6">
                  <Briefcase className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Sector Empresarial</h3>
                </div>
                <p className="text-slate-600 mb-6">Soluciones para oficinas y espacios administrativos que requieren confort constante.</p>
                <ul className="space-y-3">
                  {['Instalación Mini Split, Multi Split, Cassette', 'Desinstalación y traslado', 'Mantenimiento programado', 'Optimización energética'].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-6">
                  <Building2 className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Sector Comercial</h3>
                </div>
                <p className="text-slate-600 mb-6">Climatización eficiente para plazas, restaurantes y espacios de alto flujo.</p>
                <ul className="space-y-3">
                  {['Instalación y reemplazo de equipos', 'Cuartos fríos comerciales', 'Sistemas de ventilación mecánica', 'Servicio técnico respuesta rápida'].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Industrial & Construcción */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-6">
                  <Factory className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Sector Industrial</h3>
                </div>
                <p className="text-slate-600 mb-6">Sistemas de alta capacidad para operación continua.</p>
                <ul className="space-y-3">
                  {['Manejadoras, fan coils y rooftop', 'Sistemas de agua helada', 'Ventilación industrial', 'Cuartos fríos industriales', 'Aislamiento térmico'].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-6">
                  <HardHat className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Sector Construcción</h3>
                </div>
                <p className="text-slate-600 mb-6">Acompañamiento técnico desde la fase inicial del proyecto.</p>
                <ul className="space-y-3">
                  {['Preinstalación de tuberías frigoríficas', 'Instalación de ductería', 'Supervisión técnica especializada', 'Coordinación con ingenieros'].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-2 mr-2"></div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mantenimiento Programado */}
      <section id="mantenimiento" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Planes de Mantenimiento Programado</h2>
              <p className="text-lg text-slate-600 mb-8">
                Diseñamos planes adaptados a las necesidades de cada empresa, garantizando funcionamiento continuo y reducción de costos.
              </p>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
                <h4 className="font-bold text-slate-900 mb-4">Modalidades de Servicio</h4>
                <div className="grid grid-cols-2 gap-4">
                  {['Mensual', 'Bimestral', 'Trimestral', 'Semestral'].map((freq, i) => (
                    <div key={i} className="flex items-center text-slate-700">
                      <Clock className="h-4 w-4 text-blue-500 mr-2" />
                      {freq}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-blue-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">Alcance del Servicio</h3>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {[
                    'Limpieza profunda de evaporadoras',
                    'Verificación y corrección de fugas',
                    'Revisión de presión de refrigerante',
                    'Inspección eléctrica integral',
                    'Limpieza de drenajes',
                    'Cambio de filtros',
                    'Informe técnico detallado',
                    'Recomendaciones de mejora'
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de Equipos & Suministro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Equipos y Suministros</h2>
            <p className="mt-4 text-xl text-slate-600">
              Trabajamos con una amplia gama de sistemas adaptados a diferentes capacidades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Thermometer className="mr-2 text-blue-600" /> Residenciales
              </h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Mini Split</li>
                <li>• Multi Split</li>
                <li>• Cassette</li>
                <li>• Piso Techo</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Factory className="mr-2 text-blue-600" /> Industriales
              </h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Fan Coil</li>
                <li>• Manejadoras de aire</li>
                <li>• Rooftop</li>
                <li>• Sistemas de agua helada</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Zap className="mr-2 text-blue-600" /> Adicionales
              </h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Plantas eléctricas</li>
                <li>• Automatización básica</li>
                <li>• Ventilación mecánica</li>
                <li>• Asesoría técnica</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Por Qué Elegirnos */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">¿Por qué elegir Refrigtecno?</h2>
            <p className="mt-4 text-xl text-slate-400">
              Construimos relaciones a largo plazo ofreciendo soluciones confiables.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {[
              { icon: HardHat, text: 'Técnicos Capacitados' },
              { icon: Settings, text: 'Equipos Profesionales' },
              { icon: Clock, text: 'Respuesta Rápida' },
              { icon: PenTool, text: 'Transparencia' },
              { icon: ShieldCheck, text: 'Garantía' },
              { icon: Briefcase, text: 'Planificación' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-blue-900/50">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <span className="font-medium text-slate-200">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contacto" className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">REFRIGTECNO SRL</h3>
              <p className="mb-6 text-slate-400">
                Soluciones técnicas con responsabilidad, eficiencia y garantía. Tu confort es nuestro compromiso.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Globe /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-blue-500 mr-3" />
                  <span>809-492-8529</span>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-blue-500 mr-3" />
                  <span>info@refrigtecno.com</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="h-5 w-5 text-blue-500 mr-3" />
                  <span>República Dominicana</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('inicio')} className="hover:text-blue-400 transition-colors">Inicio</button></li>
                <li><button onClick={() => scrollToSection('nosotros')} className="hover:text-blue-400 transition-colors">Nosotros</button></li>
                <li><button onClick={() => scrollToSection('servicios')} className="hover:text-blue-400 transition-colors">Servicios</button></li>
                <li><button onClick={() => scrollToSection('contacto')} className="hover:text-blue-400 transition-colors">Contacto</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-6">Horario</h4>
              <p className="mb-2">Lunes - Viernes</p>
              <p className="text-white font-medium mb-4">8:00 AM - 6:00 PM</p>
              <p className="mb-2">Sábados</p>
              <p className="text-white font-medium">8:00 AM - 12:00 PM</p>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Refrigtecno SRL. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <WhatsAppButton phoneNumber="18094928529" message="Hola, me gustaría más información sobre sus servicios." />
    </div>
  );
}


