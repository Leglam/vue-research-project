import { render, type App } from "vue";
import HelloWorld from "../components/HelloWorld.vue";

export const useHelloWorld = (app: App) => {
  const show = (msg: string) => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    
    const cleanup = () => {
      render(null, container);
      container.remove();
    };

    const vnode: VNode = h(HelloWorld, {
      msg,
      onClose: () => {
        cleanup();
      },
    });

    vnode.appContext = app._context;
    render(vnode, container);
  };

  return { show };
};
