import { InjectionToken } from "@angular/core";
import { IAppConfig } from "../interface/app-config";
import { environment } from "../../../environments/environment";

export const APP_DI_CONFIG: IAppConfig = environment.APP_DI_CONFIG;
export let APP_CONFIG = new InjectionToken ( 'app.config' );

  
