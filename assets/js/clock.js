// Shows the time in Kurunegala and how far it is from the visitor's own clock.
(function () {
  var line = document.getElementById('clock');
  function show() {
    var now = new Date();
    var time = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Colombo', hour: 'numeric', minute: '2-digit' });
    var gap = (330 + now.getTimezoneOffset()) / 60; // hours Sri Lanka is ahead of the visitor
    var size = Math.abs(gap);
    var hours = String(size).replace('.25', '¼').replace('.5', '½').replace('.75', '¾').replace(/^0(?=.)/, '');
    var where = gap === 0
      ? 'the same time as where you are'
      : hours + (size <= 1 ? ' hour ' : ' hours ') + (gap > 0 ? 'ahead of' : 'behind') + ' you';
    line.textContent = 'It’s ' + time + ' here in Kurunegala, Sri Lanka, ' + where + '. I work with people in any time zone.';
  }
  show();
  setInterval(show, 15000);
})();
