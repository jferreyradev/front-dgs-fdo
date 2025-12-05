<script setup>
import { ref } from "vue";
import { useSharedVar } from "@/composables/useSharedVar";
import { useApiFetch } from "@/composables/useSimpleFetch";

const { data, error, loading, apiFetch } = useApiFetch();
const { setVar, getVar } = useSharedVar();

setVar("urlApi", "http://10.6.46.114:3011");
setVar("tokenApi", "apiDG$prod");

const query = ref("");

function handleClick() {
  console.log("Running query:");
  console.log(query.value);
  apiFetch(getVar("urlApi") + "/query", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + getVar("tokenApi"),
    },
    body: JSON.stringify({ query: query.value }),
  });
}

function getColumns() {
  if (data.value.results && data.value.results.length > 0) {
    return Object.keys(data.value.results[0]);
  }
  return [];
}

function getRows() {
  if (data.value.results) {
    let rows = [];
    for (const row of data.value.results) {
      console.log("Row data:", row);
      rows.push(Object.values(row));
    }
    return rows;
  }

  return [];
}

</script>

<template>
  <textarea name="query" id="q1" cols="80" rows="15" v-model="query"></textarea>
  <div>
    <button @click="handleClick">Run Query</button>
  </div>

  <div v-if="loading">Loading...</div>
  <div v-if="error">Error: {{ error.message }}</div>
  <div v-if="data">
    <h3>Results:</h3>
    <table>
        <thead>
            <th v-for="col in getColumns()" :key="col">{{ col }}</th>
        </thead>
        <tbody>
            <tr v-for="(row, rowIndex) in getRows()" :key="rowIndex">
                <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
            </tr>
         </tbody>
    </table>
    </div>
</template>

<style>

table, th, td {
  border: 1px solid black;
  border-collapse: collapse;
  padding: 5px;
}

thead {
  background-color: #929292;
}

</style>
