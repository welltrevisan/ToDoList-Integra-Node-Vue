<template>
  <div class="w-screen h-screen bg-slate-500 flex justify-center p-6">
    <div class="w-[500px] space-y-4">
      <h1 class="text-3xl text-slate-100 font-bold text-center">Tarefas</h1>
      <AddTask @adicionaTask="adicionaArray" />
      <Tasks :todos="this.todos" />
    </div>
  </div>
</template>

<script>
import AddTask from "./components/AddTask.vue";
import Tasks from "./components/Tasks.vue";

export default {
  name: "App",
  data() {
    return {
      todos: [
        // {
        //   id: 1,
        //   title: "delectus aut autem",
        //   completed: false,
        // },
        // {
        //   id: 2,
        //   title: "quis ut nam facilis et officia qui",
        //   completed: false,
        // },
        // {
        //   id: 3,
        //   title: "fugiat veniam minus",
        //   completed: false,
        // },
        // {
        //   id: 4,
        //   title: "sadas dsad as das",
        //   completed: true,
        // },
      ],
    };
  },
  mounted() {
    // Carrega tasks ao iniciar
    this.buscarTasks();
  },
  components: {
    AddTask,
    Tasks,
  },
  methods: {
    async buscarTasks() {
      try {
        const resp = await fetch("http://localhost:8081/");
        this.todos = await resp.json();
      } catch (erro) {
        console.error("Erro ao buscar tasks:", erro);
      }
    },
    async adicionaArray(title) {
      try {
        const response = await fetch("http://localhost:8081/cadastro", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            completed: false,
          }),
        });

        const resultado = await response.text();
        console.log("📩 Resposta do backend:", resultado);

        // Atualiza lista local após salvar no banco
        this.todos.push({
          title,
          completed: false,
        });
      } catch (erro) {
        console.error("❌ Erro ao cadastrar task:", erro);
      }
    },
  },
};
</script>
