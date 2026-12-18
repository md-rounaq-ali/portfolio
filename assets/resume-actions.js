document.addEventListener('DOMContentLoaded', function () {
    var printBtn = document.getElementById('resumePrintBtn');
    if (printBtn) {
        printBtn.addEventListener('click', function () {
            window.print();
        });
    }
});
