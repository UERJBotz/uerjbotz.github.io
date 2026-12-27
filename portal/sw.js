// So notificacoes. Sem guardar paginas: o portal continua sempre vindo da internet, na versao nova.
self.addEventListener('push', (e) => {
  const aviso = e.data?.json() ?? {}
  e.waitUntil(
    self.registration.showNotification(aviso.titulo || 'Portal UERJBOTZ', {
      body: aviso.texto,
      icon: 'app-uerjbotz-192.png',
      data: { endereco: aviso.endereco || './#/' },
    }),
  )
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const destino = new URL(e.notification.data.endereco, self.registration.scope).href
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then((janelas) => {
      const aberta = janelas.find((j) => j.url.startsWith(self.registration.scope))
      return aberta ? aberta.focus().then((j) => j.navigate(destino)) : clients.openWindow(destino)
    }),
  )
})
