// 2077年仕様：サイバーパンク・スクリプト
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. タイピングエフェクト
    // ページ内の特定のテキストを、ハッカーが打ち込んでいるように見せるぜ
    const typeElements = document.querySelectorAll('h2, h3, p');
    
    typeElements.forEach(el => {
        const originalText = el.innerText;
        el.innerText = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < originalText.length) {
                el.innerText += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, Math.random() * 50 + 20); // ランダムな速度でリアルに
            }
        };
        typeWriter();
    });

    // 2. グリッチ・オーバードライブ
    // 時々画面がバグる（一瞬だけ色が変わる）演出だ
    setInterval(() => {
        if (Math.random() > 0.95) {
            document.body.style.filter = 'invert(1) hue-rotate(90deg)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 50);
        }
    }, 1000);

    // 3. ログ出力（コンソールを覗いた奴へのメッセージ）
    console.log("%c [SYSTEM]: AAA-ACCESS GRANTED.", "color: #00f3ff; font-weight: bold; font-size: 20px;");
    console.log("%c [STATUS]: パシり領域展開中...", "color: #ff00ff;");
});