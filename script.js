'use strict';

// HTMLの要素（部品）を取得する
const btn = document.getElementById('btn');
const message = document.getElementById('message');
const body = document.body; // 画面全体の色を変えるためにbodyも取得

// ボタンがクリックされた時の動き
btn.addEventListener('click', () => {
    
    // bodyタグに 'dark-mode' というクラスを付けたり消したりする（スイッチのような機能）
    body.classList.toggle('dark-mode');

    // 今、ダークモードになっているかどうかでメッセージを変える
    if (body.classList.contains('dark-mode')) {
        // ダークモードの時
        message.innerText = 'ダークモードになりました！';
        btn.innerText = '元に戻す'; // ボタンの文字も変更
    } else {
        // 普通のモード（ライトモード）の時
        message.innerText = '元に戻りました。';
        btn.innerText = 'クリックして体験';
    }
});