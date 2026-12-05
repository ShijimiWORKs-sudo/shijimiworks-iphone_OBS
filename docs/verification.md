# 検証記録

2026-12-05 日本時間。

- コアユニットテスト5件: 成功。
- ビルド: 成功。
- ブラウザテスト: 14成功 / 2スキップ。Chromiumプロジェクトはインストール済みChromeを使用。Playwright同梱ChromiumのWindows WebRTC終了処理でハングしたためChromeで再実行した。
- Chrome: BGMの実音声がメーターに届くこと、音量0で消音、実PeerConnectionのSDP交換と接続/切断、録画Blob生成、カメラ/マイク開始停止、画像読み込み、設定保存、秘密情報非保存、UIの横幅、配信失敗からの復帰を確認。
- Windows WebKit + iPhone 13プロファイル: 設定/レイアウト、画像入力、横幅、ダイアログ、録画/音声API非対応時の明示、配信失敗の復帰を確認。このWebKitにはAudioContextとMediaRecorderがなく、録画/BGMの成功を検証したものではない。
- WebKitの実WebRTC成功・カメラ/マイクテストはスキップ。iPhone実機の代替ではない。
- 1440px / 390px / 横向き844×390のスクリーンショットを生成して目視確認。横向きプレビューの余白と狭い幅のボタン折り返しを修正。
- 実機iPhone、実WHIP/YouTubeアカウントの外部配信: 未検証。

外部配信の成功テストは、WHIPのHTTP交換をテスト内のローカル受信PeerConnectionへ接続する方式。外部サービスへの送信・YouTube中継の保証にはならない。
