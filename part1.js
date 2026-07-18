window.onload = function() {
    // Lấy tất cả các phần tử figure hoặc img tùy thuộc vào thiết kế của bạn
    const figures = document.querySelectorAll('figure');
    
    // Duyệt qua từng phần tử và gán tabindex = "0" để có thể điều hướng bằng phím Tab
    figures.forEach((element, index) => {
        element.setAttribute('tabindex', '0');
    });
    
    // Gọi thêm các hàm khởi tạo sự kiện chuột/bàn phím khác tại đây...
};