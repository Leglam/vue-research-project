import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
import helloWorld from "./plugins/helloWorld";

const app = createApp(App);
app.use(router);
app.use(helloWorld);
app.mount("#app");
