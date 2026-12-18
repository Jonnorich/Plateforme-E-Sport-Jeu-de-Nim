// point d'entrée pour importer Bootstrap et le lancement de l'application
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import './ui/bootstrap-ui';
import './../css/variables.css';
import './../css/base.css';
import './../css/components.css';

//point d'entrée pour importer les batonnet depuis le fichier fond.js
import './ui/fond.js';
import { initFond } from './ui/fond.js';
initFond(document.getElementById('fond'));