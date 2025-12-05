<script setup>

import { ref } from 'vue';

const columns = ref([]);
const rows = ref([]);

const props = defineProps(['data']);

console.log('DataTable received data:', props.data);

console.log('Processing data for table...');
console.log(props.data);

if (props.data && props.data && props.data.length > 0) {
    // Assuming results is an array of objects
    rows.value = props.data;

    // Extract columns from the keys of the first object
    columns.value = Object.keys(props.data[0]);

    for (const row of props.data) {
        console.log('Row data:', row);
    }

    
} else {
    console.warn('No results found in data to display in table.');
}

</script>

<template>

    <div>{{ props.data.results[0] }}</div>

</template>