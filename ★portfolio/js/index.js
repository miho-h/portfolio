
// ハンバーガーボタンの作成
jQuery("#js-button-drawer").on("click", function(){
    //×ボタンへ切り替え
    jQuery(this).toggleClass("is-checked");
    //ドロワーメニューをスライド表示
    jQuery("#js-drawer").slideToggle();
    //スクロールを無効化
    jQuery("body").toggleClass("is-fixed");
});