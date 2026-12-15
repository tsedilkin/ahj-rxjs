import './css/style.css';
import App from './js/app';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app');
  const app = new App(root);
  app.init();
});
