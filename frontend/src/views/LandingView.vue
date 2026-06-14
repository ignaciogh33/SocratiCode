<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import LogoWordmark from '../components/ui/LogoWordmark.vue'
import {
  Brain, Code2, MessageSquare, Zap, Terminal,
  Lightbulb, ArrowRight, CheckCircle, Sparkles,
  GitBranch, ChevronDown, ChevronRight, Quote,
} from 'lucide-vue-next'

const router = useRouter()
const scrollY = ref(0)
const navSolid = ref(false)
function onScroll() {
  scrollY.value = window.scrollY
  navSolid.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function goToLogin() { router.push({ name: 'Login' }) }

function scrollToHow() {
  document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })
}

const features = [
  {
    icon: Brain,
    title: 'Tutor Socrático',
    description:
      'No te da respuestas. Te formula las preguntas exactas para que tu razonamiento llegue solo a la solución. Aprendes de verdad.',
    size: 'tall',
    accent: true,
  },
  {
    icon: MessageSquare,
    title: 'Feedback instantáneo',
    description: 'Cada línea de código que compartes se analiza al instante. Sin esperar. Sin salir del contexto.',
    size: 'normal',
    accent: false,
  },
  {
    icon: Terminal,
    title: 'Editor + Terminal integrados',
    description: 'Monaco Editor y terminal de ejecución en la misma pantalla que el chat. Cero cambio de contexto.',
    size: 'normal',
    accent: false,
  },
  {
    icon: Lightbulb,
    title: 'Pistas progresivas',
    description: 'Nunca te quedas bloqueado. Las pistas se revelan gradualmente para que el "aha moment" sea tuyo.',
    size: 'wide',
    accent: false,
  },
  {
    icon: Zap,
    title: 'Streaming en tiempo real',
    description: 'Las respuestas del tutor aparecen token a token, como una conversación real con un mentor.',
    size: 'normal',
    accent: false,
  },
  {
    icon: GitBranch,
    title: 'Historial de sesiones',
    description: 'Retoma cualquier conversación anterior exactamente donde la dejaste.',
    size: 'normal',
    accent: false,
  },
]

const steps = [
  {
    number: '01',
    title: 'Plantea tu duda o pega tu código',
    description:
      'Comparte el ejercicio, el error o el concepto que no entiendes. El tutor lo recibe y comienza a analizar.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'El tutor te interroga',
    description:
      'En vez de resolver, SocratiCode te pregunta. Cada pregunta está diseñada para desbloquear tu próximo paso lógico.',
    icon: Brain,
  },
  {
    number: '03',
    title: 'Llegas solo a la solución',
    description:
      'Ejecuta el código en el editor integrado, verifica el output y valida que lo comprendiste de verdad, no de memoria.',
    icon: CheckCircle,
  },
]
</script>

<template>
  <div class="landing-root">

    <!-- ─── NAVBAR ──────────────────────────────────────────── -->
    <header
      class="landing-nav"
      :class="{ 'nav-solid': navSolid }"
    >
      <div class="nav-inner">
        <div class="nav-logo">
          <img src="../assets/images/logo-circular.svg" alt="" class="nav-logo-img" />
          <LogoWordmark />
        </div>

        <div class="nav-actions">
          <button class="btn-ghost-nav" @click="goToLogin">Iniciar sesión</button>
          <button class="btn-primary-nav" @click="goToLogin">
            Empezar gratis
            <ChevronRight :size="14" />
          </button>
        </div>
      </div>
    </header>

    <!-- ─── HERO ─────────────────────────────────────────────── -->
    <section class="hero">
      <div class="hero-bg-grid" />
      <div class="hero-glow" />

      <div class="hero-content">
        <!-- Badge -->
        <div
          v-motion
          :initial="{ opacity: 0, y: -12 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 100 } }"
          class="hero-badge"
        >
          <Sparkles :size="13" class="badge-icon" />
          <span>Tutor Socrático con IA · Beta</span>
        </div>

        <!-- Headline -->
        <h1
          v-motion
          :initial="{ opacity: 0, y: 32 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 800, delay: 220, ease: 'easeOut' } }"
          class="hero-title"
        >
          Aprende a programar
          <span class="title-accent">preguntando mejor.</span>
        </h1>

        <!-- Sub -->
        <p
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 700, delay: 380 } }"
          class="hero-sub"
        >
          SocratiCode no te da las respuestas.<br class="sub-br" />
          Te hace las preguntas que te llevan a descubrirlas.
        </p>

        <!-- CTAs -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 700, delay: 520 } }"
          class="hero-ctas"
        >
          <button class="cta-primary" @click="goToLogin">
            Empieza a pensar
            <ArrowRight :size="16" />
          </button>
          <button class="cta-secondary" @click="scrollToHow">
            <ChevronDown :size="14" />
            Ver cómo funciona
          </button>
        </div>

        <!-- Terminal mock -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 40, scale: 0.97 }"
          :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 900, delay: 680 } }"
          class="hero-terminal"
        >
          <div class="terminal-bar">
            <span class="dot red" />
            <span class="dot yellow" />
            <span class="dot green" />
            <span class="terminal-title">SocratiCode · sesión activa</span>
          </div>
          <div class="terminal-body">
            <div class="chat-line tutor">
              <span class="chat-who tutor-who">Tutor IA</span>
              <span class="chat-msg">Interesante. ¿Por qué crees que el bucle termina en esa iteración?</span>
            </div>
            <div class="chat-line user">
              <span class="chat-who user-who">Tú</span>
              <span class="chat-msg">Porque el índice llega a la longitud del array...</span>
            </div>
            <div class="chat-line tutor">
              <span class="chat-who tutor-who">Tutor IA</span>
              <span class="chat-msg">Exacto. ¿Y qué pasa con el elemento en la posición <code>n-1</code>?</span>
            </div>
            <div class="chat-line typing">
              <span class="chat-who user-who">Tú</span>
              <span class="typing-dots"><span /><span /><span /></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── STATS ─────────────────────────────────────────────── -->
    <section class="stats-section">
      <div
        v-motion
        :initial="{ opacity: 0 }"
        :visible="{ opacity: 1, transition: { duration: 600 } }"
        class="stats-inner"
      >
        <div class="stat-item">
          <span class="stat-num">3×</span>
          <span class="stat-label">más retención vs. tutoriales pasivos*</span>
        </div>
        <div class="stat-divider" />
        <div class="stat-item">
          <span class="stat-num">0</span>
          <span class="stat-label">respuestas directas. Solo preguntas.</span>
        </div>
        <div class="stat-divider" />
        <div class="stat-item">
          <span class="stat-num">100%</span>
          <span class="stat-label">tutor disponible, sin límite de dudas</span>
        </div>
      </div>
      <p class="stats-footnote">*Basado en principios del aprendizaje activo (Bloom, 1956)</p>
    </section>

    <!-- ─── BENTO GRID / FEATURES ─────────────────────────────── -->
    <section id="features" class="features-section">
      <div
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="section-header"
      >
        <p class="section-eyebrow">Características</p>
        <h2 class="section-title">Todo lo que necesitas para aprender de verdad.</h2>
        <p class="section-sub">
          Un entorno diseñado para pensar, no para copiar.
        </p>
      </div>

      <div class="bento-grid">
        <div
          v-for="(feat, i) in features"
          :key="feat.title"
          v-motion
          :initial="{ opacity: 0, y: 40 }"
          :visible="{ opacity: 1, y: 0, transition: { duration: 600, delay: i * 80 } }"
          class="bento-card"
          :class="{ 'bento-accent': feat.accent }"
        >
          <div class="bento-icon-wrap" :class="{ 'bento-icon-accent': feat.accent }">
            <component :is="feat.icon" :size="20" />
          </div>
          <h3 class="bento-title">{{ feat.title }}</h3>
          <p class="bento-desc">{{ feat.description }}</p>

          <!-- Decoración de la card grande -->
          <div v-if="feat.accent" class="bento-deco">
            <div class="deco-ring" />
            <div class="deco-ring deco-ring-2" />
          </div>
        </div>
      </div>
    </section>

    <!-- ─── HOW IT WORKS ──────────────────────────────────────── -->
    <section id="how" class="how-section">
      <div
        v-motion
        :initial="{ opacity: 0, y: 24 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="section-header"
      >
        <p class="section-eyebrow">Metodología</p>
        <h2 class="section-title">Cómo funciona el método socrático.</h2>
        <p class="section-sub">Tres pasos. Sin atajos. Con comprensión real.</p>
      </div>

      <div class="steps-grid">
        <div
          v-for="(step, i) in steps"
          :key="step.number"
          v-motion
          :initial="{ opacity: 0, x: -24 }"
          :visible="{ opacity: 1, x: 0, transition: { duration: 600, delay: i * 150 } }"
          class="step-card"
        >
          <div class="step-number">{{ step.number }}</div>
          <div class="step-icon-wrap">
            <component :is="step.icon" :size="22" />
          </div>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.description }}</p>
          <div v-if="i < steps.length - 1" class="step-connector" />
        </div>
      </div>
    </section>

    <!-- ─── QUOTE ─────────────────────────────────────────────── -->
    <section class="quote-section">
      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.97 }"
        :visible="{ opacity: 1, scale: 1, transition: { duration: 700 } }"
        class="quote-card"
      >
        <Quote :size="32" class="quote-icon" />
        <blockquote class="quote-text">
          Solo sé que no sé nada, y al saber que no sé nada,<br />sé más que aquel que cree que sabe.
        </blockquote>
        <cite class="quote-author">— Sócrates · 470 a.C.</cite>
      </div>
    </section>

    <!-- ─── FINAL CTA ──────────────────────────────────────────── -->
    <section class="cta-section">
      <div class="cta-glow" />
      <div
        v-motion
        :initial="{ opacity: 0, y: 32 }"
        :visible="{ opacity: 1, y: 0, transition: { duration: 700 } }"
        class="cta-inner"
      >
        <p class="cta-eyebrow">¿Listo?</p>
        <h2 class="cta-title">
          Deja de buscar respuestas.<br />
          <span class="cta-accent">Empieza a hacerte mejores preguntas.</span>
        </h2>
        <p class="cta-sub">
          Acceso gratuito. Sin tarjeta de crédito.<br />
          Tu primer "aha moment" está a un prompt de distancia.
        </p>
        <button class="cta-final-btn" @click="goToLogin">
          Empezar ahora
          <ArrowRight :size="18" />
        </button>
      </div>
    </section>

    <!-- ─── FOOTER ─────────────────────────────────────────────── -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-logo">
          <img src="../assets/images/logo-circular.svg" alt="" class="footer-logo-img" />
          <LogoWordmark />
        </div>

        <nav class="footer-links">
          <a href="#features">Características</a>
          <a href="#how">Cómo funciona</a>
          <a href="#" @click.prevent="goToLogin">Iniciar sesión</a>
        </nav>

        <p class="footer-copy">
          © {{ new Date().getFullYear() }} SocratiCode · Aprende pensando, no copiando.
          <span class="footer-footnote">*Basado en principios del aprendizaje activo (Bloom, 1956)</span>
        </p>
      </div>
    </footer>

  </div>
</template>

<style scoped>
/* ─── ROOT ─────────────────────────────────────────────────────── */
.landing-root {
  background:  #0A0A0A;
  color:       #F5F5F7;
  font-family: 'Inter', Helvetica Neue, Arial, sans-serif;
  overflow-x:  hidden;
  min-height:  100vh;
}

/* ─── NAVBAR ─────────────────────────────────────────────────────── */
.landing-nav {
  position:       fixed;
  top:            0;
  left:           0;
  right:          0;
  z-index:        50;
  padding:        0 24px;
  height:         64px;
  display:        flex;
  align-items:    center;
  transition:     background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
  border-bottom:  1px solid transparent;
}

.landing-nav.nav-solid {
  background:      rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(20px);
  border-color:    rgba(255, 255, 255, 0.06);
}

.nav-inner {
  max-width:       1200px;
  margin:          0 auto;
  width:           100%;
  display:         flex;
  align-items:     center;
  justify-content: space-between;
  gap:             24px;
}

.nav-logo {
  display:     flex;
  align-items: center;
  gap:         12px;
  cursor:      pointer;
}

.nav-logo-img {
  width:      40px;
  height:     40px;
  object-fit: contain;
}

.nav-actions {
  display:     flex;
  align-items: center;
  gap:         10px;
}

.btn-ghost-nav {
  background:  transparent;
  border:      none;
  color:       #86868B;
  font-size:   0.875rem;
  font-weight: 400;
  cursor:      pointer;
  padding:     6px 12px;
  border-radius: 6px;
  transition:  color 0.2s, background 0.2s;
  font-family: inherit;
}

.btn-ghost-nav:hover {
  color:       #F5F5F7;
  background:  rgba(255, 255, 255, 0.06);
}

.btn-primary-nav {
  display:       flex;
  align-items:   center;
  gap:           5px;
  background:    #94618E;
  color:         #fff;
  border:        none;
  border-radius: 8px;
  padding:       7px 16px;
  font-size:     0.875rem;
  font-weight:   500;
  cursor:        pointer;
  transition:    background 0.2s, transform 0.1s;
  font-family:   inherit;
}

.btn-primary-nav:hover   { background: #a3709e; }
.btn-primary-nav:active  { transform: scale(0.97); }

/* ─── HERO ───────────────────────────────────────────────────────── */
.hero {
  position:       relative;
  min-height:     100vh;
  display:        flex;
  align-items:    center;
  justify-content: center;
  padding:        120px 24px 80px;
  overflow:       hidden;
}

.hero-bg-grid {
  position:          absolute;
  inset:             0;
  background-image:
    linear-gradient(rgba(148, 97, 142, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 97, 142, 0.06) 1px, transparent 1px);
  background-size:   64px 64px;
  mask-image:        radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%);
}

.hero-glow {
  position:      absolute;
  top:           30%;
  left:          50%;
  transform:     translate(-50%, -50%);
  width:         700px;
  height:        700px;
  border-radius: 50%;
  background:    radial-gradient(circle, rgba(148, 97, 142, 0.14) 0%, transparent 70%);
  pointer-events: none;
}

.hero-content {
  position:   relative;
  z-index:    1;
  max-width:  800px;
  width:      100%;
  text-align: center;
  display:    flex;
  flex-direction: column;
  align-items: center;
  gap:         28px;
}

.hero-badge {
  display:       inline-flex;
  align-items:   center;
  gap:           7px;
  background:    rgba(148, 97, 142, 0.12);
  border:        1px solid rgba(148, 97, 142, 0.30);
  border-radius: 100px;
  padding:       6px 14px;
  font-size:     0.8125rem;
  font-weight:   500;
  color:         #c49ac0;
  letter-spacing: 0.01em;
}

.badge-icon { color: #94618E; }

.hero-title {
  font-size:      clamp(2.5rem, 6vw, 4.5rem);
  font-weight:    700;
  line-height:    1.08;
  letter-spacing: -0.03em;
  color:          #F5F5F7;
  margin:         0;
}

.title-accent {
  background:             linear-gradient(135deg, #94618E 0%, #c49ac0 60%, #d4b8d0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip:         text;
}

.hero-sub {
  font-size:   clamp(1rem, 2vw, 1.25rem);
  line-height: 1.6;
  color:       #86868B;
  margin:      0;
  max-width:   560px;
}

.sub-br { display: none; }

.hero-ctas {
  display:     flex;
  gap:         14px;
  flex-wrap:   wrap;
  justify-content: center;
}

.cta-primary {
  display:       flex;
  align-items:   center;
  gap:           8px;
  background:    #94618E;
  color:         #fff;
  border:        none;
  border-radius: 12px;
  padding:       14px 28px;
  font-size:     1rem;
  font-weight:   600;
  cursor:        pointer;
  font-family:   inherit;
  transition:    background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow:    0 0 0 0 rgba(148, 97, 142, 0);
}

.cta-primary:hover {
  background:  #a3709e;
  box-shadow:  0 8px 32px rgba(148, 97, 142, 0.35);
  transform:   translateY(-1px);
}

.cta-primary:active { transform: scale(0.97); }

.cta-secondary {
  display:       flex;
  align-items:   center;
  gap:           8px;
  background:    transparent;
  color:         #F5F5F7;
  border:        1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding:       14px 28px;
  font-size:     1rem;
  font-weight:   500;
  cursor:        pointer;
  font-family:   inherit;
  transition:    border-color 0.2s, background 0.2s;
}

.cta-secondary:hover {
  border-color: rgba(255, 255, 255, 0.3);
  background:   rgba(255, 255, 255, 0.05);
}

/* Terminal mock */
.hero-terminal {
  width:         100%;
  max-width:     680px;
  border-radius: 16px;
  overflow:      hidden;
  border:        1px solid rgba(255, 255, 255, 0.08);
  background:    #111111;
  box-shadow:    0 32px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(148, 97, 142, 0.1);
  text-align:    left;
}

.terminal-bar {
  display:     flex;
  align-items: center;
  gap:         7px;
  padding:     12px 16px;
  background:  #1A1A1A;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.dot {
  width:         11px;
  height:        11px;
  border-radius: 50%;
}

.dot.red    { background: #FF5F57; }
.dot.yellow { background: #FEBC2E; }
.dot.green  { background: #28C840; }

.terminal-title {
  margin-left: 8px;
  font-size:   0.75rem;
  color:       #555;
  font-family: 'Fira Code', monospace;
}

.terminal-body {
  padding:        20px;
  display:        flex;
  flex-direction: column;
  gap:            16px;
}

.chat-line {
  display:   flex;
  flex-direction: column;
  gap:       4px;
}

.chat-who {
  font-size:   0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.tutor-who { color: #94618E; }
.user-who  { color: #86868B; }

.chat-msg {
  font-size:   0.9rem;
  line-height: 1.5;
  color:       #D4D4D4;
}

.chat-msg code {
  font-family:   'Fira Code', monospace;
  font-size:     0.85em;
  background:    rgba(148, 97, 142, 0.15);
  border-radius: 4px;
  padding:       1px 5px;
  color:         #c49ac0;
}

.typing-dots {
  display: flex;
  gap:     4px;
  padding: 4px 0;
}

.typing-dots span {
  width:         6px;
  height:        6px;
  border-radius: 50%;
  background:    #94618E;
  animation:     bounce 1.2s infinite ease-in-out;
}

.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0);   opacity: 0.4; }
  30%            { transform: translateY(-6px); opacity: 1; }
}

/* ─── STATS ──────────────────────────────────────────────────────── */
.stats-section {
  padding:      64px 24px;
  border-top:   1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.stats-inner {
  max-width:       1000px;
  margin:          0 auto;
  display:         flex;
  align-items:     center;
  justify-content: center;
  gap:             48px;
  flex-wrap:       wrap;
}

.stat-item {
  text-align: center;
  display:    flex;
  flex-direction: column;
  gap:        6px;
}

.stat-num {
  font-size:      2.5rem;
  font-weight:    700;
  letter-spacing: -0.03em;
  background:             linear-gradient(135deg, #94618E, #c49ac0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip:         text;
}

.stat-label {
  font-size: 0.875rem;
  color:     #86868B;
  max-width: 180px;
}

.stat-divider {
  width:      1px;
  height:     48px;
  background: rgba(255, 255, 255, 0.08);
}

.stats-footnote {
  text-align: center;
  font-size:  0.75rem;
  color:      #444;
  margin:     24px auto 0;
  max-width:  400px;
}

/* ─── FEATURES / BENTO ───────────────────────────────────────────── */
.features-section {
  padding:    100px 24px;
  max-width:  1200px;
  margin:     0 auto;
}

.section-header {
  text-align:   center;
  margin-bottom: 64px;
  display:       flex;
  flex-direction: column;
  align-items:   center;
  gap:           14px;
}

.section-eyebrow {
  font-size:      0.8125rem;
  font-weight:    600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color:          #94618E;
}

.section-title {
  font-size:      clamp(1.75rem, 3.5vw, 2.75rem);
  font-weight:    700;
  letter-spacing: -0.025em;
  line-height:    1.15;
  color:          #F5F5F7;
  margin:         0;
  max-width:      640px;
}

.section-sub {
  font-size: 1rem;
  color:     #86868B;
  margin:    0;
}

/* Bento grid */
.bento-grid {
  display:               grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows:    auto;
  gap:                   16px;
}

.bento-card {
  background:    #111111;
  border:        1px solid rgba(255, 255, 255, 0.07);
  border-radius: 20px;
  padding:       28px;
  position:      relative;
  overflow:      hidden;
  display:       flex;
  flex-direction: column;
  gap:           12px;
  transition:    border-color 0.25s, transform 0.25s, box-shadow 0.25s;
}

.bento-card:hover {
  border-color: rgba(148, 97, 142, 0.3);
  transform:    translateY(-2px);
  box-shadow:   0 12px 40px rgba(0, 0, 0, 0.4);
}

.bento-card:nth-child(1) { grid-column: 1 / 6;   grid-row: 1 / 3; }
.bento-card:nth-child(2) { grid-column: 6 / 10;  grid-row: 1; }
.bento-card:nth-child(3) { grid-column: 10 / 13; grid-row: 1; }
.bento-card:nth-child(4) { grid-column: 6 / 13;  grid-row: 2; }
.bento-card:nth-child(5) { grid-column: 1 / 7;   grid-row: 3; }
.bento-card:nth-child(6) { grid-column: 7 / 13;  grid-row: 3; }

.bento-accent {
  background: linear-gradient(145deg, #160e16 0%, #1a101a 100%);
  border-color: rgba(148, 97, 142, 0.25);
}

.bento-accent:hover {
  box-shadow:   0 16px 48px rgba(148, 97, 142, 0.25);
  border-color: rgba(148, 97, 142, 0.5);
}

.bento-icon-wrap {
  width:         40px;
  height:        40px;
  border-radius: 10px;
  background:    rgba(255, 255, 255, 0.06);
  display:       flex;
  align-items:   center;
  justify-content: center;
  color:         #86868B;
  flex-shrink:   0;
}

.bento-icon-accent {
  background: rgba(148, 97, 142, 0.2);
  color:      #94618E;
}

.bento-title {
  font-size:   1.0625rem;
  font-weight: 600;
  color:       #F5F5F7;
  margin:      0;
  letter-spacing: -0.01em;
}

.bento-desc {
  font-size:   0.9rem;
  line-height: 1.6;
  color:       #86868B;
  margin:      0;
}

/* Decoración anillos */
.bento-deco {
  position:       absolute;
  bottom:         -60px;
  right:          -60px;
  pointer-events: none;
}

.deco-ring {
  position:      absolute;
  width:         180px;
  height:        180px;
  border-radius: 50%;
  border:        1px solid rgba(148, 97, 142, 0.15);
  top:           0;
  right:         0;
}

.deco-ring-2 {
  width:        260px;
  height:       260px;
  border-color: rgba(148, 97, 142, 0.07);
  top:          -40px;
  right:        -40px;
}

/* ─── HOW IT WORKS ───────────────────────────────────────────────── */
.how-section {
  padding:  100px 24px;
  background: #0D0D0D;
}

.steps-grid {
  max-width:   1000px;
  margin:      0 auto;
  display:     flex;
  gap:         0;
  position:    relative;
}

.step-card {
  flex:        1;
  padding:     36px 28px;
  display:     flex;
  flex-direction: column;
  gap:         14px;
  position:    relative;
  border-top:  1px solid rgba(255, 255, 255, 0.07);
}

.step-number {
  font-family:    'Fira Code', monospace;
  font-size:      0.8125rem;
  font-weight:    500;
  color:          #94618E;
  letter-spacing: 0.05em;
}

.step-icon-wrap {
  width:         44px;
  height:        44px;
  border-radius: 12px;
  background:    rgba(148, 97, 142, 0.1);
  border:        1px solid rgba(148, 97, 142, 0.2);
  display:       flex;
  align-items:   center;
  justify-content: center;
  color:         #94618E;
}

.step-title {
  font-size:   1.0625rem;
  font-weight: 600;
  color:       #F5F5F7;
  margin:      0;
  letter-spacing: -0.01em;
}

.step-desc {
  font-size:   0.9rem;
  line-height: 1.65;
  color:       #86868B;
  margin:      0;
}

.step-connector {
  position:   absolute;
  top:        36px;
  right:      -1px;
  width:      1px;
  height:     44px;
  background: linear-gradient(to bottom, rgba(148, 97, 142, 0.5), transparent);
}

/* ─── QUOTE ──────────────────────────────────────────────────────── */
.quote-section {
  padding:       80px 24px;
  display:       flex;
  justify-content: center;
  border-top:    1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.quote-card {
  max-width:     720px;
  text-align:    center;
  display:       flex;
  flex-direction: column;
  align-items:   center;
  gap:           20px;
}

.quote-icon { color: rgba(148, 97, 142, 0.5); }

.quote-text {
  font-size:      clamp(1.1rem, 2.2vw, 1.5rem);
  font-weight:    400;
  font-style:     italic;
  line-height:    1.6;
  color:          #9A9A9F;
  letter-spacing: -0.01em;
  margin:         0;
}

.quote-author {
  font-size:      0.8125rem;
  color:          rgba(148, 97, 142, 0.7);
  letter-spacing: 0.04em;
  font-style:     normal;
}

/* ─── FINAL CTA ──────────────────────────────────────────────────── */
.cta-section {
  position:   relative;
  padding:    120px 24px;
  text-align: center;
  overflow:   hidden;
}

.cta-glow {
  position:      absolute;
  top:           50%;
  left:          50%;
  transform:     translate(-50%, -50%);
  width:         600px;
  height:        600px;
  border-radius: 50%;
  background:    radial-gradient(circle, rgba(148, 97, 142, 0.12) 0%, transparent 70%);
  pointer-events: none;
}

.cta-inner {
  position:       relative;
  z-index:        1;
  display:        flex;
  flex-direction: column;
  align-items:    center;
  gap:            20px;
  max-width:      680px;
  margin:         0 auto;
}

.cta-eyebrow {
  font-size:      0.8125rem;
  font-weight:    600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color:          #94618E;
  margin:         0;
}

.cta-title {
  font-size:      clamp(2rem, 4.5vw, 3.5rem);
  font-weight:    700;
  letter-spacing: -0.03em;
  line-height:    1.1;
  color:          #F5F5F7;
  margin:         0;
}

.cta-accent {
  background:             linear-gradient(135deg, #94618E 0%, #c49ac0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip:         text;
}

.cta-sub {
  font-size:   1rem;
  line-height: 1.6;
  color:       #86868B;
  margin:      0;
}

.cta-final-btn {
  display:       flex;
  align-items:   center;
  gap:           10px;
  background:    #94618E;
  color:         #fff;
  border:        none;
  border-radius: 14px;
  padding:       16px 36px;
  font-size:     1.0625rem;
  font-weight:   600;
  cursor:        pointer;
  font-family:   inherit;
  transition:    background 0.2s, transform 0.15s, box-shadow 0.2s;
  margin-top:    8px;
}

.cta-final-btn:hover {
  background:  #a3709e;
  box-shadow:  0 12px 40px rgba(148, 97, 142, 0.4);
  transform:   translateY(-2px);
}

.cta-final-btn:active { transform: scale(0.97); }

/* ─── FOOTER ─────────────────────────────────────────────────────── */
.landing-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding:    32px 24px;
}

.footer-inner {
  max-width:       1200px;
  margin:          0 auto;
  display:         flex;
  align-items:     center;
  justify-content: space-between;
  gap:             16px;
  flex-wrap:       wrap;
}

.footer-logo {
  display:     flex;
  align-items: center;
  gap:         8px;
  font-size:   0.9rem;
  font-weight: 500;
  color:       #F5F5F7;
}

.footer-logo-img {
  width:      28px;
  height:     28px;
  object-fit: contain;
}

.footer-copy {
  font-size: 0.8125rem;
  color:     #555;
  margin:    0;
}

.footer-links {
  display: flex;
  gap:     24px;
}

.footer-links a {
  color:           #555;
  text-decoration: none;
  font-size:       0.8125rem;
  transition:      color 0.2s;
  cursor:          pointer;
}

.footer-links a:hover { color: #86868B; }

.footer-footnote {
  display:    block;
  font-size:  0.7rem;
  color:      #333;
  margin-top: 4px;
}

/* ─── RESPONSIVE ─────────────────────────────────────────────────── */
@media (max-width: 768px) {
  .sub-br { display: block; }

  .bento-card:nth-child(1),
  .bento-card:nth-child(2),
  .bento-card:nth-child(3),
  .bento-card:nth-child(4),
  .bento-card:nth-child(5),
  .bento-card:nth-child(6) {
    grid-column: span 12;
    grid-row:    auto;
  }

  .steps-grid { flex-direction: column; }
  .step-connector { display: none; }

  .stats-inner  { flex-direction: column; gap: 32px; }
  .stat-divider { width: 80px; height: 1px; }

  .footer-inner { flex-direction: column; align-items: flex-start; gap: 20px; }
  .footer-links { flex-direction: column; gap: 12px; }
}

@media (max-width: 480px) {
  .btn-ghost-nav { display: none; }
  .hero { padding: 100px 16px 60px; }
  .hero-ctas { flex-direction: column; align-items: center; }
  .cta-primary, .cta-secondary { width: 100%; justify-content: center; }
}
</style>
