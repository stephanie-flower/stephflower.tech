
<template>

    <div class="windows-stack">
        <Window 
            :draggable="false">
            this is the mobile version
        </Window>
    </div>


</template>

<script setup lang="ts">
import Window from './Window.vue';


</script>

<style scoped>

.windows-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    position: absolute;
}

</style>
