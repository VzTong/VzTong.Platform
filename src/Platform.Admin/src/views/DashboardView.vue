<script setup lang="ts">
/**
 * Dashboard MVP.
 *
 * - GET /api/identity/users?MaxResultCount=1 → chỉ lấy totalCount
 * - Hero + 3 stat card (Users / Portal / Stack)
 * - CTA sang /users
 * - Enter animation: animejs v4 (animate + stagger)
 *
 * Lỗi mạng/403: hiện i18n, không crash.
 */
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import http from '@/api/http'
import { animate, stagger } from 'animejs'

const { t } = useI18n()
const router = useRouter()
const totalUsers = ref<number | null>(null)
const error = ref('')

onMounted(async () => {
  try {
    const { data } = await http.get('/api/identity/users', {
      params: { MaxResultCount: 1 },
    })
    totalUsers.value = data.totalCount ?? data.items?.length ?? 0
  } catch {
    error.value = t('dashboard.loadError')
    totalUsers.value = null
  }

  // Tôn trọng reduced-motion
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduce) {
    animate('.dash-hero, .stat', {
      opacity: [0, 1],
      translateY: [14, 0],
      delay: stagger(90),
      duration: 480,
      ease: 'outCubic',
    })
  }
})
</script>

<template>
  <div class="dash">
    <section class="dash-hero">
      <div>
        <p class="eyebrow">Control plane</p>
        <h1>{{ t('dashboard.title') }}</h1>
        <p class="lede">{{ t('dashboard.subtitle') }}</p>
      </div>
      <button type="button" class="hero-cta" @click="router.push('/users')">
        {{ t('nav.users') }} →
      </button>
    </section>

    <p v-if="error" class="err">{{ error }}</p>

    <div class="stats">
      <article class="stat accent-cyan">
        <span class="label">{{ t('dashboard.users') }}</span>
        <span class="value">{{ totalUsers === null ? '—' : totalUsers }}</span>
        <span class="tag">Identity</span>
      </article>
      <article class="stat accent-mag">
        <span class="label">{{ t('dashboard.portal') }}</span>
        <span class="value sm">Admin</span>
        <span class="tag">Live</span>
      </article>
      <article class="stat accent-vio">
        <span class="label">Stack</span>
        <span class="value sm">ABP · Vue</span>
        <span class="tag">MVP</span>
      </article>
    </div>
  </div>
</template>

<style scoped>
/* Hero: dải gradient + CTA */
.dash-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding: 1.4rem 1.5rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: linear-gradient(
    135deg,
    rgba(0, 240, 255, 0.1),
    rgba(139, 92, 255, 0.08) 50%,
    rgba(255, 61, 154, 0.06)
  );
  box-shadow: var(--shadow-panel);
  opacity: 0; /* animate lúc mount */
}

.eyebrow {
  margin: 0 0 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cyan);
}

h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.65rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: linear-gradient(90deg, var(--text), var(--cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lede {
  margin: 0.45rem 0 0;
  color: var(--mute);
  max-width: 36rem;
  line-height: 1.5;
}

.hero-cta {
  border: 1px solid var(--cyan);
  background: rgba(0, 240, 255, 0.12);
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.7rem 1rem;
  border-radius: var(--radius);
  cursor: pointer;
  box-shadow: var(--glow);
}

.hero-cta:hover {
  background: rgba(0, 240, 255, 0.22);
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

/* Card số liệu — vạch màu bên trái theo accent-* */
.stat {
  position: relative;
  overflow: hidden;
  padding: 1.2rem 1.25rem 1.1rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--panel-solid);
  box-shadow: var(--shadow-panel);
  opacity: 0;
  min-height: 130px;
}

.stat::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
}

.accent-cyan::before {
  background: var(--cyan);
  box-shadow: 0 0 12px var(--cyan);
}

.accent-mag::before {
  background: var(--magenta);
  box-shadow: 0 0 12px var(--magenta);
}

.accent-vio::before {
  background: var(--violet);
  box-shadow: 0 0 12px var(--violet);
}

.label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mute);
  margin-bottom: 0.45rem;
}

.value {
  font-family: var(--font-display);
  font-size: 2.1rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.04em;
}

.value.sm {
  font-size: 1.15rem;
  color: var(--cyan);
}

.tag {
  position: absolute;
  top: 0.85rem;
  right: 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ok);
  border: 1px solid rgba(61, 255, 181, 0.35);
  padding: 0.15rem 0.4rem;
  border-radius: 999px;
  background: rgba(61, 255, 181, 0.08);
}

.err {
  color: var(--danger);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

@media (prefers-reduced-motion: reduce) {
  .dash-hero,
  .stat {
    opacity: 1;
  }
}
</style>