<script setup lang="ts">
import { useClipboard } from '@vueuse/core';
import type { Page } from './Contact.vue';

const emit = defineEmits<{
	'select': [page: Page],
}>();

const siteUrl = 'https://stephanie-flower.github.io';
const embedCode = `<a href="${siteUrl}/"><img src="${siteUrl}/button.png" alt="Stephiroth" width="88" height="31"></a>`;

const { copy, copied } = useClipboard({ source: embedCode, copiedDuring: 2000, legacy: true });

</script>

<template>

    <div class="page-content">
        <div class="title"> <img src="/text.gif" /> </div>
        <table>
            <tr>
                <th>
                    <img src="https://web.archive.org/web/20090829101745/http://geocities.com/viethouston2002/home_files/cat.gif" />
                </th>
            </tr>
            <tr>
                <td>
                    <a class="link" href="https://www.linkedin.com/in/stephanie-flower/" target="_blank" rel="noopener noreferrer">linkedin</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a class="link" href="https://github.com/stephanie-flower" target="_blank" rel="noopener noreferrer">github</a>
                </td>
            </tr>
			<tr>
                <td>
                    <a class="link" @click="$emit('select', 'pilk')">pilk</a>
                </td>
            </tr>
            <tr>
                <td>
                    <a href="https://amnexya.com" target="_blank" rel="noopener noreferrer">
                        <img
                            src="https://amnexya.com/static/img/88x31.gif"
                            alt="An 88x31 button, the word amnexya is written in the top right. To the top left there are red, yellow, and green boxes. Below, there are scrolling colourful lines." />
                    </a>
                    <a class="friend-button" href="https://sheep.nekoweb.org/" target="_blank" rel="noopener noreferrer">
                        <img src="https://sheep.nekoweb.org/assets/mybutton.gif" alt="Sheep" />
                    </a>
                </td>
            </tr>
            <tr>
                <td>
                    <img class="site-button" src="/button.png" alt="Stephiroth" />
                    <a class="link" href="#" @click.prevent="copy()">{{ copied ? 'copied!' : 'add to my site' }}</a>
                </td>
            </tr>
        </table>
    </div>

</template>

<style scoped>

.page-content {
    border: 2px solid;
    border-style: inset;
    background-image: url("https://web.archive.org/web/20091026110238/http://geocities.com/aznbutterfly3/bluestars2.gif");
    height: 500px;
    color: pink;
}

.title {
    width: 100%;
    display: flex;
    justify-content: center;
    flex-direction: row;
    margin-top: 20px;
}

.page-content a {
    color: lightblue;
}

table {
    font-family: "Comic Sans MS", "Comic Sans", cursive;
    font-size: 16px;
    background-color: transparent;
    width: 100%;
    text-align: center;
    height: 85%;
    text-decoration: underline;
}

.link {
	cursor: pointer;
}

.friend-button {
	margin-left: 8px;
}

.site-button {
	display: block;
	margin: 0 auto 4px;
	image-rendering: pixelated;
}

</style>