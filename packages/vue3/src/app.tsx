import { defineComponent } from "vue";

export const App = defineComponent({
  setup: () => {
    return () => (
      <div>
        <h1>Demo</h1>
        <p>This is a demo app written in Vue 3</p>
      </div>
    )
  }
})