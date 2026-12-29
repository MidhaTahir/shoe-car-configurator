# 3D Shoe and Car Configurator

[![Tests](https://github.com/MidhaTahir/shoe-car-configurator/actions/workflows/test.yml/badge.svg)](https://github.com/MidhaTahir/shoe-car-configurator/actions/workflows/test.yml)

Two product configurators in the browser: click any part of a 3D shoe (laces, sole, mesh, stripes...) and recolour it,
or change the paint of a Lamborghini, with the model updating live.

**Live demo:** https://color-configurator.surge.sh/

## How it works

- The 3D scenes are rendered with [Three.js](https://threejs.org/) through
  [react-three-fiber](https://docs.pmnd.rs/react-three-fiber), with orbit controls and lighting from
  [drei](https://github.com/pmndrs/drei). The shoe is a Draco-compressed glTF model.
- Colours live in a small [valtio](https://github.com/pmndrs/valtio) store: clicking a mesh selects its material,
  and the [react-colorful](https://github.com/omgovich/react-colorful) picker writes the new colour back to the store,
  which re-renders only the meshes that changed.
- The shoe floats with a gentle animation driven by the frame clock (`useFrame`).

## Run it

```
npm ci
npm start                          # http://localhost:3000
npm test                           # colour picker tests
npm run build
```

GitHub Actions runs the tests and a production build on every push and pull request.
