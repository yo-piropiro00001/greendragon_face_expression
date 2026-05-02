function updateFace(emotion) {
    const imgElement = document.getElementById('main-dragon');
    
    // 1. 全てのアニメーションクラスを一度リセット
    imgElement.classList.remove('anim-shake', 'anim-bounce', 'anim-breathe', 'anim-blush');

    // 2. 画像パスの更新
    imgElement.src = `images/${emotion}.png`;

    // 3. 感情に応じた動きの割り当て
    switch (emotion) {
        case 'anger':
            imgElement.classList.add('anim-shake');
            break;
        case 'surprise':
            imgElement.classList.add('anim-bounce');
            // 驚きは一瞬なので一定時間でクラスを外す設定も可能
            setTimeout(() => {
                imgElement.classList.remove('anim-bounce');
            }, 500);
            break;
        case 'sleepy':
            imgElement.classList.add('anim-breathe');
            break;
        case 'bashful':
            imgElement.classList.add('anim-blush');
            break;
        case 'joy':
            // 喜びの時はふわっと1回だけズーム
            imgElement.style.transform = 'scale(1.05)';
            setTimeout(() => imgElement.style.transform = 'scale(1)', 300);
            break;
    }
}