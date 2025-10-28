const form = document.getElementById('registrationForm');


function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}


function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = '';
}


function clearAllErrors() {
    clearError('errorName');
    clearError('errorEmail');
    clearError('errorNim');
    clearError('errorPhone');
    clearError('errorUniversity');
    clearError('errorStudyProgram');
    clearError('errorAgreement');
}


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function isNumeric(value) {
    return /^\d+$/.test(value);
}


form.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    
    clearAllErrors();
    
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const nim = document.getElementById('RakaRahadyan-23552011326').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const university = document.getElementById('university').value;
    const studyProgram = document.getElementById('studyProgram').value;
    const agreement = document.getElementById('agreement').checked;
    
    
    let isValid = true;
    
    
    if (fullName === '') {
        showError('errorName', 'Nama lengkap harus diisi');
        isValid = false;
    }
    
    
    if (email === '') {
        showError('errorEmail', 'Email harus diisi');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('errorEmail', 'Format email harus sesuai');
        isValid = false;
    }
    
    
    if (nim === '') {
        showError('errorNim', 'NIM harus diisi');
        isValid = false;
    } else if (!isNumeric(nim)) {
        showError('errorNim', 'Input harus berupa angka, bukan huruf atau simbol');
        isValid = false;
    }
    
    
    if (phone === '') {
        showError('errorPhone', 'Nomor telepon harus diisi');
        isValid = false;
    } else if (!isNumeric(phone)) {
        showError('errorPhone', 'Input harus berupa angka, bukan huruf atau simbol');
        isValid = false;
    }
    
    
    if (university === '') {
        showError('errorUniversity', 'Universitas harus dipilih');
        isValid = false;
    }
    
    
    if (studyProgram === '') {
        showError('errorStudyProgram', 'Program Studi harus dipilih');
        isValid = false;
    }
    
    
    if (!agreement) {
        showError('errorAgreement', 'Harap setujui syarat dan ketentuan.');
        isValid = false;
    }
    
    
    if (isValid) {
        alert('Pendaftaran berhasil!');
        form.reset(); 
        clearAllErrors(); 
    }
});


document.getElementById('fullName').addEventListener('input', function() {
    if (this.value.trim() !== '') {
        clearError('errorName');
    }
});

document.getElementById('email').addEventListener('input', function() {
    if (this.value.trim() !== '') {
        clearError('errorEmail');
    }
});

document.getElementById('RakaRahadyan-23552011326').addEventListener('input', function() {
    if (this.value.trim() !== '') {
        clearError('errorNim');
    }
});

document.getElementById('phone').addEventListener('input', function() {
    if (this.value.trim() !== '') {
        clearError('errorPhone');
    }
});

document.getElementById('university').addEventListener('change', function() {
    if (this.value !== '') {
        clearError('errorUniversity');
    }
});

document.getElementById('studyProgram').addEventListener('change', function() {
    if (this.value !== '') {
        clearError('errorStudyProgram');
    }
});

document.getElementById('agreement').addEventListener('change', function() {
    if (this.checked) {
        clearError('errorAgreement');
    }
});