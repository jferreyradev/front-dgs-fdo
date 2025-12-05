import { ref } from 'vue';

const vars = ref(new Map());

export function useSharedVar() {

    function setVar(key, value) {
        vars.value.set(key, value);
    }
    function getVar(key) {
        return vars.value.get(key);
    }

    return { setVar, getVar };
}