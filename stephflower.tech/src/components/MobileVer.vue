
<template>

	<TaskBar 
	  class="bottom-sticky"
	  prevent-events
      :taskBarWindows="[]"
      :showWindows="{}"
      :showMinesweeper="false"
      @toggle="() => {}"
      @minesweeper="() => {}"
      @toggleMinesweeper="() => {}" />

    <div class="windows-stack">
        <Window 
			class="window-1"
			:title="'About Me'"
			:minw="width - 20"
            :draggable="false">
			<div class="intro">
           		<div class="intro-item"><img src="/pc.png" class="me" /></div>
				<div class="intro-text">
					Steph Flower
				</div>
				<div class="intro-text">
					 Senior UI Engineer at <a href="https://antare.com/">Antare</a> - BSc Computer Science and Mathematics
				</div>
				<div class="intro-text">
					I ❤︎⁠ programming
				</div>
				<div class="intro-text">
					<a href="https://www.linkedin.com/in/stephanie-flower/">LinkedIn</a> - <a href="https://github.com/stephanie-flower">GitHub</a>
				</div>
				<div class="intro-subtitle">
					this website is a lot cooler on desktop, I promise
				</div>
			</div>
        </Window>
    </div>

</template>

<script setup lang="ts">
import { useWindowSize } from '@vueuse/core';
import TaskBar from './TaskBar.vue';
import Window from './Window.vue';

const { width } = useWindowSize();

</script>

<style scoped>

a {
	color: darkblue;
}

.intro {
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}


.intro-item {
    width: 100%;
    display: flex;
    justify-content: center;
}

.me {
    max-width: 40%;
    width: 100%;
    height: auto;
    display: block;
}

.intro-text {
	font-size: 0.8rem;
	margin: 12px;
}

.windows-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    overflow-x: hidden;
}

.window-1 {
	margin: 20vh 10px;
}

.bottom-sticky {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 2000;
	width: 100%;
}

</style>
