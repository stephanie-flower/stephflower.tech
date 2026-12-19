<script setup lang="ts">
import type { Page } from './Contact.vue';

const emit = defineEmits<{
	'select': [page: Page],
}>();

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
                    <img src="https://cutekawaiiresources.wordpress.com/wp-content/uploads/2013/04/pom-pom-purin-1.gif" />
                    <img src="https://cutegif.neocities.org/pokemon/pika14.gif" />
                    <img src="https://web.archive.org/web/20090902193540/http://geocities.com/monique_homehk/Cartoon/anipurin.gif" />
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

</style>