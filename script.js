// ローカルストレージのキー
const STORAGE_KEY = 'kakeibo-checklist-progress';

// ページ読み込み時の処理
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateProgress();
    
    // チェックボックスのイベントリスナー
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            saveProgress();
            updateProgress();
            
            // チェック時の振動フィードバック（対応デバイスのみ）
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        });
    });
    
    // リセットボタンのイベントリスナー
    const resetButton = document.getElementById('resetButton');
    resetButton.addEventListener('click', resetProgress);
});

// 進捗状況を保存
function saveProgress() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const progress = [];
    
    checkboxes.forEach((checkbox, index) => {
        progress.push(checkbox.checked);
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// 進捗状況を読み込み
function loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    
    const progress = JSON.parse(saved);
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    
    checkboxes.forEach((checkbox, index) => {
        if (progress[index] !== undefined) {
            checkbox.checked = progress[index];
        }
    });
}

// 進捗率を更新
function updateProgress() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const total = checkboxes.length;
    let checked = 0;
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) checked++;
    });
    
    const percentage = Math.round((checked / total) * 100);
    
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = percentage + '%';
    progressText.textContent = percentage + '%';
}

// すべてリセット
function resetProgress() {
    if (!confirm('すべてのチェックをリセットしますか？')) {
        return;
    }
    
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    localStorage.removeItem(STORAGE_KEY);
    updateProgress();
    
    // リセット完了の振動フィードバック
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}