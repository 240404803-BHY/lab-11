import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent, AppRegistry.registerComponent('main', () => App) çağrısını yapar.
// Bu sayede uygulama ister Expo Go üzerinden ister native bir build olarak çalıştırılsın,
// Çalışma ortamının doğru şekilde hazırlanması sağlanır.
registerRootComponent(App);
