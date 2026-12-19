# Angular 5 to 16: Interview Notes

## Major Changes by Version

| Version | Interview talking points |
| --- | --- |
| Angular 5 | Focused on smaller, faster production builds and server-side rendering improvements. `HttpClient` was already available from Angular 4.3; Angular 5 continued its adoption. |
| Angular 6 | Introduced `ng update` and `ng add`, Angular Elements, and the RxJS 6 migration. CLI workspaces made multi-project repositories easier to manage. |
| Angular 7 | Improved CLI prompts and bundle-size budgets. Angular Material/CDK added virtual scrolling and drag-and-drop utilities. |
| Angular 8 | Added differential loading, web-worker support, and opt-in Ivy. Lazy routes moved toward dynamic `import()` syntax. |
| Angular 9 | Made Ivy the default compiler and renderer. `ngcc` provided compatibility for older View Engine libraries. |
| Angular 10 | Added an opt-in strict project setup and CommonJS dependency warnings. The release continued compiler, tooling, and browser-support cleanup. |
| Angular 11 | Improved build speed and HMR, stabilized component test harnesses, and offered webpack 5 as an experiment. |
| Angular 12 | Deprecated View Engine and IE11 support; webpack 5 became the default. Sass support and strict-mode tooling improved. |
| Angular 13 | Removed View Engine and IE11 support: libraries are Ivy-only. String-based lazy routes were removed in favor of dynamic imports. |
| Angular 14 | Introduced standalone components and typed reactive forms. Also added the `inject()` function and functional router guards. |
| Angular 15 | Made standalone APIs stable. Added functional HTTP interceptors, the directive composition API, and the `NgOptimizedImage` directive; Angular Material adopted MDC components. |
| Angular 16 | Introduced Signals and SSR hydration as developer previews, plus required inputs and `DestroyRef`/`takeUntilDestroyed` for lifecycle cleanup. |

## Key Concepts to Explain

- **Ivy:** Angular's compiler and rendering engine. It became the default in v9 and the only supported engine in v13.
- **Standalone APIs:** Components, directives, and pipes can declare their dependencies directly instead of requiring an NgModule. Preview in v14; stable in v15.
- **Signals:** A reactive state primitive introduced in v16 preview, designed for explicit state reads and fine-grained change tracking.
- **Typed forms:** Reactive forms became strongly typed in v14, improving compile-time safety for controls and form values.
- **Lazy loading:** Use `loadChildren: () => import('./feature/feature.module').then(m => m.FeatureModule)`; Angular 13 removed the old string form.

## Upgrade Talking Points

- Upgrade one major at a time with the matching Angular CLI and framework packages, then apply migrations and rebuild.
- Check third-party libraries for Angular/Ivy compatibility; an app can compile while an old library still fails at runtime.
- Review deprecations and breaking changes in each version's update guide, and run tests after every migration step.
