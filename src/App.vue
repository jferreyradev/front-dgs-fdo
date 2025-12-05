<script setup>
import QueryBox from './components/QueryBox.vue';

import { useSharedVar } from './composables/useSharedVar';
import { useApiFetch } from './composables/useSimpleFetch';

const {setVar, getVar} = useSharedVar();

setVar('urlApi', 'http://10.6.46.114:3011');
setVar('tokenApi', 'apiDG$prod');

const { data, error, loading, apiFetch } = useApiFetch();

</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>

  <div>
    <button @click="apiFetch(getVar('urlApi') + '/ping', { headers: { authorization: 'Bearer ' + getVar('tokenApi') } })">
      Fetch Data
    </button>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error: {{ error.message }}</div>
    <div v-else-if="data">
      <pre>{{ data }}</pre>
    </div>
  </div>

  <QueryBox />

</template>

<style scoped></style>
