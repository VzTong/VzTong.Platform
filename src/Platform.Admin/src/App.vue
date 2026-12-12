<script setup lang="ts">
/**
 * Root app.
 *
 * Chỉ bọc RouterView + transition đổi route (login ↔ admin shell).
 * Logic auth / layout nằm ở router guard và AdminLayout.
 */
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <!-- key theo segment đầu → transition khi vào/ra layout, không flash mọi child -->
    <Transition name="route" mode="out-in">
      <component :is="Component" :key="route.matched[0]?.path ?? route.path" />
    </Transition>
  </RouterView>
</template>

<style>
/* Transition global — dùng token nếu đã load tokens.css */
.route-enter-active,
.route-leave-active {
  transition:
    opacity 280ms var(--ease-out, ease),
    transform 280ms var(--ease-out, ease);
}

.route-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.route-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .route-enter-active,
  .route-leave-active {
    transition: none;
  }
}
</style>