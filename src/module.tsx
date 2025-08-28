import { AppPlugin } from '@grafana/data';
// ... existing code ...
// Replace RootPage with the App router so plugin.json paths render the correct pages
import App from './components/App/App';

export const plugin = new AppPlugin<{}>().setRootPage(App);
// ... existing code ...
