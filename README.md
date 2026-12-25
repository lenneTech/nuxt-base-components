# nuxt-base-components

A collection of Vue components and composables for Nuxt projects. It is not a package: the
[lt CLI](https://github.com/lenneTech/cli) copies single files from the `main` branch into a project, where they can be
changed freely.

## Usage

In the app folder of a Nuxt project, for example one created from
[nuxt-base-starter](https://github.com/lenneTech/nuxt-base-starter):

```bash
lt components add          # choose from a list
lt components add Button   # add one component by name
```

The CLI also installs the npm packages and copies the further components and composables that `config.json` names for the
chosen entry.

## Structure

| Path | Content |
|---|---|
| `components/` | components that `lt components add` offers |
| `composables/` | composables that components need |
| `config.json` | per entry: npm packages, components and composables it needs |
| `dev-components/` | transition components that some components use |
| `assets/`, `public/`, `tailwind.config.js` | styles, colours and spacing the components were designed with |

Pages for sign-in, registration and password reset live in
[nuxt-base-starter](https://github.com/lenneTech/nuxt-base-starter) under `app/pages/auth/`, their logic in
[nuxt-extensions](https://github.com/lenneTech/nuxt-extensions) (`useLtAuth`).

## Development

The CLI reads `main` without a version, so every merge is live at once.

This repository contains no app of its own. To test a change, copy the changed files into a project created from
nuxt-base-starter and run `lint`, `format:check` and `typecheck` there. Give new npm packages in `config.json` a major
version (`@vueuse/core@14`).
