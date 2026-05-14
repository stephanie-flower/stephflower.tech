<script setup lang="ts">
import "98.css";
import { reactive, ref } from "vue";
import StartMenu from "./StartMenu.vue";
import TaskBarWindow from "./TaskBarWindow.vue";
import Sep from "./Sep.vue";
import type { WindowType } from "@/App.vue";
import type { Ref } from 'vue';

  const props = defineProps<{
    taskBarWindows: WindowType[],
    showWindows: Record<string, Ref<boolean>>,
    showMinesweeper: boolean,
	preventEvents?: boolean,
  }>();

  const emit = defineEmits(['minesweeper', 'toggle', 'toggleMinesweeper']);

  const date = reactive({time: new Date().toTimeString().slice(0, 5)});
  var showStartMenu = ref(false);

  window.setInterval(() => {
    date.time = new Date().toTimeString().slice(0, 5);
  }, 1000);

  const toggleStartMenu = () => {
    showStartMenu.value = !showStartMenu.value;
  }

  const openMinesweeper = () => {
    emit('minesweeper');
    toggleStartMenu();
  }

</script>

<template>
    <StartMenu v-show="showStartMenu" @minesweeper="openMinesweeper" />
    <div class="taskbar" :class="{ disabled: props.preventEvents }">

        <button :disabled="props.preventEvents" @click="toggleStartMenu">
            <img src="/start.png" />
            <b> Start </b> 
        </button>

        <Sep />
        
        <div class="windows">
            <TaskBarWindow 
				v-for="item in props.taskBarWindows"
                v-show="props.showWindows[item.id].value"
				:key="item.id"
                :img="item.image"
                :title="item.title"
                @click="$emit('toggle', item.id)"/>
            <TaskBarWindow
                v-show="showMinesweeper"
                img="/minesweeper/mine.png"
                title="Minesweeper"
                @click="$emit('toggleMinesweeper')"
            />
        </div>
        
        <div class="time">
            {{date.time}}
        </div>
    </div>
</template>

<style>
    .taskbar {
        background-color: var(--window-grey);
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        width: 100%;
        height: 32px;
        display: flex;
        flex-direction: row;
        align-items: center;
        box-shadow: inset -2px -2px #0a0a0a,inset 2px 2px #dfdfdf,inset -2px -2px grey,inset 2px 2px #fff;
        z-index: 2000;
    }

    .taskbar button img {
        height: 20px;
        margin-right: 5px;
    }

    .taskbar.disabled {
        pointer-events: none;
    }

    .taskbar button {
        height: 28px;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        margin: 2px;
    }

    .taskbar b {
        font-size: 16px;
    }
    
    .time {
        font-size: 14px;
        margin-left: auto;
        margin-right: 4px;
        margin-top: 4px;
        margin-bottom: 4px;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-items: center;
        padding: 4px;
        box-shadow: inset -2px -2px #dfdfdf,inset 2px 2px #808080,inset -2px -2px grey,inset 2px 2px #fff;
    }

    .start img {
        width: 20px;
        height: 20px;
        padding: 5px;
    }

    .start b {
        padding: 5px;
    }

    .windows {
        display: flex;
        flex-direction: row;
    }
</style>