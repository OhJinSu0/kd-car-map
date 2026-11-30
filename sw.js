// 설치용 최소 서비스 워커. 아무것도 저장해 두지 않고 항상 인터넷에서 새로 받음(옛 화면이 남지 않게).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  // 껍데기 페이지만 다룸. 구글 화면 요청은 건드리지 않음.
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;padding:40px 20px;text-align:center;background:#eceee9">인터넷에 연결되지 않았어요.<br>연결을 확인한 뒤 다시 열어 주세요.</body>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
