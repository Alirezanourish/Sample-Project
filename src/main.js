import {createApp} from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './stores/styles/style.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import router from '@/router.js'
import 'animate.css'
import 'persian-tools'
import {configure} from 'vee-validate';
import {localize} from '@vee-validate/i18n';
import fa from '@vee-validate/i18n/dist/locale/fa.json';
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura';
import VueSweetalert2 from 'vue-sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';


const app = createApp(App);

const pinia = createPinia()

app.use(router)
app.use(pinia)
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});

configure({
    generateMessage: localize({
        fa: {
            messages: {
                required: '{field} الزامی است',
                email: 'ایمیل وارد شده معتبر نیست',
            },
            names: {
                email: 'ایمیل',
            },
        },
    }),
});
localize('fa');

app.use(VueSweetalert2);
app.mount('#app')
