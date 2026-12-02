// Réception des demandes des formulaires audiovisuel et web dans Make.
// Ne jamais placer de clé secrète Stripe dans ce fichier public.
window.AMAZONIE_INTEGRATIONS = {
  makeWebhookUrls: {
    audiovisuel: "https://hook.eu1.make.com/8o64p8b23ws4gn15t7f4rns6a4g66cv8",
    web: "https://hook.eu1.make.com/wm5xpk10o1lhhwb3kdjzf1ceisdy1rpn",
  },
  stripePaymentLinks: {
    siteVitrine: "https://buy.stripe.com/test_9B6eVcelOe1k24i3Yq7ok01",
    siteDemandesSuivies: "https://buy.stripe.com/test_28EfZg7Xq6yS24ifH87ok02",
    sitesAutomatisesSuiviDepenses: "https://buy.stripe.com/test_aFa3cu91uaP8gZc52u7ok03",
    serviceMaintien: "https://buy.stripe.com/test_00w28q91ucXgdN0amO7ok04",
  },
};
