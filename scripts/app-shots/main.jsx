import '@app/index.css'
const name = new URLSearchParams(location.search).get('screen') || 'overview'
const mods = import.meta.glob('./screens/*.jsx')
const mod = await mods[`./screens/${name}.jsx`]()
await mod.setup?.()
const React = await import('react')
const { createRoot } = await import('react-dom/client')
createRoot(document.getElementById('root')).render(React.createElement(mod.default))
setTimeout(async () => {
  await mod.ready?.()
  window.__ready = true
}, mod.wait ?? 2500)
