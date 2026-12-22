<template>

  <div v-if="!isMobile">

    <div class="desktopIcons">

      <DesktopIcon v-for="icon in applications"
        :key="icon.title"
        @open="applicationOpenFn(icon.id)" 
        :image="icon.image" 
        :title="icon.title" 
      />

    </div>

    <component v-for="app in applications"
      :is="app.resizable ? ResizableWindow : Window"
      class="app"
      :style="{ zIndex: zIndexOf(app.id) }"
      :data-window="app.id"
      :key="app.id"
      @close="applicationCloseFn(app.id)"
      @hide="applicationCloseFn(app.id, true)" 
      v-show="windows[app.id].value"
      :title="app.title"
      :minw="app.minw"
      :minh="app.minh"
      :inith="app.inith"
      :initx="app.initx"
      @on-focus="bringToFront(app.id)">
      <component :is="app.cont" />
    </component>

    <Window
     v-if="startMenuApps.minesweeper.value"
     class="app"
     :style="{ zIndex: zIndexOf('minesweeper') }"
     data-window="minesweeper"
     :title="'Minesweeper'" 
     @close="closeMinesweeper"
     @on-focus="bringToFront('minesweeper')"
     :minw="310">
      <Minesweeper />   
    </Window>

    <BonziBuddy v-if="bonziBuddy" />

    <TaskBar 
      :taskBarWindows="applications"
      :showWindows="taskbars"
      :showMinesweeper="taskbarStartMenuApps['minesweeper'].value"
      @toggle="toggleVisibleAppFn($event)"
      @minesweeper="openMinesweeper"
      @toggleMinesweeper="toggleWindow('minesweeper', startMenuApps['minesweeper'])" />

  </div>

  <div class="fullscreen" v-else>
    <MobileVer />
  </div>

</template>

<script setup lang="ts">
import Window from './components/Window.vue';
import ResizableWindow from './components/ResizableWindow.vue';
import TaskBar from './components/TaskBar.vue';
import DesktopIcon from './components/DesktopIcon.vue';
import About from './components/sections/About.vue';
import Contact from './components/sections/Contact.vue';
import Projects from './components/sections/Projects.vue';
import { ref, type Component, type Ref, computed } from 'vue';
import { useEventListener, useWindowSize } from '@vueuse/core';
import BonziBuddy from './components/sections/BonziBuddy.vue';
import MobileVer from './components/MobileVer.vue';
import Minesweeper from './components/apps/Minesweeper.vue';
import DeviceManager from './components/apps/deviceManager/DeviceManager.vue';
import Friends from './components/apps/friends/Friends.vue';

  export type WindowType = {
    id:    string;
    image: string;
    title: string;
    minw:  number;
    minh?: number;
    inith?: number;
    initx?: number;
    cont:  Component;
    resizable?: boolean;
  }

  const windowOrder: Ref<string[]> = ref([]);

  const removeFromOrder = (id: string) => {
    windowOrder.value = windowOrder.value.filter((other) => other !== id);
  };

  const bringToFront = (id: string) => {
    removeFromOrder(id);
    windowOrder.value.push(id);
  };

  const zIndexOf = (id: string) => 1001 + windowOrder.value.indexOf(id);

  const toggleWindow = (id: string, visible: Ref<boolean>) => {
    const isOnTop = windowOrder.value[windowOrder.value.length - 1] === id;
    if (visible.value && isOnTop) {
      visible.value = false;
      removeFromOrder(id);
    } else {
      visible.value = true;
      bringToFront(id);
    }
  };

  useEventListener(window, 'blur', () => {
    const frame = document.activeElement;
    if (frame instanceof HTMLIFrameElement) {
      const id = frame.closest<HTMLElement>('[data-window]')?.dataset.window;
      if (id) {
        bringToFront(id);
      }
    }
  });

  const applicationOpenFn = (id: string) => {
    windows[id].value = true;
    taskbars[id].value = true;
    bringToFront(id);
  };

  const applicationCloseFn = (id: string, minimise?: boolean) => {
    windows[id].value = false;
    removeFromOrder(id);
    if (!minimise) {
      taskbars[id].value = false;
    }
  };

  const toggleVisibleAppFn = (id: string) => {
    toggleWindow(id, windows[id]);
  };

  const applications: WindowType[] = [
    {
      id :    "about",
      image : "/desktopIcons/about.png",
      title : "About",
      minw :  600,
      cont :  About,
    },
    {
      id :    "contact",
      image : "/desktopIcons/contact.png",
      title : "Contact",
      minw :  800,
      cont :  Contact,
    },
    {
      id :    "project",
      image : "/desktopIcons/projects.png",
      title : "Projects",
      minw :  600,
      cont :  Projects,
    },
    {
      id:     "skills",
      image : "/desktopIcons/skills.png",
      title : "Skills",
      minw :  320,
      minh :  320,
      inith : 520,
      initx : 150,
      cont :  DeviceManager,
      resizable : true,
    },
    {
      id:     "friends",
      image : "/desktopIcons/friends.png",
      title : "Friends",
      minw :  220,
      minh :  340,
      inith : 560,
      cont :  Friends,
      resizable : true,
    }
  ];

  const windowToShowRef = (windows: WindowType[]) => {
    const keys = windows.map((app: WindowType) => app.id);
    return keys.reduce<Record<string, Ref<boolean>>>((result, key) => {
      result[key] = ref(false);
      return result;
    }, {});
  }

  const windows = windowToShowRef(applications);
  const taskbars = windowToShowRef(applications);
  const startMenuApps: Record<string, Ref<boolean>> = {
    'minesweeper' : ref(false),
  };
  const taskbarStartMenuApps: Record<string, Ref<boolean>> = {
    'minesweeper' : ref(false),
  };

  const openMinesweeper = () => {
    startMenuApps['minesweeper'].value = true;
    taskbarStartMenuApps['minesweeper'].value = true;
    bringToFront('minesweeper');
  };

  const closeMinesweeper = () => {
    startMenuApps['minesweeper'].value = false;
    taskbarStartMenuApps['minesweeper'].value = false;
    removeFromOrder('minesweeper');
  };

  const bonziBuddy: boolean = false;

  const { width } = useWindowSize();

  const isMobile = computed(() => width.value < 600);
</script>

<style scoped>
  .desktopIcons {
    color: white;
    position: absolute;
    display: grid;
    top: 0;
    left: 0;
  }

  .fullscreen {
    width: 100%;
    height: 100%;
  }

  .app {
    position: absolute;
  }

</style>
