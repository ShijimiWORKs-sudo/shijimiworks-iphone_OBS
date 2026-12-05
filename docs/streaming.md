# 実配信の接続

## WHIPサービス

WHIP入力を提供するサービスで配信入力を作り、そのHTTPS URLを設定画面に入力します。サービスがBearer認証を要求する場合だけトークンを入力します。アプリの配信開始を押し、LIVEになった後、サービス側の視聴画面で映像・音声を確認します。

Cloudflare Streamの例: https://developers.cloudflare.com/stream/examples/browser-based-webrtc/

有料契約が必要な場合があります。本実装では契約作成や有料サービス利用を開始していません。

## YouTube / Twitch

WebアプリからRTMPへの直送信は実装していません。WHIP入力→中継→RTMPSという経路を用意します。MediaMTXなどの中継サーバーが候補です。中継先の配信キーは中継サーバー側で管理します。アプリには中継のWHIP URLを入力します。

MediaMTX公式資料:

- WHIP受信: https://mediamtx.org/docs/publish/webrtc-clients
- YouTube中継: https://mediamtx.org/docs/forward/youtube
- 再符号化: https://mediamtx.org/docs/features/re-encoding

中継には公開HTTPS、認証、CORS（アプリのオリジン）、UDP/ICE経路が必要です。YouTubeに合う映像/音声コーデックへ変換するためFFmpeg等での再符号化が必要になる場合があります。アプリの媒体選択だけでは中継を作成しません。

## iPhone実機の確認順序

1. 公開URLへ本人のChatGPTアカウントでアクセスし、Safariでホーム画面追加。
2. カメラとマイクを許可。横向きで2画面とワイプを確認。
3. 動画とBGMを読み込み、イヤホンで音声モニターを確認。
4. 10秒録画し、保存ファイルに映像・音声があることを確認。
5. WHIP配信URLを入力し、サービス側の視聴画面を別端末で確認。
6. まず720p/30fpsで10分動作させ、発熱・音ズレ・バッテリー・回線状態を確認。負荷が高ければ480p/15fpsへ変更。

端末をロックしたり別アプリへ切り替えると停止する可能性があります。別ゲームアプリのライブキャプチャが必須ならネイティブ版の実装が必要です。
