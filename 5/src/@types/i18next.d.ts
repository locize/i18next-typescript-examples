import Resources from './resources';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: Resources;
    // the value type of the custom DATE_HUGE formatter (src/i18n.ts)
    interpolationFormatTypeMap: {
      DATE_HUGE: Date;
    };
  }
}
