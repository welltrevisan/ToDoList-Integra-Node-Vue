<template>
  <div class="space-y-4 p-6 bg-slate-200 rounded-md flex flex-col">
    <input type="text" v-model="texto" class="bg-white" />
    {{ this.texto }}
    <button @click="adicionaTask">Adicionar</button>
  </div>
</template>
<script>
export default {
  props: [],
  mounted() {},
  data() {
    return {
      texto: "",
    };
  },
  methods: {
    adicionaTask() {
      this.$emit("adicionaTask", this.texto);
      this.texto = "";
    },
  },
  computed: {},
};
</script>
