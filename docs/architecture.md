# 要件定義・詳細設計

作成日: 2026-12-05（日本時間）

## 対象と優先順位

個人利用のiPhoneブラウザ/PWA。横向きでは左に送信映像、右に素材確認。送信映像自体にはカメラとゲーム素材を分割合成する。縦向きは操作性を優先し送信映像を表示する。

初期版の必須機能は合成、素材入力、BGM、音声調整、設定、録画、標準WHIP送信。別アプリゲームの直接キャプチャ、常時バックグラウンド処理、RTMP直送信はWeb制約のためネイティブ/中継の拡張対象とする。画面に非対応状態を明示し、接続成功前に配信中と表示しない。

## 構造

- `core.js`: 設定のホワイトリスト/上限、構図座標、アスペクト比、HTTPS URL検証。
- `media.js`: Web Audio入力→Gain→Analyser→MediaStreamDestination、WHIPのSDP交換と終了処理。
- `app.js`: 入力のライフサイクル、Canvas合成、MediaRecorder、UI状態管理。
- `icons.js`: 操作用の軽量SVG。ブランドアイコンのみ画像生成PNG。
- `sw.js`: 同一オリジンのアプリ静的ファイルのみキャッシュ。配信URL/POST/他オリジンは対象外。

描画はrequestAnimationFrameで15/30fpsに制限。Canvasは設定解像度、素材プレビューは640×360。カメラは理想1280×720を要求する。素材入替時に古いMediaStreamを停止し、Blob URLを解放する。音声モニターは初期OFFでフィードバックを防止。

## 配信状態

STANDBY → CONNECTING（SDP/ICE）→ LIVE（PeerConnection connected）→ STANDBY。

HTTP拒否、ICE/接続タイムアウト、切断時は送信トラックを停止して再試行可能に戻す。WHIPのLocationが同一オリジンの場合はDELETEでセッションを終了。配信/録画中は設定を固定し、レイアウト・音量は操作可能。

## 音声・録画

3系統の音声を合成したトラックを配信・録画へクローンして供給。録画/配信の停止が元音声ミキサーを停止しない。録画は形式検出してMP4/WebMを選び、1秒単位のチャンクを蓄積。200MB/10分を上限とする。ファイルは端末メモリにあるため保存前にタブを閉じると消失する。

## データとアクセス

公開先はSitesの所有者限定。認証はホスティングが担う。アプリは素材・配信キーをサーバーに保存しない。localStorageは画質/音量/レイアウト/媒体種別のホワイトリストのみ。WHIP URLとトークンはタブのメモリ内だけに保持。入力されたキーをログやUI通知に出さない。配信開始時に初めてユーザー指定の配信先へ映像音声を送信。

## ネイティブ版拡張

iOS側はAppleの画面キャプチャAPI（対象OSで利用可能なScreenCaptureKit / ReplayKitをSDKで確認）でゲーム映像・アプリ音声・マイクを取得。ブロードキャスト拡張が必要なOSではそのライフサイクルとメモリ制限を設計する。VideoToolbox/AVFoundationで合成・符号化し、RTMPまたはWHIPトランスポートへ送る。iOSバックグラウンド音声モード、割込み、Bluetooth経路変更、発熱制御、権限画面が別途必要。Xcodeと実機による署名・検証が必要で、Webの完成とは分けて扱う。

## 参照した一次資料

- MDN: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia
- Cloudflare WHIP: https://developers.cloudflare.com/stream/examples/browser-based-webrtc/
- Apple: https://developer.apple.com/documentation/ScreenCaptureKit
- Apple ReplayKit security: https://support.apple.com/en-gb/guide/security/seca5fc039dd/web

上記資料を2026-12-05に確認。ブラウザ/API対応は実行時の機能検出を優先する。
