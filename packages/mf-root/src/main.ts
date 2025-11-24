// copy from qiankun-examples
import { initGlobalState, registerMicroApps, runAfterFirstMounted, setDefaultMountApp, start } from 'qiankun';

function render({ loading }: { loading: boolean }) {
  if (loading) {
    document.body.innerHTML = '<div id="subapp-viewport" style="width: 100%; height: 100%;">loading...</div>';
  }
}

render({ loading: true });

const loader = (loading: boolean) => render({ loading });

registerMicroApps(
  [
    {
      name: 'demo',
      entry: '//localhost:9000',
      container: '#subapp-viewport',
      loader,
      activeRule: '/demo',
    },
  ],
  {
    beforeLoad: [
      async (app) => {
        console.log('[LifeCycle] before load %c%s', 'color: green;', app.name);
      },
    ],
    beforeMount: [
      async (app) => {
        console.log('[LifeCycle] before mount %c%s', 'color: green;', app.name);
      },
    ],
    afterUnmount: [
      async (app) => {
        console.log('[LifeCycle] after unmount %c%s', 'color: green;', app.name);
      },
    ],
  },
);

const { onGlobalStateChange, setGlobalState } = initGlobalState({
  user: 'qiankun',
});

onGlobalStateChange((value, prev) => console.log('[onGlobalStateChange - master]:', value, prev));

setGlobalState({
  ignore: 'master',
  user: {
    name: 'master',
  },
});

/**
 * Step3 设置默认进入的子应用
 */
setDefaultMountApp('/demo');

/**
 * Step4 启动应用
 */
start({
  fetch: (resource, options = {}) => {
    const { headers = {} } = options;
    if ((headers instanceof Headers && headers.get('Accept') === '*/*') || (headers as Record<string, string>)['Accept'] === '*/*' || !(headers as Record<string, string>)['Accept']) {
      options.headers = new Headers(headers);
      options.headers.set('Accept', 'text/html, */*');
    }
    return fetch(resource, options);
  },
  prefetch: false
});

runAfterFirstMounted(() => {
  console.log('[MainApp] first app mounted');
});
