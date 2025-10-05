<template>
  <!-- {{ this.todos }} -->
  <ul class="space-y-4 p-6 bg-slate-200 rounded-md shadow">
    <li v-for="todo in this.todos" class="flex gap-2">
      <button
        class="bg-slate-400 text-left w-full flex items-center gap-2 text-white p-2 rounded-md"
      >
        {{ todo.title }}
      </button>
      <!-- <button class="bg-slate-400 text-white p-2 rounded-md">Detalhes</button>
      <button class="bg-slate-400 text-white p-2 rounded-md">Excluir</button> -->
    </li>
  </ul>
</template>

<script>
export default {
  props: ["todos"],
  methods: {},
};
</script>
