import db from "./db.js";

const Tasks = db.define("tasks", {
  title: {
    type: db.Sequelize.STRING,
    allowNull: false,
  },
  completed: {
    type: db.Sequelize.BOOLEAN,
    allowNull: false,
  },
});

Tasks.sync({ force: false });

export default Tasks;
