// Configure em .env.local ou aqui antes de publicar.
// São dados de contato públicos, nunca inclua senhas ou chaves privadas.
export const settings = {
  whatsapp: (import.meta.env.VITE_WHATSAPP || '').replace(/\D/g, ''),
  email: (import.meta.env.VITE_EMAIL || '').trim(),
};
export const whatsappReady = /^55\d{10,11}$/.test(settings.whatsapp);
export const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email);
export const whatsappUrl = (message: string) =>
  whatsappReady ? 'https://wa.me/' + settings.whatsapp + '?text=' + encodeURIComponent(message) : '';
export const emailUrl = (message: string) =>
  emailReady ? 'mailto:' + settings.email + '?subject=' + encodeURIComponent('Contato comercial — SSI') + '&body=' + encodeURIComponent(message) : '';
