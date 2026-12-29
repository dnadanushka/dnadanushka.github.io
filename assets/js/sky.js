// Runs in <head> so the hero sky is right before the first paint.
// Preview another time of day with ?sky=dawn, day, dusk or night.
(function () {
  var skies = ['dawn', 'day', 'dusk', 'night'];
  var asked = new URLSearchParams(location.search).get('sky');
  // Sri Lanka is UTC+5:30 all year, with no daylight saving.
  var hour = new Date(Date.now() + 5.5 * 3600e3).getUTCHours();
  var sky = hour < 5 || hour >= 19 ? 'night' : hour < 8 ? 'dawn' : hour < 17 ? 'day' : 'dusk';
  document.documentElement.dataset.sky = skies.includes(asked) ? asked : sky;
})();
