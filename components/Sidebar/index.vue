<<<<<<< HEAD
<template>
  <header class="site-header">
    <div class="site-header__inner">
      <NuxtLink to="/" class="site-brand" aria-label="Paul Nyamawi home">
        <span class="site-brand__mark">PN</span>
        <span class="site-brand__name">Paul Nyamawi</span>
      </NuxtLink>

      <nav class="site-nav__links" aria-label="Main navigation">
        <NuxtLink
          v-for="item in menu"
          :key="item.path"
          :to="item.path"
          active-class="is-active"
          :exact-active-class="item.path === '/' ? 'is-active' : ''"
        >
          {{ item.name }}
        </NuxtLink>
        <a class="site-nav__contact" href="mailto:paulnyamawi18@gmail.com">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <button
        class="site-nav__menu-button"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
        :aria-label="open ? 'Close navigation menu' : 'Open navigation menu'"
        @click="open = !open"
      >
        <component :is="open ? X : Menu" :size="21" />
      </button>
    </div>

    <Transition name="nav-panel">
      <nav
        v-if="open"
        id="mobile-navigation"
        class="site-nav__mobile"
        aria-label="Mobile navigation"
      >
        <NuxtLink
          v-for="item in menu"
          :key="item.path"
          :to="item.path"
          active-class="is-active"
          :exact-active-class="item.path === '/' ? 'is-active' : ''"
          @click="open = false"
        >
          {{ item.name }}
          <span aria-hidden="true">↗</span>
        </NuxtLink>
        <a href="mailto:paulnyamawi18@gmail.com" @click="open = false">
          Contact <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, watch } from "vue";
import { Menu, X } from "lucide-vue-next";

const route = useRoute();
const open = ref(false);
const menu = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Graphics", path: "/graphics" },
];

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(32, 35, 31, 0.08);
  background: rgba(246, 243, 237, 0.9);
  backdrop-filter: blur(18px);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(1200px, calc(100% - 3rem));
  min-height: 76px;
  margin: 0 auto;
}

.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  color: #20231f;
  text-decoration: none;
}

.site-brand__mark {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border-radius: 50%;
  background: #bf4a38;
  color: #fffdfa;
  font-family: Georgia, serif;
  font-size: 1.1rem;
  font-weight: 700;
}

.site-brand__name {
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.site-nav__links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.site-nav__links a,
.site-nav__mobile a {
  color: #716f67;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease;
}

.site-nav__links a:hover,
.site-nav__links a.is-active,
.site-nav__mobile a:hover,
.site-nav__mobile a.is-active {
  color: #bf4a38;
}

.site-nav__links .site-nav__contact {
  padding: 0.75rem 1rem;
  border: 1px solid #bf4a38;
  border-radius: 999px;
  color: #bf4a38;
}

.site-nav__contact span {
  padding-left: 0.25rem;
}

.site-nav__menu-button {
  display: none;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 1px solid #ded8ce;
  border-radius: 50%;
  background: transparent;
  color: #20231f;
}

.site-nav__mobile {
  display: none;
}

.nav-panel-enter-active,
.nav-panel-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.nav-panel-enter-from,
.nav-panel-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

@media (max-width: 700px) {
  .site-header__inner {
    width: calc(100% - 2rem);
    min-height: 66px;
  }

  .site-nav__links {
    display: none;
  }

  .site-nav__menu-button {
    display: grid;
  }

  .site-nav__mobile {
    display: grid;
    gap: 0;
    padding: 0.25rem 1rem 1rem;
    background: #f6f3ed;
  }

  .site-nav__mobile a {
    display: flex;
    justify-content: space-between;
    padding: 1rem 0.25rem;
    border-top: 1px solid #ded8ce;
  }
}
</style>
=======
<template>
  <div class="sticky top-0 z-50">
    <!-- Mobile Header -->
    <div
      class="flex md:hidden lg:hidden items-center justify-between px-4 py-3 bg-white/80 dark:bg-gradient-to-r dark:from-[#192030] dark:to-[#1a2a3a] border-b border-slate-200/80 dark:border-gray-700/30 shadow-lg backdrop-blur-sm"
    >
      <div class="flex items-center gap-2">
        <Icon name="mynaui:bubbles-solid" class="text-[#ff4b57] text-lg" />
        <p class="font-bold text-slate-800 dark:text-gray-200 text-sm">Paul</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="toggleTheme"
          class="p-2 rounded-full bg-slate-100 text-slate-700 hover:text-[#ff4b57] dark:bg-slate-800 dark:text-slate-200 transition-colors duration-300"
          :aria-label="
            colorMode.value === 'dark'
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          "
        >
          <Icon
            :name="
              colorMode.value === 'dark' ? 'line-md:sun' : 'line-md:moon-filled'
            "
            size="18"
          />
        </button>
        <button
          @click="openCloseSidebar"
          class="p-2 text-slate-700 dark:text-gray-300 hover:text-[#ff4b57] transition-colors duration-300"
          aria-label="Toggle menu"
        >
          <Icon
            :name="open ? 'material-symbols:close' : 'material-symbols:menu'"
            size="24"
          />
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
        @click="openCloseSidebar"
      />
    </Transition>

    <!-- Mobile Menu Panel -->
    <Transition
      enter-active-class="transition-transform duration-300"
      enter-from-class="-translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition-transform duration-300"
      leave-from-class="translate-x-0"
      leave-to-class="-translate-x-full"
    >
      <div
        v-if="open"
        class="fixed left-0 top-0 h-screen w-64 bg-white/95 dark:bg-gradient-to-b dark:from-[#192030] dark:to-[#0f1620] z-50 shadow-2xl flex flex-col overflow-y-auto border-r border-slate-200 dark:border-gray-700/30"
      >
        <div
          class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-gray-700/30"
        >
          <div class="flex items-center gap-2">
            <Icon name="mynaui:bubbles-solid" class="text-[#ff4b57] text-lg" />
            <span class="font-bold text-slate-800 dark:text-gray-200"
              >Paul</span
            >
          </div>
          <button
            @click="openCloseSidebar"
            class="p-1 text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <Icon name="material-symbols:close" size="20" />
          </button>
        </div>

        <nav class="flex-1 px-4 py-6 space-y-2">
          <NuxtLink
            v-for="item in menu"
            :key="item.name"
            :to="item.path"
            class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 dark:text-gray-300 hover:text-[#ff4b57] hover:bg-slate-100 dark:hover:bg-gray-800/50 transition-all duration-200 group"
            @click="openCloseSidebar"
          >
            <Icon
              :name="item.icon"
              size="20"
              class="group-hover:text-[#ff4b57]"
            />
            <span class="text-sm font-medium">{{ item.name }}</span>
          </NuxtLink>
        </nav>
      </div>
    </Transition>

    <!-- Desktop Navigation -->
    <div
      class="hidden md:flex lg:flex w-full bg-white/80 dark:bg-gradient-to-r dark:from-[#192030] dark:to-[#1a2a3a] border-b border-slate-200/80 dark:border-gray-700/30 backdrop-blur-sm"
    >
      <SidebarMenu />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const colorMode = useColorMode();
const open = ref(false);
const menu = [
  { name: "Home", path: "/", icon: "material-symbols:home-outline" },
  {
    name: "Projects",
    path: "/projects",
    icon: "material-symbols:folder-outline",
  },
];

const openCloseSidebar = () => {
  open.value = !open.value;
};

const toggleTheme = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};
</script>
>>>>>>> 8840aec (feat: enhance projects page layout and functionality)
