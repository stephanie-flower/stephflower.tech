<template>

	<div class="window">
        <div class="title-bar no-user-select" :draggable="draggable">
            <div class="title-bar-text"> {{ props.title }} </div>
            <div class="title-bar-controls">
                <button aria-label="Minimize" @click="$emit('hide')"></button>
                <button aria-label="Maximize"></button>
                <button aria-label="Close" @click="$emit('close')"></button>
            </div>
        </div>
        <div class="window-body">
                <slot/>
        </div>
    </div>

</template>

<script setup lang="ts">
import "98.css";

const props = defineProps<{
	title:     string,
	minw:      number,
	draggable: boolean,
}>();

const emit = defineEmits<{
	'onFocus': [],
	'hide':    [],
	'close':   [],
}>();

</script>

<style scoped>

.no-user-select {
	user-select: none;
}

</style>