<script setup lang="ts">
/**
 * Layout portal sau khi đăng nhập.
 *
 * Cấu trúc:
 * - strip: vạch gradient cố định trên cùng
 * - side: brand, nav (Dashboard / Users / Roles), user + ngôn ngữ + logout
 * - main: ambient blob + grid + RouterView
 *
 * Motion (@/utils/motion — animejs v4):
 * - staggerIn nav lúc mount
 * - pageEnter main khi đổi route
 *
 * Logout: xóa token local → /login (refresh server có thể còn đến hết hạn).
 */
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useRouter, useRoute } from 'vue-router'
import { setLocale } from '@/i18n'
import { onMounted, ref, watch, nextTick } from 'vue'
import { pageEnter, staggerIn } from '@/utils/motion'

const { t, locale } = useI18n()
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
/** Vùng content — pageEnter gắn vào đây */
const mainRef = ref<HTMLElement | null>(null)

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}

function toggleLang() {
  setLocale(locale.value === 'vi' ? 'en' : 'vi')
}

onMounted(() => {
  // Nav bắt đầu opacity:0 trong CSS; staggerIn đưa về 1
  staggerIn('.side nav a')
  nextTick(() => pageEnter(mainRef.value))
})

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    pageEnter(mainRef.value)
  },
)
</script>

<template>
  <div class="shell">
    <div class="strip" aria-hidden="true" />

    <aside class="side">
      <div class="brand">
        <span class="brand-mark">P</span>
        <div>
          <div class="brand-title">{{ t('app.name') }}</div>
          <div class="brand-sub">{{ t('app.admin') }}</div>
        </div>
      </div>

      <nav>
        <RouterLink to="/" :class="{ active: route.name === 'dashboard' }">
          <span class="nav-dot" aria-hidden="true" />
          {{ t('nav.dashboard') }}
        </RouterLink>
        <RouterLink to="/users" :class="{ active: route.name === 'users' }">
          <span class="nav-dot" aria-hidden="true" />
          {{ t('nav.users') }}
        </RouterLink>
        <RouterLink to="/roles" :class="{ active: route.name === 'roles' }">
          <span class="nav-dot" aria-hidden="true" />
          {{ t('nav.roles') }}
        </RouterLink>
      </nav>

      <div class="side-foot">
        <div class="user-chip">
          <span class="user-av">{{ (auth.userName || '?')[0]?.toUpperCase() }}</span>
          <span class="user">{{ auth.userName }}</span>
        </div>
        <div class="foot-actions">
          <button type="button" class="linkish" @click="toggleLang">
            {{ locale === 'vi' ? 'EN' : 'VI' }}
          </button>
          <button type="button" class="linkish danger" @click="logout">
            {{ t('nav.signOut') }}
          </button>
        </div>
      </div>
    </aside>

    <main ref="mainRef" class="main">
      <!-- Trang trí nền — không chặn click -->
      <div class="ambient" aria-hidden="true">
        <span class="blob blob-a" />
        <span class="blob blob-b" />
      </div>
      <div class="main-inner">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ===== Shell ===== */
.shell {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
  background: var(--void);
}

.strip {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 30;
  background: linear-gradient(
    90deg,
    var(--cyan),
    var(--violet),
    var(--magenta),
    var(--cyan)
  );
  background-size: 200% 100%;
  animation: strip-flow 5s linear infinite;
  box-shadow: 0 0 16px rgba(0, 240, 255, 0.5);
}

/* ===== Sidebar ===== */
.side {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.35rem 0.9rem;
  background: linear-gradient(180deg, rgba(14, 22, 40, 0.98), rgba(8, 12, 22, 0.98));
  border-right: 1px solid var(--line);
  box-shadow: 8px 0 40px rgba(0, 0, 0, 0.35);
}

.brand {
  display: flex;
  gap: 0.8rem;
  align-items: center;
  padding: 0.35rem 0.45rem;
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--void);
  background: linear-gradient(135deg, var(--cyan), var(--violet));
  box-shadow: var(--glow);
}

.brand-title {
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-size: 0.78rem;
  color: var(--text);
}

.brand-sub {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  color: var(--mute);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-top: 0.15rem;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
}

/* opacity:0 để staggerIn; reduced-motion → 1 */
nav a {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--mute);
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius);
  border: 1px solid transparent;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0;
  transition:
    color var(--dur-fast) ease,
    background var(--dur-fast) ease,
    border-color var(--dur-fast) ease,
    box-shadow var(--dur-fast) ease;
}

.nav-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mute);
  opacity: 0.5;
  transition:
    background var(--dur-fast) ease,
    box-shadow var(--dur-fast) ease;
}

nav a:hover {
  color: var(--text);
  background: rgba(0, 240, 255, 0.06);
  border-color: rgba(0, 240, 255, 0.15);
}

nav a.active {
  color: var(--cyan);
  background: linear-gradient(90deg, rgba(0, 240, 255, 0.12), transparent);
  border-color: rgba(0, 240, 255, 0.35);
  box-shadow: inset 0 0 24px rgba(0, 240, 255, 0.06);
}

nav a.active .nav-dot {
  background: var(--cyan);
  opacity: 1;
  box-shadow: 0 0 10px var(--cyan);
  animation: pulse-glow 2s ease-in-out infinite;
}

.side-foot {
  border-top: 1px solid var(--line);
  padding-top: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem;
  border-radius: var(--radius);
  background: var(--panel-2);
  border: 1px solid rgba(0, 240, 255, 0.12);
}

.user-av {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--cyan);
  background: rgba(0, 240, 255, 0.12);
  border: 1px solid rgba(0, 240, 255, 0.3);
}

.user {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text);
}

.foot-actions {
  display: flex;
  gap: 0.75rem;
}

.linkish {
  background: none;
  border: none;
  color: var(--mute);
  cursor: pointer;
  padding: 0;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.linkish:hover {
  color: var(--cyan);
}

.linkish.danger:hover {
  color: var(--danger);
}

/* ===== Main ===== */
.main {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(1200px 600px at 10% -10%, rgba(139, 92, 255, 0.12), transparent),
    radial-gradient(900px 500px at 100% 0%, rgba(0, 240, 255, 0.1), transparent),
    var(--void-2);
}

.ambient {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.4;
}

.blob-a {
  width: 340px;
  height: 340px;
  background: rgba(0, 240, 255, 0.22);
  top: -80px;
  right: 10%;
  animation: float-a 14s ease-in-out infinite alternate;
}

.blob-b {
  width: 280px;
  height: 280px;
  background: rgba(255, 61, 154, 0.14);
  bottom: 5%;
  left: 8%;
  animation: float-b 16s ease-in-out infinite alternate;
}

.main-inner {
  position: relative;
  z-index: 1;
  padding: 1.85rem 2.1rem 2.75rem;
  min-height: 100vh;
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 56px 56px;
}

@media (prefers-reduced-motion: reduce) {
  .strip,
  .blob-a,
  .blob-b,
  nav a.active .nav-dot {
    animation: none;
  }

  nav a {
    opacity: 1;
  }
}
</style>