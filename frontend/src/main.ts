<<<<<<< HEAD
=======
import 'zone.js';
>>>>>>> c1c957fbcd77a23197e7171809a7c3b7b77c6d97
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
