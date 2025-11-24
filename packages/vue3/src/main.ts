import { createApp, ref } from 'vue'
import { injectQiankun } from '@demo/farm-plugin-qiankun-protocol'
import { App } from './app'


const appRef = ref()
const render = (props: unknown): void => {
  const app = createApp(App)

  app.mount((props as { container: HTMLElement }).container)

  appRef.value = app
}


export async function bootstrap (): Promise<void> {}

export async function mount (props: unknown): Promise<void> {
  render(props)
}

export async function unmount (): Promise<void> {
  appRef.value?.unmount()
  appRef.value = null
}

export async function update (props: unknown): Promise<void> {
  console.log('update', props)
}

injectQiankun({
  bootstrap,
  mount,
  unmount,
  update
})
