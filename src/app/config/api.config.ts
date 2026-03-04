import { environment } from '../../environments/environment';

export const APP_CONFIG = {
    api: environment.API_URL,
    asset: environment.ASSET_URL,
    production: environment.production
};