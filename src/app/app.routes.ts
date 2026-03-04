
import { Routes } from '@angular/router';
export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/home/home').then(m => m.Home)
    },
    {
        path: 'features',
        loadComponent: () =>
            import('./pages/features/features').then(m => m.Features)
    },
    {
        path: 'pricing',
        loadComponent: () =>
            import('./pages/pricing/pricing').then(m => m.Pricing)
    },
    {
        path: 'terms_and_conditions',
        loadComponent: () =>
            import('./pages/terms-conditions/terms-conditions').then(m => m.TermsConditions)
    },
    {
        path: 'privacy_policy',
        loadComponent: () =>
            import('./pages/privacy-policy/privacy-policy').then(m => m.PrivacyPolicy)
    },
    {
        path: 'request-demo',
        loadComponent: () =>
            import('./pages/request-demo/request-demo').then(m => m.RequestDemo)
    }
];