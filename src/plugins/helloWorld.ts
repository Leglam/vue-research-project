import type { App } from "vue";
import { useHelloWorld } from "../composable/useHelloWorld";

export default {
  install(app: App) {
    const helloWorld = useHelloWorld(app);

    app.provide("$helloWorld", helloWorld);
  },
};
